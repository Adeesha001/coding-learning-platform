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
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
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

const courses = loadTypeScript("app/academy/course-data.ts");
const access = loadTypeScript("app/academy/access-policy.ts");
const lessons = loadTypeScript("app/academy/lesson-data.ts", { "./course-data": courses });
const storage = loadTypeScript("app/academy/progress-storage.ts", {
  "./course-data": courses,
  "./lesson-data": lessons,
  "./access-policy": access
});
const freeSlug = "computer-coding-fundamentals";
const freeIds = lessons.getCourseLessons(freeSlug).map((lesson) => lesson.id);
const premiumCourse = courses.courses.find((course) => course.access === "premium");
const premiumIds = lessons.getCourseLessons(premiumCourse.slug).map((lesson) => lesson.id);

assert.deepEqual(storage.readLearningProgress(null), {});
assert.deepEqual(storage.readLearningProgress("{broken"), {});
assert.deepEqual(storage.readLearningProgress(JSON.stringify([])), {});
const parsed = storage.readLearningProgress(JSON.stringify({
  [freeSlug]: [freeIds[0], freeIds[0], "unknown-lesson", 42, freeIds[1]],
  [premiumCourse.slug]: premiumIds,
  "not-a-course": ["lesson-1"]
}));
assert.deepEqual(parsed[freeSlug], [...new Set([freeIds[0], freeIds[1]])],
  "known free lessons should be retained once and in saved order");
assert.deepEqual(parsed[premiumCourse.slug], [],
  "Premium course lesson progress must not be counted as completable");
assert.equal(Object.hasOwn(parsed, "not-a-course"), false,
  "unknown course keys must be discarded");

const lessonPage = fs.readFileSync(path.join(root, "app/academy/[courseSlug]/learn/[lessonId]/page.tsx"), "utf8");
assert.match(lessonPage, /readLearningProgress\(stored\)/,
  "lesson page must use the shared validated progress reader");
assert.match(lessonPage, /from "\.\.\/\.\.\/\.\.\/progress-storage"/,
  "lesson page must import the shared progress reader");
assert.doesNotMatch(lessonPage, /function readProgress\(/,
  "lesson page must not maintain a duplicate progress validator");
assert.equal((lessonPage.match(/readLearningProgress\(stored\)/g) ?? []).length, 2,
  "lesson page must use the shared progress reader both when loading and saving completion");
assert.match(lessonPage, /const progressKey = "clp-learning-progress-v1";/,
  "lesson page must retain the established local progress storage key");


const courseDetail = fs.readFileSync(path.join(root, "app/academy/[courseSlug]/page.tsx"), "utf8");
assert.match(courseDetail, /readLearningProgress\(raw\)\[params\.courseSlug\]/,
  "course detail must use the shared validated progress reader");
assert.match(courseDetail, /try\s*\{[\s\S]*?readLearningProgress\(raw\)[\s\S]*?\}\s*catch\s*\{[\s\S]*?setCompletedLessons\(\[\]\)/,
  "course detail must recover safely when browser storage is unavailable");

for (const page of ["app/dashboard/page.tsx", "app/profile/page.tsx"]) {
  const source = fs.readFileSync(path.join(root, page), "utf8");
  assert.match(source, /readLearningProgress/,
    `${page} must use the shared progress reader`);
  assert.match(source, /clp-learning-progress-v1/,
    `${page} must read the same local progress key`);
  assert.match(source, /useEffect\(\(\) => \{[\s\S]*?try\s*\{[\s\S]*?\}\s*catch\s*\{[\s\S]*?\}\s*setLoaded\(true\);/,
    `${page} must recover from unavailable or throwing browser storage and release its loading state`);
}

console.log("Progress storage tests passed: malformed input, known IDs, duplicate removal, Premium exclusion and shared Dashboard/Profile source.");
