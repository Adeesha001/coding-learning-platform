import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/quiz/page.tsx"), "utf8");

assert.match(source, /import \{ readLearningProgress \} from "\.\.\/\.\.\/progress-storage"/,
  "quiz unlock must use the shared validated learning-progress reader");
assert.match(source, /readLearningProgress\(p\)\[params\.courseSlug\]/,
  "quiz unlock must use the same normalized lesson progress as Dashboard and Profile");
assert.match(source, /storageError && <p role="alert" className="practice-code-note">/,
  "a failed progress read must be explained on the locked assessment screen");
assert.match(source, /Lesson progress could not be read/,
  "the locked assessment storage error must have an English explanation");
assert.match(source, /පාඩම් ප්‍රගතිය කියවීමට නොහැකි වුණා/,
  "the locked assessment storage error must have a Sinhala explanation");

assert.match(source, /setStorageError\(true\)/,
  "a browser storage read failure must be exposed to the learner");

assert.ok(source.includes('aria-labelledby={"quiz-question-" + index}'),
  "each quiz question must expose a programmatic name");
assert.ok(source.includes('id={"quiz-question-" + index}>{item.q[language]}</h2>'),
  "each quiz question heading must provide the matching accessible label target");
assert.match(source, /<label className=\{submitted&&optionIndex===item\.answer\?/,
  "answer options must remain native labelled radio controls");
assert.match(source, /name=\{[^}]*question-/,
  "radio answers must remain grouped by question");
assert.match(source, /checked=\{answers\[index\]===optionIndex\}/,
  "selected answer state must remain exposed by the native radio control");
assert.match(source, /disabled=\{submitted\}/,
  "answer options must become unavailable after submission");
assert.match(source, /disabled=\{Object\.keys\(answers\)\.length!==assessmentQuestions\.length\}/,
  "submission must remain unavailable until every question is answered");

console.log("Quiz accessibility tests passed: named question groups, native radio labels, selection and submission state.");
