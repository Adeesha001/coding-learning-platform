import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/quiz/result/page.tsx"), "utf8");

assert.match(source, /<strong>\{result\.percent\}%<\/strong>/,
  "the assessment result must continue to display the percentage as text");
assert.match(source, /className="dashboard-progress" role="progressbar"/,
  "the assessment percentage must expose progressbar semantics");
assert.match(source, /aria-valuemin=\{0\} aria-valuemax=\{100\} aria-valuenow=\{result\.percent\}/,
  "the assessment progressbar must expose its valid range and actual percentage");
assert.match(source, /aria-label=\{si \? "ඇගයීමේ ප්‍රතිශතය" : "Assessment percentage"\}/,
  "the assessment progressbar must have a localized accessible name");
assert.match(source, /aria-valuetext=\{result\.percent \+ "%"/,
  "the assessment progressbar must announce the percentage in text");
assert.match(source, /style=\{\{ width: result\.percent \+ "%"/,
  "the visual progress indicator must match the saved percentage");

assert.match(source, /<section className="academy-container dashboard-content" aria-labelledby="assessment-answer-review-title">/,
  "the answer review section must be programmatically associated with its heading");
assert.match(source, /<h2 id="assessment-answer-review-title">\{si \? "පිළිතුරු සමාලෝචනය" : "Answer review"\}<\/h2>/,
  "the answer review heading must provide a localized accessible section name");

console.log("Assessment result accessibility tests passed: visible score, localized progressbar name, range and percentage.");
