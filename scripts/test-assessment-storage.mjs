import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();

function loadTypeScript(relativePath, dependencies = {}) {
  const filename = path.join(root, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true
    }
  }).outputText;
  const loadedModule = { exports: {} };
  const localRequire = (request) => {
    if (Object.hasOwn(dependencies, request)) return dependencies[request];
    throw new Error(`Unsupported import "${request}" in ${relativePath}`);
  };
  const execute = vm.runInThisContext(
    `(function(exports, require, module, __filename, __dirname) { ${output}\n})`,
    { filename }
  );
  execute(loadedModule.exports, localRequire, loadedModule, filename, path.dirname(filename));
  return loadedModule.exports;
}

const courseModule = loadTypeScript("app/academy/course-data.ts");
const storage = loadTypeScript("app/academy/assessment-storage.ts", {
  "./course-data": courseModule
});
const questionsFor = (score, total) => Array.from({ length: total }, (_, index) => ({
  question: { en: `Question ${index + 1}`, si: `ප්‍රශ්නය ${index + 1}` },
  options: [{ en: "Correct", si: "නිවැරදි" }, { en: "Wrong", si: "වැරදි" }],
  correctIndex: 0,
  selectedIndex: index < score ? 0 : 1,
  explanation: { en: "Explanation", si: "පැහැදිලි කිරීම" }
}));
const valid = (overrides = {}) => ({
  attemptId: "attempt-1",
  courseSlug: "html",
  score: 4,
  total: 5,
  percent: 80,
  completedAt: "2026-01-02T10:00:00.000Z",
  questions: questionsFor(4, 5),
  ...overrides
});
const legacy = (entries) => JSON.stringify(entries);

const saveAttempt = valid({ attemptId: "save-attempt-1" });

const fakeStorage = (initial = {}, failOnKey = null) => {
  const values = new Map(Object.entries(initial));
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) {
      if (key === failOnKey) throw new Error("simulated storage failure");
      values.set(key, value);
    },
    removeItem(key) { values.delete(key); },
    values
  };
};
const atomicStorage = fakeStorage({
  "clp-assessment-attempts-v1": "old-attempts",
  "clp-assessment-history-v1": "old-history",
  "clp-course-assessments-v1": "old-best"
}, "clp-assessment-history-v1");
assert.throws(
  () => storage.persistAssessmentSavePayload(atomicStorage, {
    attemptsRaw: "new-attempts", historyRaw: "new-history", bestScoresRaw: "new-best", bestScore: 4
  }),
  /simulated storage failure/,
  "storage write failures should be surfaced"
);
assert.equal(atomicStorage.getItem("clp-assessment-attempts-v1"), "old-attempts", "a failed multi-key save should roll back an earlier write");
assert.equal(atomicStorage.getItem("clp-assessment-history-v1"), "old-history", "a failed write should preserve the original history");
assert.equal(atomicStorage.getItem("clp-course-assessments-v1"), "old-best", "a failed write should preserve the original best score");

const freshStorage = fakeStorage();
storage.persistAssessmentSavePayload(freshStorage, {
  attemptsRaw: "new-attempts", historyRaw: "new-history", bestScoresRaw: "new-best", bestScore: 4
});
assert.equal(freshStorage.getItem("clp-assessment-attempts-v1"), "new-attempts", "a successful save should persist attempts");
assert.equal(freshStorage.getItem("clp-assessment-history-v1"), "new-history", "a successful save should persist history");
assert.equal(freshStorage.getItem("clp-course-assessments-v1"), "new-best", "a successful save should persist best scores");
const savedPayload = storage.buildAssessmentSavePayload(
  saveAttempt,
  JSON.stringify([valid({ attemptId: "previous-attempt" })]),
  JSON.stringify({ css: { retained: true } }),
  JSON.stringify({ html: 3, css: 2 })
);
assert.equal(JSON.parse(savedPayload.attemptsRaw).length, 2, "saving should append a new attempt without removing earlier attempts");
assert.equal(JSON.parse(savedPayload.historyRaw).css.retained, true, "saving should preserve other courses' legacy history");
assert.equal(JSON.parse(savedPayload.historyRaw).html.attemptId, "save-attempt-1", "saving should update the current course legacy pointer");
assert.equal(savedPayload.bestScore, 4, "saving should retain the best score when the previous best is higher");
assert.equal(JSON.parse(savedPayload.bestScoresRaw).css, 2, "saving should preserve other courses' best scores");

const retake = valid({ attemptId: "save-attempt-2", score: 2, percent: 40, questions: questionsFor(2, 5), completedAt: "2026-01-03T10:00:00.000Z" });
const retakePayload = storage.buildAssessmentSavePayload(
  retake,
  savedPayload.attemptsRaw,
  savedPayload.historyRaw,
  savedPayload.bestScoresRaw
);
const retainedAttempts = JSON.parse(retakePayload.attemptsRaw);
assert.deepEqual(retainedAttempts.map((item) => item.attemptId), ["previous-attempt", "save-attempt-1", "save-attempt-2"], "retaking an assessment should append a distinct attempt without overwriting earlier results");
assert.equal(JSON.parse(retakePayload.historyRaw).html.attemptId, "save-attempt-2", "the course history pointer should reference the latest retake");
assert.equal(retakePayload.bestScore, 4, "a lower retake score should not reduce the saved best score");

const improvedRetake = valid({ attemptId: "save-attempt-3", score: 5, percent: 100, questions: questionsFor(5, 5), completedAt: "2026-01-04T10:00:00.000Z" });
const improvedPayload = storage.buildAssessmentSavePayload(
  improvedRetake,
  retakePayload.attemptsRaw,
  retakePayload.historyRaw,
  retakePayload.bestScoresRaw
);
assert.equal(improvedPayload.bestScore, 5, "a higher retake score should update the saved best score");
assert.equal(JSON.parse(improvedPayload.bestScoresRaw).html, 5, "the improved best score should be persisted for the course");
assert.equal(JSON.parse(improvedPayload.attemptsRaw).length, 4, "every retake should remain in the attempt history");

assert.throws(
  () => storage.buildAssessmentSavePayload(saveAttempt, JSON.stringify({ broken: true }), "{}", "{}"),
  /invalid format/,
  "saving should reject a non-array attempts store rather than overwrite it"
);
assert.throws(
  () => storage.buildAssessmentSavePayload(saveAttempt, "[]", "[]", "{}"),
  /invalid format/,
  "saving should reject a non-object legacy history rather than overwrite it"
);
assert.throws(
  () => storage.buildAssessmentSavePayload(saveAttempt, "[]", "{}", "[]"),
  /invalid format/,
  "saving should reject a non-object best-score store rather than overwrite it"
);
assert.throws(
  () => storage.buildAssessmentSavePayload(saveAttempt, JSON.stringify([saveAttempt]), "{}", "{}"),
  /already exists/,
  "saving should reject a duplicate attempt ID"
);
assert.throws(
  () => storage.buildAssessmentSavePayload({ ...saveAttempt, percent: 1 }, "[]", "{}", "{}"),
  /invalid assessment attempt/,
  "saving should reject an invalid assessment result"
);

assert.equal(storage.getAssessmentResultHref("html", "attempt-1"), "/academy/html/quiz/result?attempt=attempt-1", "assessment result links should include the exact course and attempt");
assert.equal(storage.getAssessmentResultHref("html", "attempt with spaces&symbols"), "/academy/html/quiz/result?attempt=attempt%20with%20spaces%26symbols", "assessment result links should safely encode attempt IDs");
assert.equal(storage.getAssessmentResultHref("course/slug", "attempt-1"), "/academy/course%2Fslug/quiz/result?attempt=attempt-1", "assessment result links should encode course slugs as path segments");

const selectionAttempts = [
  valid({ attemptId: "attempt-old", completedAt: "2026-01-01T10:00:00.000Z" }),
  valid({ attemptId: "attempt-new", completedAt: "2026-01-03T10:00:00.000Z" })
];
assert.equal(storage.findAssessmentAttempt(selectionAttempts, "attempt-old")?.attemptId, "attempt-old", "result selection should open the exact requested historical attempt");
assert.equal(storage.findAssessmentAttempt(selectionAttempts, "missing-attempt"), undefined, "a missing requested attempt ID should not silently open another attempt");
assert.equal(storage.findAssessmentAttempt(selectionAttempts, null)?.attemptId, "attempt-new", "result selection without an ID should choose the newest attempt");
assert.deepEqual(selectionAttempts.map((attempt) => attempt.attemptId), ["attempt-old", "attempt-new"], "choosing the newest attempt should not mutate the stored attempt order");


assert.equal(storage.isValidAssessmentResult(valid(), "html"), true, "shared result validation should accept a complete current attempt");
assert.equal(storage.isValidAssessmentResult({ ...valid(), attemptId: undefined }, "html"), true, "shared result validation should accept a detailed legacy result without an attempt ID");
assert.equal(storage.isValidAssessmentResult(valid(), "css"), false, "shared result validation should reject a course mismatch");
assert.equal(storage.isValidAssessmentResult({ ...valid(), attemptId: " " }, "html"), false, "shared result validation should reject a blank attempt ID");
assert.equal(storage.isValidAssessmentResult({ ...valid(), score: 3, percent: 60 }, "html"), false, "shared result validation should reject a score that disagrees with saved answers");
assert.equal(storage.isValidAssessmentResult({ ...valid(), completedAt: "2026-02-30T10:00:00.000Z" }, "html"), false, "shared result validation should reject normalized impossible calendar dates");
assert.equal(storage.isValidAssessmentResult({ ...valid(), completedAt: "2026-01-02" }, "html"), false, "shared result validation should require the canonical ISO timestamp format");
assert.equal(storage.isValidAssessmentResult({ ...valid(), questions: questionsFor(4, 4) }, "html"), false, "shared result validation should reject a question count that disagrees with the summary");
assert.equal(storage.isValidAssessmentResult({ ...valid(), questions: questionsFor(4, 5).map((item, index) => index === 0 ? { ...item, question: { en: " ", si: "ප්‍රශ්නය" } } : item) }, "html"), false, "shared result validation should reject blank localized question text");
assert.equal(storage.isValidAssessmentResult({ ...valid(), questions: questionsFor(4, 5).map((item, index) => index === 0 ? { ...item, explanation: { en: "Explanation", si: " " } } : item) }, "html"), false, "shared result validation should reject blank localized explanations");
assert.equal(storage.isValidAssessmentResult({ ...valid(), questions: questionsFor(4, 5).map((item, index) => index === 0 ? { ...item, options: [item.options[0]] } : item) }, "html"), false, "shared result validation should reject questions with fewer than two options");
assert.equal(storage.isValidAssessmentResult({ ...valid(), questions: questionsFor(4, 5).map((item, index) => index === 0 ? { ...item, correctIndex: 2 } : item) }, "html"), false, "shared result validation should reject an out-of-range correct answer index");
assert.equal(storage.isValidAssessmentResult({ ...valid(), questions: questionsFor(4, 5).map((item, index) => index === 0 ? { ...item, selectedIndex: -1 } : item) }, "html"), false, "shared result validation should reject an out-of-range selected answer index");


let result = storage.readAssessmentAttempts(null, legacy({
  html: valid({ attemptId: undefined, score: 3, total: 4, percent: 75, questions: questionsFor(3, 4), completedAt: "2026-01-01T10:00:00.000Z" })
}));
assert.equal(result.length, 1, "legacy detailed results should remain readable");
assert.equal(result[0].attemptId, "legacy-html");

result = storage.readAssessmentAttempts("{broken", "{broken");
assert.deepEqual(result, [], "malformed storage should safely return an empty list");

result = storage.readAssessmentAttempts(JSON.stringify([
  valid(),
  valid({ attemptId: "attempt-1", score: 1, percent: 20, questions: questionsFor(1, 5) }),
  valid({ attemptId: "attempt-2", courseSlug: "unknown-course" }),
  valid({ attemptId: "attempt-3", score: 6, percent: 120 }),
  valid({ attemptId: "attempt-4", completedAt: "not-a-date" }),
  valid({ attemptId: "attempt-5", total: 0, percent: 0 }),
  valid({ attemptId: "attempt-6", questions: [] }),
  valid({ attemptId: "attempt-7", questions: questionsFor(3, 5) })
]), null);
assert.equal(result.length, 1, "invalid summaries, incomplete details and duplicate IDs should be removed");
assert.equal(result[0].score, 4, "the first valid occurrence of a duplicate ID should be retained");

result = storage.readAssessmentAttempts(JSON.stringify([
  valid({ attemptId: "shared-id", courseSlug: "html" }),
  valid({ attemptId: "shared-id", courseSlug: "python-basics" })
]), null);
assert.deepEqual(
  result.map((attempt) => attempt.courseSlug),
  ["html"],
  "attempt IDs should be unique across courses, not only within one course"
);

const crossCourseDetails = storage.readAssessmentResultDetails(JSON.stringify([
  valid({ attemptId: "shared-detail-id", courseSlug: "html" }),
  valid({ attemptId: "shared-detail-id", courseSlug: "python-basics" })
]), null);
assert.deepEqual(
  crossCourseDetails.map((attempt) => attempt.courseSlug),
  ["html"],
  "detailed assessment history should also reject duplicate IDs across courses"
);

const collidingLegacy = legacy({
  css: valid({ attemptId: undefined, courseSlug: "css", score: 2, total: 2, percent: 100, questions: questionsFor(2, 2) })
});
const currentWithLegacyId = JSON.stringify([
  valid({ attemptId: "legacy-css", courseSlug: "html" })
]);
assert.deepEqual(
  storage.readAssessmentAttempts(currentWithLegacyId, collidingLegacy).map((attempt) => attempt.attemptId),
  ["legacy-css"],
  "a generated legacy summary ID must not collide with a current attempt from another course"
);
assert.deepEqual(
  storage.readAssessmentResultDetails(currentWithLegacyId, collidingLegacy).map((attempt) => attempt.attemptId),
  ["legacy-css"],
  "a generated legacy detail ID must not collide with a current attempt from another course"
);

result = storage.readAssessmentAttempts(
  JSON.stringify([
    valid({ attemptId: "html-attempt-2", score: 2, percent: 40, questions: questionsFor(2, 5), completedAt: "2026-01-03T10:00:00.000Z" }),
    valid({ attemptId: "html-attempt-1", completedAt: "2026-01-02T10:00:00.000Z" }),
    valid({ attemptId: "invalid-html", score: 1, percent: 20, questions: questionsFor(2, 5) })
  ]),
  legacy({
    html: valid({ attemptId: undefined, score: 5, total: 5, percent: 100, questions: questionsFor(5, 5), completedAt: "2026-01-04T10:00:00.000Z" })
  })
);
assert.deepEqual(
  result.map((attempt) => attempt.attemptId),
  ["html-attempt-2", "html-attempt-1"],
  "multiple valid attempts for one course should be retained newest-first and an invalid current entry should not expose a legacy result"
);

result = storage.readAssessmentAttempts(
  JSON.stringify([valid({ attemptId: "only-invalid", score: 2, percent: 40, questions: questionsFor(1, 5) })]),
  legacy({
    html: valid({ attemptId: undefined, score: 3, total: 5, percent: 60, questions: questionsFor(3, 5), completedAt: "2026-01-05T10:00:00.000Z" })
  })
);
assert.deepEqual(
  result.map((attempt) => attempt.attemptId),
  ["legacy-html"],
  "a legacy result should remain available when all current attempts for that course are invalid"
);


result = storage.readAssessmentAttempts(
  JSON.stringify([
    valid({ attemptId: "new-html", completedAt: "2026-01-03T10:00:00.000Z" }),
    valid({ attemptId: "old-python", courseSlug: "python-basics", completedAt: "2026-01-01T10:00:00.000Z" })
  ]),
  legacy({
    html: valid({ attemptId: undefined, score: 1, total: 2, percent: 50, questions: questionsFor(1, 2), completedAt: "2026-01-04T10:00:00.000Z" }),
    css: valid({ attemptId: undefined, courseSlug: "css", score: 2, total: 2, percent: 100, questions: questionsFor(2, 2), completedAt: "2026-01-02T10:00:00.000Z" })
  })
);
assert.deepEqual(
  result.map((attempt) => attempt.attemptId),
  ["new-html", "legacy-css", "old-python"],
  "current detailed attempts should override legacy course results and all results should be newest-first"
);

const legacyIdCollision = storage.readAssessmentAttempts(
  JSON.stringify([valid({ attemptId: "legacy-css", courseSlug: "html" })]),
  legacy({
    css: valid({ attemptId: undefined, courseSlug: "css", score: 5, total: 5, percent: 100, questions: questionsFor(5, 5) })
  })
);
assert.deepEqual(legacyIdCollision.map((item) => item.attemptId), ["legacy-css"],
  "legacy summary IDs must not collide with current attempt IDs from another course");

const legacyDetailIdCollision = storage.readAssessmentResultDetails(
  JSON.stringify([valid({ attemptId: "legacy-css", courseSlug: "html" })]),
  legacy({
    css: valid({ attemptId: undefined, courseSlug: "css", score: 5, total: 5, percent: 100, questions: questionsFor(5, 5) })
  })
);
assert.deepEqual(legacyDetailIdCollision.map((item) => item.attemptId), ["legacy-css"],
  "legacy detailed-result IDs must not collide with current attempt IDs from another course");

const resultPageSource = fs.readFileSync(path.join(root, "app/academy/[courseSlug]/quiz/result/page.tsx"), "utf8");
assert.match(resultPageSource, /readAssessmentResultDetails\(attemptsRaw, historyRaw\)/, "the result page should use the shared validated assessment detail reader");
assert.match(resultPageSource, /findAssessmentAttempt\(attempts, attemptId\)/, "the result page should select the exact requested attempt");
assert.match(resultPageSource, /filter\(\(item\) => item\.courseSlug === params\.courseSlug\)/, "the result page should only display attempts for the route course");
assert.match(resultPageSource, /setResult\(selectedAttempt \?\? null\)/, "a missing requested attempt should show the empty state instead of falling back to another result");
assert.doesNotMatch(resultPageSource, /isValidAssessmentResult/, "the result page should not maintain a separate assessment validation path");
assert.match(resultPageSource, /aria-busy="true"/, "the result page should expose its loading state to assistive technology");
assert.match(resultPageSource, /role="status" aria-live="polite"/, "the result page should announce loading status politely");
assert.match(resultPageSource, /try\s*\{[\s\S]*?window\.localStorage\.getItem[\s\S]*?\}\s*catch\s*\{[\s\S]*?\}\s*setLoaded\(true\);/, "the result page should release loading even when browser storage access fails");
assert.match(resultPageSource, /if \(!result\)[\s\S]*?No saved result found/, "a missing or invalid requested attempt should show a clear empty state");

const detailedAttempts = storage.readAssessmentResultDetails(
  JSON.stringify([
    valid({ attemptId: "details-old", completedAt: "2026-01-01T10:00:00.000Z" }),
    valid({ attemptId: "details-new", completedAt: "2026-01-03T10:00:00.000Z" }),
    valid({ attemptId: "details-new", score: 1, percent: 20, questions: questionsFor(1, 5) }),
    valid({ attemptId: "details-invalid", score: 1, percent: 20, questions: questionsFor(2, 5) })
  ]),
  legacy({
    html: valid({ attemptId: undefined, score: 5, total: 5, percent: 100, questions: questionsFor(5, 5), completedAt: "2026-01-04T10:00:00.000Z" }),
    css: valid({ attemptId: undefined, courseSlug: "css", score: 2, total: 2, percent: 100, questions: questionsFor(2, 2), completedAt: "2026-01-02T10:00:00.000Z" })
  })
);
assert.deepEqual(detailedAttempts.map((item) => item.attemptId), ["details-new", "legacy-css", "details-old"], "detailed reader should retain valid current attempts, suppress legacy duplicates and sort newest-first");
assert.equal(detailedAttempts[0].questions.length, 5, "detailed reader should preserve validated question details");
assert.equal(storage.findAssessmentAttempt(detailedAttempts, "missing-detail") , undefined, "detailed reader should not substitute another result for a missing ID");

const quizSource = fs.readFileSync(path.join(root, "app/academy/[courseSlug]/quiz/page.tsx"), "utf8");
assert.match(quizSource, /role="status" aria-live="polite" aria-atomic="true"/, "quiz answer progress should be announced politely and atomically");
assert.match(quizSource, /questions answered|ප්‍රශ්න .*කට පිළිතුරු ලබාදී ඇත/, "quiz answer progress should include a bilingual answered-question count");
assert.match(quizSource, /Object\.keys\(answers\)\.length/, "the announced answer count should update from the current selected answers");

const dashboardSource = fs.readFileSync(path.join(root, "app/dashboard/page.tsx"), "utf8");
const profileSource = fs.readFileSync(path.join(root, "app/profile/page.tsx"), "utf8");
for (const [name, source] of [["dashboard", dashboardSource], ["profile", profileSource]]) {
  assert.match(source, /readAssessmentAttempts\(rawAttempts, rawHistory\)|readAssessmentAttempts\(attemptsRaw, historyRaw\)/, name + " should use the shared validated assessment reader");
  assert.match(source, /readLearningProgress\(raw\)|readLearningProgress\(rawProgress\)/, name + " should use the shared validated learning-progress reader");
  assert.match(source, /clp-assessment-attempts-v1/,
    name + " should read the shared assessment attempts key");
  assert.match(source, /clp-assessment-history-v1/,
    name + " should read the same legacy assessment history key");
}
assert.match(dashboardSource, /!loaded \?/, "dashboard data-dependent sections should wait for local data loading");
assert.match(profileSource, /!loaded \?/, "profile data-dependent sections should wait for local data loading");

assert.match(dashboardSource, /assessmentEntries\.map\(\(item\) =>[\s\S]*?getAssessmentResultHref\(item\.courseSlug, item\.attemptId\)/, "dashboard history should link each displayed assessment to its exact saved attempt");
assert.match(profileSource, /assessments\.map\(\(item\) =>[\s\S]*?getAssessmentResultHref\(item\.courseSlug, item\.attemptId\)/, "profile history should link each displayed assessment to its exact saved attempt");
assert.match(dashboardSource, /assessmentEntries\[0\]\.percent/, "dashboard latest assessment should use the newest validated attempt");
assert.match(profileSource, /assessments\.length === 0/, "profile should show an empty state when the shared reader returns no valid assessments");
assert.match(dashboardSource, /assessmentEntries\.length === 0/, "dashboard should show an empty state when the shared reader returns no valid assessments");

console.log("Assessment storage tests passed: malformed storage, legacy detailed results, full-detail validation, score consistency, duplicate IDs, course precedence and sorting.");
