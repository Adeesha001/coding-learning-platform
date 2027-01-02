import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/practice/page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.ok(page.includes('<div className="practice-file-tabs" role="tablist" aria-label={si ? "කේත ගොනු" : "Code files"}>'), "code file selector needs a localized tab-list name");
assert.ok(page.includes('role="tab" aria-selected={activeFile === file}'), "file tabs must expose selected state");
assert.ok(page.includes('aria-pressed={selectedId === item.id}'), "challenge selection buttons must expose their selected state to assistive technology");
assert.ok(page.includes('<label className="practice-muted" htmlFor="practice-code">'), "code editor needs a visible label");
assert.ok(page.includes('<textarea id="practice-code"'), "code editor must match its label ID");
assert.ok(page.includes("maxLength={PRACTICE_DRAFT_MAX_LENGTH}"), "code editor must enforce the same size limit as draft storage");
assert.ok(page.includes('<iframe title={si ? "කේතයේ පෙරදසුන" : "Code preview"} className="practice-preview-frame" sandbox=""'), "preview must have a localized title and restrictive sandbox");
assert.ok(page.includes('className={feedback === "success" ? "practice-feedback success" : "practice-feedback error"} role="status"'), "challenge feedback must be announced as a status");
assert.ok(page.includes('onClick={() => setShowHint((value) => !value)}'), "hint control must remain interactive");
assert.ok(page.includes('onClick={() => setShowPreview((value) => !value)}'), "preview visibility control must remain interactive");
assert.ok(page.includes('aria-expanded={showPreview} aria-controls="practice-preview-panel"'), "preview toggle must expose its expanded state and controlled panel");
assert.ok(page.includes('<section id="practice-preview-panel" className="practice-preview">'), "preview panel must have the ID referenced by its toggle");
assert.ok(page.includes('onClick={() => { setChallengeDrafts((previous) => { const next = { ...previous, [selected.id]: selected.starter };'), "reset must restore the selected challenge starter");
assert.ok(page.includes("Completed challenges:"), "completion count must be visible in English");
assert.ok(page.includes('className="practice-progress-count" aria-live="polite" aria-atomic="true"'), "completion count changes must be announced politely and as one complete status");
assert.ok(page.includes("සම්පූර්ණ කළ අභියෝග:"), "completion count must be visible in Sinhala");
assert.ok(page.includes("JavaScript is kept separate and is not executed"), "page must disclose JavaScript is not executed");
assert.ok(page.includes(String.raw`/\.card\s*\{[^}]*\b(?:background(?:-color)?|background-image)\s*:/i`), "CSS background and background-image checks must be scoped to the .card rule");
assert.ok(page.includes("background-color or background-image"), "CSS challenge hint must explain both accepted background options in English");
assert.ok(page.includes("background-color හෝ background-image"), "CSS challenge hint must explain both accepted background options in Sinhala");
assert.ok(page.includes(String.raw`/\.card\s*\{[^}]*\bpadding\s*:/i`), "CSS padding check must be scoped to the .card rule");
assert.ok(page.includes(String.raw`/\.card\s*\{[^}]*\bborder-radius\s*:/i`), "CSS border-radius check must be scoped to the .card rule");
assert.ok(styles.includes(".practice-workspace { display:grid; grid-template-columns:300px minmax(0,1fr);"), "workspace must retain its desktop two-column layout");
assert.ok(styles.includes("@media(max-width:820px){.practice-workspace{grid-template-columns:1fr}"), "workspace must collapse to one column on smaller screens");
assert.ok(styles.includes(".practice-editor:focus-visible,.practice-actions button:focus-visible"), "keyboard focus indicators must remain visible");

console.log("Practice accessibility tests passed: localized tabs, labeled editor, sandboxed preview, status feedback, controls and responsive layout.");
