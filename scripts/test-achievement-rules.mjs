import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const filename = path.join(process.cwd(), "app/academy/achievement-rules.ts");
const source = fs.readFileSync(filename, "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const loadedModule = { exports: {} };
const wrapper = "(function(exports, require, module) {\n" + output + "\n})";
const execute = vm.runInThisContext(wrapper, { filename });
execute(loadedModule.exports, () => { throw new Error("Unexpected import"); }, loadedModule);
const { getEarnedBadgeIds } = loadedModule.exports;

assert.deepEqual(getEarnedBadgeIds(0, 10, 0), []);
assert.deepEqual(getEarnedBadgeIds(1, 10, 0), ["first-steps"]);
assert.deepEqual(getEarnedBadgeIds(4, 10, 0), ["first-steps"]);
assert.deepEqual(getEarnedBadgeIds(5, 10, 0), ["first-steps", "learning-progress"]);
assert.deepEqual(
  getEarnedBadgeIds(10, 10, 1),
  ["first-steps", "learning-progress", "first-assessment", "fundamentals-complete"]
);
assert.deepEqual(getEarnedBadgeIds(0, 10, 1), ["first-assessment"]);
assert.deepEqual(getEarnedBadgeIds(10, 0, 0), ["first-steps", "learning-progress"]);
assert.deepEqual(getEarnedBadgeIds(-1, 10, -1), []);
assert.deepEqual(getEarnedBadgeIds(1.5, 10, 0), []);

console.log("Achievement rule tests passed: first lesson, five lessons, assessment, full course and invalid input thresholds.");
