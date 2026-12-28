import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const provider = fs.readFileSync(
  path.join(process.cwd(), "app/components/language-provider.tsx"),
  "utf8",
);
const layout = fs.readFileSync(
  path.join(process.cwd(), "app/layout.tsx"),
  "utf8",
);

assert.match(provider, /useState<Language>\("en"\)/,
  "language provider must start with a valid English fallback");
assert.match(provider, /function isLanguage\(value: string \| null\): value is Language/,
  "stored language values must be validated before use");
assert.match(provider, /window\.localStorage\.getItem\(LANGUAGE_STORAGE_KEY\)/,
  "language preference must be restored from browser storage");
assert.match(provider, /window\.addEventListener\("storage", syncLanguage\)/,
  "language changes in another browser tab must be observed");
assert.match(provider, /return \(\) => window\.removeEventListener\("storage", syncLanguage\)/,
  "the cross-tab storage listener must be removed when the provider unmounts");
assert.match(provider, /event\.key === LANGUAGE_STORAGE_KEY \|\| event\.key === null/,
  "removing the saved preference or clearing storage in another tab must be observed");
assert.match(provider, /updateLanguage\(isLanguage\(event\.newValue\) \? event\.newValue : "en"\)/,
  "removing the saved language preference must restore the valid English default");
assert.match(provider, /window\.localStorage\.setItem\(LANGUAGE_STORAGE_KEY, nextLanguage\)/,
  "language changes must be persisted for the next visit");
assert.match(provider, /document\.documentElement\.lang = language/,
  "the document language must follow the selected interface language");
assert.match(provider, /\}, \[language\]\)/,
  "document language must update whenever the selected language changes");
assert.match(layout, /<html\s+lang="en"/,
  "the server-rendered document must provide a valid initial language");

console.log("Language provider tests passed: validated preference restore, cross-tab sync, persistence and document language.");
