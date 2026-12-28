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
const lessonModule = loadTypeScript("app/academy/lesson-data.ts", {
  "./course-data": courseModule
});
const quizSource = fs.readFileSync(
  path.join(root, "app/academy/[courseSlug]/quiz/page.tsx"),
  "utf8"
);
const questionMatch = quizSource.match(/const questions = (\\[[\\s\\S]*?\\]);\\s*\\n\\s*function QuizContent/);
assert.ok(questionMatch, "Fundamentals must retain its dedicated assessment question bank");
const fundamentalsQuestions = vm.runInNewContext("(" + questionMatch[1] + ")");

const courses = courseModule.courses;
assert.equal(courses.length, 15, "the assessment system must cover all 15 courses");
assert.equal(fundamentalsQuestions.length, 10, "Fundamentals must retain its ten-question final assessment");

for (const course of courses) {
  const lessons = lessonModule.getCourseLessons(course.slug);
  const expectedQuestionCount = course.slug === "computer-coding-fundamentals"
    ? fundamentalsQuestions.length
    : lessons.filter((lesson) => Boolean(lesson.practice)).length;

  assert.ok(expectedQuestionCount > 0, `${course.slug} must have at least one final assessment question`);
  assert.equal(
    expectedQuestionCount,
    course.slug === "computer-coding-fundamentals" ? 10 : lessons.length,
    `${course.slug} final assessment must include its dedicated Fundamentals bank or one knowledge-check question per lesson`
  );
}

console.log("Course assessment coverage passed: all 15 courses have a complete question set, with ten dedicated Fundamentals questions and one question per lesson for every other course.");
