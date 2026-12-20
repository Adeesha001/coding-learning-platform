import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const css = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");
const dashboard = fs.readFileSync(path.join(process.cwd(), "app/dashboard/page.tsx"), "utf8");
const profile = fs.readFileSync(path.join(process.cwd(), "app/profile/page.tsx"), "utf8");

assert.match(css, /\.dashboard-links a,\s*\.dashboard-activity-item > a\s*\{[^}]*min-height:\s*40px/s,
  "dashboard and profile activity links must have a comfortable minimum touch target");
assert.match(css, /\.dashboard-links a:focus-visible,\s*\.dashboard-activity-item > a:focus-visible\s*\{[^}]*outline:/s,
  "dashboard and profile activity links must show a visible keyboard focus indicator");
assert.match(dashboard, /<nav className="dashboard-links" aria-label=\{si \? "ඉක්මන් සබැඳි" : "Quick links"\}>/, "dashboard quick links must be exposed as a localized named navigation landmark");
assert.match(profile, /className="dashboard-activity-list"/, "profile activity links must remain present");

console.log("Dashboard navigation accessibility tests passed: touch target size and visible keyboard focus.");
