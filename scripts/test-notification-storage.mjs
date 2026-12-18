import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
const filename = path.join(root, "app/notifications/notification-storage.ts");
const source = fs.readFileSync(filename, "utf8");
const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const loadedModule = { exports: {} };
const localRequire = (request) => {
  throw new Error(`Unsupported import "${request}" in notification-storage.ts`);
};
const execute = vm.runInThisContext(
  `(function(exports, require, module) { ${output}\\n})`,
  { filename }
);
execute(loadedModule.exports, localRequire, loadedModule);
const storage = loadedModule.exports;

assert.deepEqual(
  storage.readKnownNotificationIds(null, ["notice-a"]),
  [],
  "missing storage should return an empty list"
);
assert.deepEqual(
  storage.readKnownNotificationIds("{broken", ["notice-a"]),
  [],
  "malformed storage should return an empty list"
);
assert.deepEqual(
  storage.readKnownNotificationIds(JSON.stringify([
    "notice-a",
    "notice-a",
    "hidden-category-notice",
    "unknown-notice",
    42,
    null,
  ]), ["notice-a", "hidden-category-notice"]),
  ["notice-a", "hidden-category-notice"],
  "known read markers should be validated, deduplicated and retained even when their category is hidden"
);
assert.deepEqual(
  storage.mergeReadNotificationIds(["notice-a", "notice-hidden"], ["notice-b", "notice-a"]),
  ["notice-a", "notice-hidden", "notice-b"],
  "marking visible notices read should preserve previous read markers for hidden categories"
);

console.log("Notification storage tests passed: malformed data, known IDs, deduplication and hidden-category read-state preservation.");
