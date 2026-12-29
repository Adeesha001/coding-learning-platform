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
    throw new Error("Unsupported import " + request + " in " + relativePath);
  };
  const execute = vm.runInThisContext(
    "(function(exports, require, module, __filename, __dirname) { " + output + "\n})",
    { filename }
  );
  execute(loadedModule.exports, localRequire, loadedModule, filename, path.dirname(filename));
  return loadedModule.exports;
}

const courseModule = loadTypeScript("app/academy/course-data.ts");
const lessonModule = loadTypeScript("app/academy/lesson-data.ts", {
  "./course-data": courseModule
});
const htmlLessons = lessonModule.getCourseLessons("html");
const mediaLesson = htmlLessons.find((lesson) => lesson.id === "lesson-4");
assert.ok(mediaLesson, "HTML lesson 4 must cover images and media");

const mediaBlock = mediaLesson.blocks.find((block) => block.heading.en === "Audio and video");
assert.ok(mediaBlock, "HTML lesson 4 must retain its Audio and video section");
assert.equal(
  mediaBlock.paragraphs.en.length,
  mediaBlock.paragraphs.si.length,
  "Audio and video guidance must have matching English and Sinhala paragraph counts"
);

const englishGuidance = mediaBlock.paragraphs.en.join(" ");
const sinhalaGuidance = mediaBlock.paragraphs.si.join(" ");
assert.match(englishGuidance, /captions or transcripts/i, "English guidance must explain text alternatives for media");
assert.match(englishGuidance, /avoid starting sound automatically/i, "English guidance must discourage autoplay");
assert.match(englishGuidance, /without relying on sound alone/i, "English guidance must explain access without sound");
assert.match(sinhalaGuidance, /Captions හෝ Transcripts/, "Sinhala guidance must explain text alternatives for media");
assert.match(sinhalaGuidance, /ස්වයංක්‍රීයව ආරම්භ කිරීමෙන් වළකින්න/, "Sinhala guidance must discourage autoplay");
assert.match(sinhalaGuidance, /ශබ්දය මත පමණක් රඳා නොසිට/, "Sinhala guidance must explain access without sound");

console.log("Lesson media accessibility content passed: English and Sinhala both cover captions/transcripts, autoplay avoidance and access without sound.");
