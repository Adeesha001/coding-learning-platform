import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const quizPath = path.join(process.cwd(), "app/academy/[courseSlug]/quiz/page.tsx");
const source = fs.readFileSync(quizPath, "utf8");
const match = source.match(/const questions = (\[[\s\S]*?\]);\s*\n\s*function QuizContent/);

assert.ok(match, "Fundamentals must keep its separately authored quiz question bank");

const questions = vm.runInNewContext("(" + match[1] + ")");
assert.ok(Array.isArray(questions), "Fundamentals quiz questions must be an array");
assert.equal(questions.length, 10, "Fundamentals must retain its ten-question assessment");

const englishQuestions = new Set();
const sinhalaQuestions = new Set();

for (const [index, question] of questions.entries()) {
  const label = `Fundamentals question ${index + 1}`;
  assert.ok(question.q?.en?.trim(), `${label} needs an English prompt`);
  assert.ok(question.q?.si?.trim(), `${label} needs a Sinhala prompt`);
  assert.notEqual(question.q.en.trim(), question.q.si.trim(), `${label} must provide independently localized prompts`);
  assert.ok(!englishQuestions.has(question.q.en.trim()), `Duplicate English prompt in ${label}`);
  assert.ok(!sinhalaQuestions.has(question.q.si.trim()), `Duplicate Sinhala prompt in ${label}`);
  englishQuestions.add(question.q.en.trim());
  sinhalaQuestions.add(question.q.si.trim());

  assert.ok(Array.isArray(question.options) && question.options.length === 3, `${label} must have exactly three answer options`);
  assert.ok(question.options.every((option) => typeof option.en === "string" && option.en.trim()), `${label} has an empty English option`);
  assert.ok(question.options.every((option) => typeof option.si === "string" && option.si.trim()), `${label} has an empty Sinhala option`);
  const languageNeutralOption = (value) => /^(\\d+(?:\\.\\d+)?|\\.[a-z0-9]+)$/i.test(value.trim());
  assert.ok(
    question.options.every((option) => option.en.trim() !== option.si.trim() || languageNeutralOption(option.en)),
    `${label} must translate text options while allowing language-neutral numbers and file extensions`
  );
  assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `${label} has an invalid answer index`);
  assert.ok(question.explain?.en?.trim(), `${label} needs an English explanation`);
  assert.ok(question.explain?.si?.trim(), `${label} needs a Sinhala explanation`);
  assert.notEqual(question.explain.en.trim(), question.explain.si.trim(), `${label} needs independently localized explanations`);
}

console.log("Fundamentals quiz content tests passed: ten unique bilingual questions, three localized options, valid answers and explanations.");
