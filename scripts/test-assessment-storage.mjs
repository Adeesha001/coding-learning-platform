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
    `(function(exports, require, module, __filename, __dirname) { ${output}\\n})`,
    { filename }
  );
  execute(loadedModule.exports, localRequire, loadedModule, filename, path.dirname(filename));
  return loadedModule.exports;
}

const courseModule = loadTypeScript("app/academy/course-data.ts");
const storage = loadTypeScript("app/academy/assessment-storage.ts", {
  "./course-data": courseModule
});
const valid = (overrides = {}) => ({
  attemptId: "attempt-1",
  courseSlug: "html",
  score: 4,
  total: 5,
  percent: 80,
  completedAt: "2026-01-02T10:00:00.000Z",
  ...overrides
});
const legacy = (entries) => JSON.stringify(entries);

let result = storage.readAssessmentAttempts(null, legacy({
  html: { score: 3, total: 4, percent: 75, completedAt: "2026-01-01T10:00:00.000Z" }
}));
assert.equal(result.length, 1, "legacy results should remain readable");
assert.equal(result[0].attemptId, "legacy-html");

result = storage.readAssessmentAttempts("{broken", "{broken");
assert.deepEqual(result, [], "malformed storage should safely return an empty list");

result = storage.readAssessmentAttempts(JSON.stringify([
  valid(),
  valid({ attemptId: "attempt-1", score: 1, percent: 20 }),
  valid({ attemptId: "attempt-2", courseSlug: "unknown-course" }),
  valid({ attemptId: "attempt-3", score: 6, percent: 120 }),
  valid({ attemptId: "attempt-4", completedAt: "not-a-date" }),
  valid({ attemptId: "attempt-5", total: 0, percent: 0 })
]), null);
assert.equal(result.length, 1, "invalid records and duplicate attempt IDs should be removed");
assert.equal(result[0].score, 4, "the first valid occurrence of a duplicate ID should be retained");

result = storage.readAssessmentAttempts(
  JSON.stringify([
    valid({ attemptId: "new-html", completedAt: "2026-01-03T10:00:00.000Z" }),
    valid({ attemptId: "old-python", courseSlug: "python-basics", completedAt: "2026-01-01T10:00:00.000Z" })
  ]),
  legacy({
    html: { score: 1, total: 2, percent: 50, completedAt: "2026-01-04T10:00:00.000Z" },
    css: { score: 2, total: 2, percent: 100, completedAt: "2026-01-02T10:00:00.000Z" }
  })
);
assert.deepEqual(
  result.map((attempt) => attempt.attemptId),
  ["new-html", "legacy-css", "old-python"],
  "current attempts should override legacy course results and all results should be newest-first"
);

console.log("Assessment storage tests passed: malformed data, legacy fallback, validation, duplicate IDs, course precedence and sorting.");
