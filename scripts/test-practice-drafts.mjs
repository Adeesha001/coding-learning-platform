import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
function loadTypeScript(relativePath) {
  const filename = path.join(root, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const loadedModule = { exports: {} };
  const execute = vm.runInThisContext(
    `(function(exports, require, module) { ${output}\n})`,
    { filename }
  );
  execute(loadedModule.exports, () => { throw new Error("Unexpected import"); }, loadedModule);
  return loadedModule.exports;
}

const storage = loadTypeScript("app/practice/draft-storage.ts");
const validation = loadTypeScript("app/practice/challenge-validation.ts");
const {
  parsePracticeDrafts, serializePracticeDrafts, parsePracticeProgress,
  serializePracticeProgress, PRACTICE_DRAFT_MAX_LENGTH
} = storage;
const { validatePracticeCode } = validation;
const allowed = ["profile", "list", "image"];

assert.deepEqual(parsePracticeDrafts(null, allowed), {}, "missing storage returns no drafts");
assert.deepEqual(parsePracticeDrafts("{broken", allowed), {}, "malformed JSON is ignored");
assert.deepEqual(parsePracticeDrafts("[]", allowed), {}, "arrays are not valid draft maps");
assert.deepEqual(parsePracticeDrafts('"text"', allowed), {}, "primitive JSON is not a draft map");

const restored = parsePracticeDrafts(JSON.stringify({
  profile: "<h1>My profile</h1>",
  list: "<ul><li>HTML</li></ul>",
  unknown: "must not be restored",
  image: 42,
  oversized: "x".repeat(PRACTICE_DRAFT_MAX_LENGTH + 1)
}), allowed);
assert.deepEqual(restored, {
  profile: "<h1>My profile</h1>",
  list: "<ul><li>HTML</li></ul>"
}, "only known challenge IDs with bounded string drafts are restored");

const nextDrafts = { ...restored, image: '<img src="photo.png" alt="Photo">' };
const saved = serializePracticeDrafts(nextDrafts, allowed);
assert.deepEqual(parsePracticeDrafts(saved, allowed), nextDrafts, "valid drafts survive a save-and-restore round trip");
assert.deepEqual(
  parsePracticeDrafts(serializePracticeDrafts({ ...nextDrafts, extra: "ignore" }, allowed), allowed),
  nextDrafts,
  "unknown challenge IDs are excluded when saving"
);
assert.equal(
  parsePracticeDrafts(JSON.stringify({ profile: "x".repeat(11) }), allowed, 10).profile,
  undefined,
  "custom size limits are applied during restore"
);
assert.equal(
  JSON.parse(serializePracticeDrafts({ profile: "x".repeat(11) }, allowed, 10)).profile,
  undefined,
  "custom size limits are applied during save"
);

const exactLimitDraft = "x".repeat(PRACTICE_DRAFT_MAX_LENGTH);
assert.equal(
  parsePracticeDrafts(JSON.stringify({ profile: exactLimitDraft }), allowed).profile.length,
  PRACTICE_DRAFT_MAX_LENGTH,
  "a draft at the exact supported size is restored"
);
assert.equal(
  JSON.parse(serializePracticeDrafts({ profile: exactLimitDraft }, allowed)).profile.length,
  PRACTICE_DRAFT_MAX_LENGTH,
  "a draft at the exact supported size is saved"
);
assert.equal(
  parsePracticeDrafts(JSON.stringify({ profile: `${exactLimitDraft}x` }), allowed).profile,
  undefined,
  "a draft one character over the supported size is rejected"
);
assert.equal(
  JSON.parse(serializePracticeDrafts({ profile: `${exactLimitDraft}x` }, allowed)).profile,
  undefined,
  "an oversized draft is excluded before saving"
);

const progress = parsePracticeProgress(JSON.stringify([
  "profile", "profile", "unknown", 7, "list", "__proto__"
]), allowed);
assert.deepEqual(progress, ["profile", "list"], "progress restore keeps only known unique challenge IDs");
assert.deepEqual(parsePracticeProgress("{broken", allowed), [], "malformed progress storage returns an empty list");
assert.deepEqual(parsePracticeProgress(JSON.stringify({ profile: true }), allowed), [], "non-array progress is rejected");
assert.deepEqual(
  parsePracticeProgress(serializePracticeProgress(["profile", "profile", "unknown", "image"], allowed), allowed),
  ["profile", "image"],
  "progress survives a normalized save-and-restore round trip"
);

const htmlChecks = [/<h1\b[^>]*>/i, /<p\b[^>]*>/i];
assert.equal(validatePracticeCode("<!-- <h1>fake</h1> --><p>Real</p>", "html", htmlChecks), false,
  "HTML comments cannot satisfy challenge checks");
assert.equal(validatePracticeCode("<h1>Title</h1><p>Text</p>", "html", htmlChecks), true,
  "valid HTML elements satisfy the expected checks");
assert.equal(validatePracticeCode("<!-- <h1>fake</h1> -->", "html", [/<h1\b[^>]*>/i]), false,
  "comment-only HTML fails");
assert.equal(validatePracticeCode("/* padding: 10px; */", "css", [/\bpadding\s*:/i]), false,
  "CSS comments cannot satisfy checks");
assert.equal(validatePracticeCode(".card { padding: 10px; }", "css", [/\bpadding\s*:/i]), true,
  "valid CSS declarations satisfy checks");
assert.equal(validatePracticeCode("// function greet(name) { return name; }", "js", [/\bfunction\s+greet\s*\(\s*name\s*\)/]), false,
  "JavaScript line comments cannot satisfy checks");
assert.equal(validatePracticeCode("function greet(name) { return name; }", "js", [/\bfunction\s+greet\s*\(\s*name\s*\)/]), true,
  "valid JavaScript function structure satisfies checks");
assert.equal(validatePracticeCode("anything", "js", []), false,
  "an empty check list cannot mark a challenge complete");
const reusablePattern = /<h1\b[^>]*>/gi;
assert.equal(validatePracticeCode("<h1>First</h1>", "html", [reusablePattern]), true,
  "global regex checks work on the first validation");
assert.equal(validatePracticeCode("<h1>Second</h1>", "html", [reusablePattern]), true,
  "global regex lastIndex is reset between validations");

console.log("Practice workspace tests passed: draft/progress storage, comment-aware checks, valid snippets and repeatable validation.");
