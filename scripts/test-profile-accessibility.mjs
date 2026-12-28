import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const profile = fs.readFileSync(path.join(process.cwd(), "app/profile/page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.match(profile, /<nav className="dashboard-links" aria-label=\{si \? "පැතිකඩ සබැඳි" : "Profile links"\}>/, "profile quick links must be exposed as a localized named navigation landmark");

assert.match(profile, /role="list" aria-label=\{si \? "ඇගයීම් ප්‍රතිඵල ලැයිස්තුව" : "Assessment results list"\}/,
  "profile assessment history must expose a localized accessible list name");
assert.match(profile, /className="dashboard-activity-item" role="listitem" key=\{item\.attemptId\}/,
  "each assessment history entry must expose list item semantics");
assert.match(profile, /role="list" aria-label=\{si \? "සම්පූර්ණ කළ පාඩම් ලැයිස්තුව" : "Completed lessons list"\}/,
  "profile learning activity must expose a localized accessible list name");
assert.match(profile, /className="dashboard-activity-item" role="listitem" key=\{item\.id\}/,
  "each completed lesson activity must expose list item semantics");

assert.equal((profile.match(/role="status" aria-live="polite"/g) ?? []).length, 6,
  "profile progress and assessment loading, unavailable and empty states must each have polite status semantics");

assert.match(profile, /aria-label=\{si \? item\.lessonTitle \+ " - නැවත බලන්න" : "Review " \+ item\.lessonTitle\}/,
  "completed lesson review links must have descriptive localized accessible names");
assert.ok(profile.includes('item.score}/${item.total} (${item.percent}%)') && profile.includes('toLocaleDateString("si-LK")') && profile.includes('toLocaleDateString("en-US")'),
  "assessment detail link names must include localized course, score and date details");

assert.ok(!profile.includes("Loading your activity..."),
  "profile must not announce a second duplicate activity loading message");

assert.match(profile, /<time dateTime=\{item\.completedAt\}>/, 
  "profile assessment history dates must expose machine-readable timestamps");

assert.match(profile, /courses\.filter\(\(course\) => course\.access === "free"\)\.flatMap/,
  "profile learning activity must include only lessons from free courses");
assert.match(profile, /lessons\.filter\(\(lesson\) => completed\.has\(lesson\.id\)\)/,
  "profile learning activity must count only completed lessons belonging to the course");
assert.match(profile, /const totalFreeLessons = courses\.filter\(\(course\) => course\.access === "free"\)/,
  "profile completion denominator must include only free-course lessons");
assert.match(profile, /Math\.min\(100, Math\.round\(\(activities\.length \/ totalFreeLessons\) \* 100\)\)/,
  "profile completion percentage must be rounded and capped at 100 percent");

assert.match(profile, /const completionPercent = totalFreeLessons/,
  "profile progress must be calculated from validated completed free lessons");
assert.match(profile, /className="dashboard-progress" role="progressbar"/,
  "profile progress must expose progressbar semantics");
assert.match(profile, /aria-valuemin=\{0\} aria-valuemax=\{100\}/,
  "profile progress must expose a valid range");
assert.match(profile, /aria-valuenow=\{loaded \? completionPercent : 0\}/,
  "profile progress must expose a safe loading and loaded numeric value");
assert.match(profile, /aria-label=\{si \? "සම්පූර්ණ කළ පාඩම් ප්‍රගතිය" : "Completed lesson progress"\}/,
  "profile progress must have a localized accessible name");
assert.match(profile, /aria-valuetext=\{loaded \?/,
  "profile progress must expose localized loading and percentage text");
assert.equal((profile.match(/aria-busy=\{!loaded\}/g) ?? []).length, 2,
  "profile learning activity and assessment history panels must expose their loading state");

assert.match(profile, /This profile uses browser Local Storage/i,
  "profile must retain its local-only data disclosure");

assert.ok(styles.includes(".dashboard-activity-item > a {\n  min-height: 44px;"),
  "profile activity links must provide comfortable touch targets");
assert.ok(styles.includes("@media (max-width: 560px) {\n  .dashboard-activity-item {\n    gap: 12px;"),
  "profile activity rows must add spacing on narrow screens");

assert.match(profile, /const \[storageError, setStorageError\] = useState\(false\)/, "profile must track browser storage read failures separately from an empty history");
assert.match(profile, /setStorageError\(true\)/, "profile must record local storage read failures");
assert.ok(profile.includes("role=\"alert\"") && profile.includes("Saved browser data could not be read") && profile.includes("දත්ත කියවිය නොහැක"), "profile must announce storage failure in English and Sinhala");

assert.ok(profile.includes("Progress unavailable") && profile.includes("Completed lessons are unavailable.") && profile.includes("Assessment results are unavailable.") && profile.includes("{!storageError && <div className=\"dashboard-progress\""),
  "profile must not present storage failures as genuine empty learning or assessment history");
assert.ok(profile.includes("loaded && !storageError"),
  "profile totals must remain unavailable when browser storage cannot be read");

console.log("Profile accessibility tests passed: validated progress, localized semantics and touch targets.");
