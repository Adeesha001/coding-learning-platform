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
    paragraphs: {
      en: ["This explanation describes the lesson topic and gives learners enough context to understand how the example works."],
      si: ["මෙම පැහැදිලි කිරීම පාඩමේ මාතෘකාව විස්තර කර උදාහරණය ක්‍රියා කරන ආකාරය තේරුම් ගැනීමට අවශ්‍ය පසුබිම ඉගෙනුම්කරුවන්ට ලබාදෙයි."]
    },
    code: "const learner = { name: \"Asha\" };"
  }],
  practice: {
    question: { en: "Which value is used?", si: "භාවිත වන අගය කුමක්ද?" },
    options: { en: ["A", "B"], si: ["අ", "ආ"] },
    answerIndex: 0,
    explanation: { en: "A is correct because it matches the example.", si: "උදාහරණයට ගැළපෙන නිසා අ නිවැරදියි." }
  },
  ...overrides
});
const course = (overrides = {}) => ({ slug: "sample", lessons: 1, curriculum: { en: ["Lesson"], si: ["පාඩම"] }, ...overrides });
assert.equal(countCurriculumMismatches([course()], () => [lesson()]), 0);
assert.equal(countCurriculumMismatches([course()], () => []), 1);
assert.equal(countCurriculumMismatches([course({ curriculum: { en: [], si: ["පාඩම"] } })], () => [lesson()]), 1);
assert.equal(countCurriculumMismatches([course({ curriculum: { en: [""], si: ["පාඩම"] } })], () => [lesson()]), 1);
assert.equal(countCurriculumMismatches([course({ curriculum: { en: ["Lesson"], si: ["   "] } })], () => [lesson()]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ title: { en: "", si: "පාඩම" } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: undefined })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: { en: ["A", "B"], si: ["අ"] } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, answerIndex: 4 } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], code: "x" }] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], paragraphs: { en: ["Text"], si: [] } }] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], paragraphs: { en: ["Short."], si: ["ප්‍රමාණවත් දිගු සිංහල පැහැදිලි කිරීමක් මෙහි ඇත."] } }] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], paragraphs: { en: ["This English explanation is long enough to describe the topic and its example in a meaningful way for learners."], si: ["කෙටි."] } }] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, question: { en: "Too short", si: "භාවිත වන අගය කුමක්ද?" } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, question: { en: "Which value is used?", si: "කෙටි" } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, explanation: { en: "Not enough.", si: "උදාහරණයට ගැළපෙන නිසා අ නිවැරදියි." } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, explanation: { en: "A is correct because it matches the example.", si: "කෙටි." } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: { en: ["Same", " same "], si: ["අ", "ආ"] } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: { en: ["Same value", "Same  value"], si: ["අ", "ආ"] } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: { en: ["A", "B"], si: ["එක", " එක "] } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: { en: ["A", 7], si: ["අ", "ආ"] } } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, question: { en: 7, si: "භාවිත වන අගය කුමක්ද?" } } })]), 1);
// Malformed nested data should be reported, never crash validation.

assert.equal(countCurriculumMismatches([course({ curriculum: null })], () => [lesson()]), 1);
assert.equal(countCurriculumMismatches([course({ curriculum: { en: null, si: ["පාඩම"] } })], () => [lesson()]), 1);
assert.equal(countCurriculumMismatches([course()], () => null), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ title: null })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: null })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [null] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], heading: null }] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ blocks: [{ ...lesson().blocks[0], paragraphs: null }] })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: null })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: null } })]), 1);
assert.equal(countCurriculumMismatches([course()], () => [lesson({ practice: { ...lesson().practice, options: { en: null, si: ["අ", "ආ"] } } })]), 1);

console.log("Admin catalogue validation tests passed: bilingual content, worked examples, knowledge checks, and malformed nested data.");
