import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const filename = path.join(process.cwd(), "app/feedback/feedback-storage.ts");
const source = fs.readFileSync(filename, "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const loadedModule = { exports: {} };
const wrapper = "(function(exports, require, module) {\n" + output + "\n})";
const execute = vm.runInThisContext(wrapper, { filename });
execute(loadedModule.exports, () => { throw new Error("Unexpected import"); }, loadedModule);
const storage = loadedModule.exports;

const valid = (overrides = {}) => ({
  id: "feedback-1",
  category: "suggestion",
  message: "Please add more examples.",
  createdAt: "2026-12-17T00:00:00.000Z",
  ...overrides
});

assert.deepEqual(storage.readFeedbackEntries(null), [], "missing storage should return an empty list");
assert.deepEqual(storage.readFeedbackEntries("{broken"), [], "malformed JSON should return an empty list");
assert.deepEqual(storage.readFeedbackEntries(JSON.stringify({ nope: true })), [], "non-array data should return an empty list");

const entries = storage.readFeedbackEntries(JSON.stringify([
  valid(),
  valid({ id: "feedback-1", message: "Duplicate ID" }),
  valid({ id: "bad-category", category: "admin" }),
  valid({ id: "bad-date", createdAt: "not-a-date" }),
  valid({ id: "too-long", message: "x".repeat(1201) }),
  valid({ id: "blank", message: "   " }),
  valid({ id: "valid-2", category: "issue" })
]));
assert.deepEqual(entries.map((entry) => entry.id), ["feedback-1", "valid-2"], "invalid and duplicate entries should be rejected");

const many = Array.from({ length: 105 }, (_, index) => valid({ id: `feedback-${index}` }));
assert.equal(storage.readFeedbackEntries(JSON.stringify(many)).length, 100, "history should be capped at 100 entries");

const feedbackPage = fs.readFileSync(path.join(process.cwd(), "app/feedback/page.tsx"), "utf8");
assert.match(feedbackPage, /Feedback is not sent to a server or administrator yet/i,
  "the feedback page must clearly disclose that submissions are browser-local");
assert.match(feedbackPage, /Do not include passwords or sensitive personal information/i,
  "the feedback page must warn learners not to submit sensitive information");
assert.match(feedbackPage, /window\\.localStorage\\.setItem\\(STORAGE_KEY, JSON\\.stringify\\(next\\)\\)/,
  "the current feedback form must save only to browser-local storage");
assert.doesNotMatch(feedbackPage, /\\bfetch\\s*\\(/i,
  "the local feedback preview must not imply or perform a server submission");

console.log("Feedback storage tests passed: malformed data, category/date/message validation, duplicate IDs, history limit, and local-only privacy disclosures.");
