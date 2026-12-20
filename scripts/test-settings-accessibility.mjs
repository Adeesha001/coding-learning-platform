import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const settings = fs.readFileSync(path.join(process.cwd(), "app/settings/page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.match(settings, /<article className="academy-detail-panel settings-panel" aria-busy=\{!loaded\}>/,
  "notification settings panel must expose its loading state");
assert.match(settings, /role="status" aria-live="polite"/,
  "settings loading state must be announced politely to assistive technology");
assert.match(settings, /si \? "සැකසුම් ලබාගනිමින්\.\.\." : "Loading preferences\.\.\."/,
  "settings loading message must be available in Sinhala and English");
assert.equal((settings.match(/<label className="settings-row"/g) ?? []).length, 1,
  "each preference checkbox must remain wrapped in a label for an accessible name");
assert.match(settings, /checked=\{Boolean\(enabled\[key\]\)\} disabled=\{!loaded\}/,
  "preference controls must reflect saved state and remain disabled until loading completes");
assert.match(settings, /if \(!categories\.includes\(key as typeof categories\[number\]\)\) return;/,
  "preference updates must reject unknown category keys");
assert.match(settings, /window\.localStorage\.setItem\("clp-notification-preferences-v1"/,
  "preference updates must continue using the established local storage key");
assert.match(settings, /push and email delivery are not connected yet/i,
  "settings must disclose that remote notification delivery is not connected");

assert.match(styles, /\.settings-row\s*\{[^}]*min-height:\s*54px;/,
  "settings preference rows must maintain a comfortable minimum touch height");
assert.match(styles, /\.settings-row input\s*\{[^}]*min-height:\s*20px;/,
  "settings checkboxes must maintain a usable minimum control size");
assert.match(styles, /@media\s*\(max-width:\s*560px\)\s*\{[^}]*\.settings-row\s*\{[^}]*gap:\s*12px;[^}]*font-size:\s*12px;/s,
  "settings rows must use compact spacing on narrow mobile viewports");

console.log("Settings accessibility tests passed: loading state, bilingual status, labelled controls, local-only preferences and mobile touch sizing.");
