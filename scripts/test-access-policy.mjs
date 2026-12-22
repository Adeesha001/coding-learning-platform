import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const apiContract = fs.readFileSync(path.join(process.cwd(), "database/API_CONTRACT.md"), "utf8");
const migrationPlan = fs.readFileSync(path.join(process.cwd(), "database/MIGRATION_PLAN.md"), "utf8");

assert.match(apiContract, /all lessons in it is accessible|every lesson in it is accessible/i,
  "API contract must keep the free Fundamentals course fully accessible");
assert.match(apiContract, /including Lesson 1/i,
  "API contract must lock the first Premium lesson too");
assert.match(apiContract, /Do not expose lesson previews/i,
  "API contract must explicitly prohibit Premium lesson previews");
assert.match(migrationPlan, /all lessons in the other 14 courses are Premium-only, including Lesson 1/i,
  "migration plan must preserve the approved Premium access rule");
assert.match(migrationPlan, /No course or lesson previews are allowed/i,
  "migration plan must prohibit course and lesson previews");
assert.doesNotMatch(migrationPlan, /Lesson 1 available as a preview|Lesson 1 as a preview/i,
  "migration plan must not reintroduce a Premium Lesson 1 preview");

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

for (const invalidIndex of [-1, 0.5, 1.25, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, "0", null]) {
  assert.equal(canAccessLesson("free", invalidIndex), false, `invalid lesson index ${invalidIndex} cannot be accessed`);
  assert.equal(canCompleteLesson("free", invalidIndex), false, `invalid lesson index ${invalidIndex} cannot be completed`);
  assert.equal(canAccessLesson("premium", invalidIndex), false, `invalid Premium lesson index ${invalidIndex} cannot be accessed`);
}

assert.equal(canAccessAiTutor(true), true, "Premium members can access the AI Tutor");
assert.equal(canAccessAiTutor(false), false, "free members cannot access the AI Tutor");
assert.equal(canAccessAiTutor(undefined), false, "unknown membership cannot grant AI Tutor access");
for (const invalidAccess of ["", "FREE", "unknown", null, undefined, true]) {
  assert.equal(canAccessLesson(invalidAccess, 0), false, `invalid course access ${invalidAccess} cannot grant lesson access`);
  assert.equal(canCompleteLesson(invalidAccess, 0), false, `invalid course access ${invalidAccess} cannot grant lesson completion`);
}

for (const invalidMembership of ["true", 1, "premium", null]) {
  assert.equal(canAccessAiTutor(invalidMembership), false, `invalid membership ${invalidMembership} cannot grant AI Tutor access`);
}


console.log("Access policy tests passed: course access, Premium-only AI Tutor and invalid indexes.");
