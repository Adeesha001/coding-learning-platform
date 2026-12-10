import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
const filename = path.join(root, "app/practice/draft-storage.ts");
const source = fs.readFileSync(filename, "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const loadedModule = { exports: {} };
const execute = vm.runInThisContext(
  `(function(exports, require, module) { ${output}\\n})`,
  { filename }
);
execute(loadedModule.exports, () => { throw new Error("Unexpected import"); }, loadedModule);
const { parsePracticeDrafts, serializePracticeDrafts, parsePracticeProgress, serializePracticeProgress, PRACTICE_DRAFT_MAX_LENGTH } = loadedModule.exports;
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

console.log("Practice storage tests passed: draft validation, size limits, save/restore, and progress allowlisting/deduplication.");
