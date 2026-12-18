import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const filename = path.join(process.cwd(), "app/academy/access-policy.ts");
const source = fs.readFileSync(filename, "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022
  }
}).outputText;
const loadedModule = { exports: {} };
const execute = vm.runInThisContext(
  `(function(exports, require, module) { ${output}\n})`,
  { filename }
);
execute(loadedModule.exports, () => { throw new Error("Unexpected import"); }, loadedModule);

const { canAccessLesson, canCompleteLesson, canAccessAiTutor } = loadedModule.exports;

assert.equal(canAccessLesson("free", 0), true, "free courses allow their first lesson");
assert.equal(canAccessLesson("free", 8), true, "free courses allow later lessons");
assert.equal(canCompleteLesson("free", 0), true, "free course lessons can be completed");
assert.equal(canCompleteLesson("free", 8), true, "later free course lessons can be completed");

assert.equal(canAccessLesson("premium", 0), false, "the first premium lesson is locked without a preview");
assert.equal(canCompleteLesson("premium", 0), false, "premium lessons cannot be completed without access");
assert.equal(canAccessLesson("premium", 1), false, "later premium lessons remain locked");
assert.equal(canCompleteLesson("premium", 1), false, "locked premium lessons cannot be completed");

assert.equal(canAccessLesson("free", -1), false, "negative lesson indexes are invalid");
assert.equal(canAccessLesson("premium", -1), false, "negative premium lesson indexes are invalid");
assert.equal(canCompleteLesson("free", -1), false, "invalid lesson indexes cannot be completed");

assert.equal(canAccessAiTutor(true), true, "Premium members can access the AI Tutor");
assert.equal(canAccessAiTutor(false), false, "free members cannot access the AI Tutor");
assert.equal(canAccessAiTutor(undefined), false, "unknown membership cannot grant AI Tutor access");

console.log("Access policy tests passed: course access, Premium-only AI Tutor and invalid indexes.");
