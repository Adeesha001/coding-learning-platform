import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const dashboard = fs.readFileSync(path.join(process.cwd(), "app/dashboard/page.tsx"), "utf8");

assert.match(dashboard, /role="list" aria-label=\\{si \\? "ඇගයීම් ප්‍රතිඵල ලැයිස්තුව" : "Assessment results list"\\}/,
  "dashboard assessment history must expose a localized accessible list name");
assert.match(dashboard, /<div role="listitem" key=\\{item\\.attemptId\\}>/,
  "each dashboard assessment result must expose list item semantics");
assert.match(dashboard, /aria-label=\\{si \\? \\(course\\?\\.title\\[language\\] \\?\\? item\\.courseSlug\\) \\+ " - විස්තර" : "Details for " \\+ \\(course\\?\\.title\\[language\\] \\?\\? item\\.courseSlug\\)\\}/,
  "dashboard assessment links must have descriptive localized accessible names");
assert.match(dashboard, /<time dateTime=\\{item\\.completedAt\\}>/,
  "dashboard assessment history dates must expose machine-readable timestamps");

assert.match(dashboard, /className="dashboard-progress" role="progressbar"/,
  "the visual course progress indicator must expose progressbar semantics");
assert.match(dashboard, /aria-valuemin=\\{0\\} aria-valuemax=\\{100\\}/,
  "the progressbar must expose its valid range");
assert.match(dashboard, /aria-valuenow=\\{loaded \\? percent : 0\\}/,
  "the progressbar must expose a safe numeric value while loading and after loading");
assert.match(dashboard, /aria-label=\\{si \\? "Fundamentals පාඨමාලා ප්‍රගතිය" : "Fundamentals course progress"\\}/,
  "the progressbar must have a localized accessible name");
assert.match(dashboard, /aria-valuetext=\\{loaded \\? `\\$\\{percent\\}%` : \\(si \\? "දත්ත ලබාගනිමින්" : "Loading progress"\\)\\}/,
  "the progressbar must announce its localized loading or percentage text");

assert.match(dashboard, /role="list" aria-label=\\{si \\? "ඔබේ ජයග්‍රහණ ලැයිස්තුව" : "Your achievements list"\\}/,
  "dashboard achievements must expose a localized accessible list name");
assert.match(dashboard, /className="dashboard-badge" role="listitem"/,
  "each dashboard achievement must expose list item semantics");
assert.match(dashboard, /Finding your next lesson\\.\\.\\.|ඔබේ ඊළඟ පාඩම ලබාගනිමින්/,
  "dashboard must retain its localized next-lesson loading message");
assert.match(dashboard, /role="status" aria-live="polite">\\{si \\? "ප්‍රතිඵල ලබාගනිමින්\\.\\.\\." : "Loading your results\\.\\.\\."\\}/,
  "dashboard assessment loading state must be announced politely");


console.log("Dashboard accessibility tests passed: localized assessment list and progressbar semantics.");
