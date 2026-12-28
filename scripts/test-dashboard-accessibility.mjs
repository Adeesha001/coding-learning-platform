import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const dashboard = fs.readFileSync(path.join(process.cwd(), "app/dashboard/page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.ok(dashboard.includes('role="list" aria-label={si ? "ඇගයීම් ප්‍රතිඵල ලැයිස්තුව" : "Assessment results list"}'),
  "dashboard assessment history must expose a localized accessible list name");
assert.ok(dashboard.includes('<div role="listitem" key={item.attemptId}>'),
  "each dashboard assessment result must expose list item semantics");
assert.ok(dashboard.includes('item.score}/${item.total} (${item.percent}%)') && dashboard.includes('toLocaleDateString("si-LK")') && dashboard.includes('toLocaleDateString("en-US")'),
  "dashboard assessment link names must include localized course, score and date details");
assert.ok(dashboard.includes('<time dateTime={item.completedAt}>'),
  "dashboard assessment history dates must expose machine-readable timestamps");

assert.ok(dashboard.includes('className="dashboard-progress" role="progressbar"'),
  "the visual course progress indicator must expose progressbar semantics");
assert.ok(dashboard.includes("aria-valuemin={0} aria-valuemax={100}"),
  "the progressbar must expose its valid range");
assert.ok(dashboard.includes("aria-valuenow={loaded ? percent : 0}"),
  "the progressbar must expose a safe numeric value while loading and after loading");
assert.ok(dashboard.includes('aria-label={si ? "Fundamentals පාඨමාලා ප්‍රගතිය" : "Fundamentals course progress"}'),
  "the progressbar must have a localized accessible name");
assert.ok(dashboard.includes('aria-valuetext={loaded ? `${percent}%` : (si ? "දත්ත ලබාගනිමින්" : "Loading progress")}'),
  "the progressbar must announce its localized loading or percentage text");

assert.ok(dashboard.includes('role="list" aria-label={si ? "ඔබේ ජයග්‍රහණ ලැයිස්තුව" : "Your achievements list"}'),
  "dashboard achievements must expose a localized accessible list name");
assert.ok(dashboard.includes("aria-busy={!loaded}"),
  "dashboard achievements must expose when their content is still loading");
assert.ok(dashboard.includes('className="dashboard-badge" role="listitem"'),
  "each dashboard achievement must expose list item semantics");
assert.ok(dashboard.includes('role="status" aria-live="polite">{si ? "ප්‍රතිඵල ලබාගනිමින්..." : "Loading your results..."}'),
  "dashboard assessment loading state must be announced politely");
assert.ok(dashboard.includes('role="status" aria-live="polite">{si ? "තවම අවසන් ඇගයීමක් සම්පූර්ණ කර නැහැ." : "You have not completed a final assessment yet."}'),
  "dashboard assessment empty state must be announced politely");
assert.ok(dashboard.includes('<article className="academy-detail-panel" aria-busy={!loaded}>'),
  "dashboard assessment panel must expose its loading state");
assert.ok(styles.includes(".dashboard-grid > *,\n.dashboard-content > * {\n  min-width: 0;"),
  "dashboard cards must be allowed to shrink inside narrow layouts");
assert.ok(styles.includes(".dashboard-links[role=\"list\"] > [role=\"listitem\"] {\n  min-width: 0;\n  max-width: 100%;\n  overflow-wrap: anywhere;"),
  "dashboard assessment entries must wrap long content instead of overflowing");
assert.ok(styles.includes("@media (max-width: 560px) {\n  .dashboard-stat,\n  .dashboard-content > article {\n    padding-inline: 16px;"),
  "dashboard panels must retain compact horizontal padding on small screens");

assert.ok(styles.includes(".dashboard-goals button {\n  min-height: 44px;"),
  "dashboard daily-goal controls must provide a comfortable mobile touch target");
assert.ok(styles.includes(".dashboard-goals button:focus-visible"),
  "dashboard daily-goal controls must retain a visible keyboard focus style");

assert.match(dashboard, /const \[storageError, setStorageError\] = useState\(false\)/, "dashboard must track browser storage read failures separately from an empty history");
assert.match(dashboard, /setStorageError\(true\)/, "dashboard must record local storage read failures");
assert.ok(dashboard.includes("role=\"alert\"") && dashboard.includes("Saved browser data could not be read") && dashboard.includes("දත්ත කියවිය නොහැක"), "dashboard must announce storage failure in English and Sinhala");

assert.ok(dashboard.includes("Progress unavailable") && dashboard.includes("Assessment results are unavailable.") && dashboard.includes("Next lesson is unavailable."),
  "dashboard must not present storage failures as genuine empty progress or assessment history");
assert.ok(dashboard.includes("loaded && !storageError") && dashboard.includes("{!storageError && <div className=\"dashboard-progress\""),
  "dashboard totals must remain unavailable when browser storage cannot be read");

console.log("Dashboard accessibility tests passed: localized lists, progressbar, status announcements and touch targets.");
