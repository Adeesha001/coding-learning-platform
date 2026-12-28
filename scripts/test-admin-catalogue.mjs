import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const filename = path.join(process.cwd(), "app/admin/catalogue-validation.ts");
const source = fs.readFileSync(filename, "utf8");
const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const loadedModule = { exports: {} };
const wrapper = "(function(exports, require, module) {\n" + output + "\n})";
const execute = vm.runInThisContext(wrapper, { filename });
execute(loadedModule.exports, () => { throw new Error("Unexpected import"); }, loadedModule);
const { countCurriculumMismatches } = loadedModule.exports;
const lesson = (overrides = {}) => ({
  title: { en: "Lesson", si: "පාඩම" },
  blocks: [{
    heading: { en: "Topic", si: "මාතෘකාව" },
    paragraphs: { en: ["A useful explanation."], si: ["ප්‍රයෝජනවත් පැහැදිලි කිරීමක්."] },
    code: "const learner = { name: \"Asha\" };"
  }],
  practice: {
    question: { en: "Which value is used?", si: "භාවිත වන අගය කුමක්ද?" },
    options: { en: ["A", "B"], si: ["අ", "ආ"] },
    answerIndex: 0,
    explanation: { en: "A is correct.", si: "අ නිවැරදියි." }
  },
  ...overrides
});
const course = (overrides = {}) => ({ slug: "sample", lessons: 1, curriculum: { en: ["Lesson"], si: ["පාඩම"] }, ...overrides });
assert.equal(countCurriculumMismatches([course()], () => [lesson()]), 0);
assert.equal(countCurriculumMismatches([course()], () => []), 1);
assert.equal(countCurriculumMismatches([course({ curriculum: { en: [], si: ["පාඩම"] } })], () => [lesson()]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ title: { en: "", si: "පාඩම" } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: undefined })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: { en: ["A", "B"], si: ["අ"] } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, answerIndex: 4 } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], code: "x" }] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], paragraphs: { en: ["Text"], si: [] } }] })]), 1);
console.log("Admin catalogue validation tests passed: bilingual lesson content, worked examples, and knowledge-check structure.");
