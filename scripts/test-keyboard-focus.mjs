import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const css = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.match(
  css,
  /:where\(a, button, input, select, textarea, \[tabindex\]\):focus-visible\s*\{[^}]*outline:\s*2px solid #[0-9a-f]{6};[^}]*outline-offset:\s*3px;/i,
  "interactive elements must have a consistent visible keyboard-focus indicator",
);
assert.doesNotMatch(
  css,
  /:where\(a, button, input, select, textarea, \[tabindex\]\):focus-visible\s*\{[^}]*outline:\s*(?:none|0)(?:;|\s)/i,
  "the shared keyboard-focus indicator must not be disabled",
);

console.log("Keyboard focus tests passed: shared visible focus indicators are present for interactive elements.");
