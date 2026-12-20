import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/feedback/page.tsx"), "utf8");

assert.ok(page.includes('<form className="feedback-form" onSubmit={submitFeedback}>'),
  "feedback form must keep its submit handler");
assert.ok(page.includes("<label>\n              <span>"),
  "feedback controls must use visible labels");
assert.ok(page.includes('maxLength={MAX_FEEDBACK_LENGTH} aria-describedby="feedback-message-count" required'),
  "feedback message must remain required, length-limited and linked to its character guidance");
assert.ok(page.includes('id="feedback-message-count" className="feedback-character-count">{message.length}/{MAX_FEEDBACK_LENGTH}'),
  "the visible character count must use the shared feedback length limit");
assert.ok(page.includes("MAX_FEEDBACK_LENGTH, readFeedbackEntries"),
  "the feedback form must use the same maximum length as storage validation");
assert.ok(page.includes('role="status"'),
  "successful feedback save must be announced to assistive technology");
assert.ok(page.includes('role="alert"'),
  "feedback storage failures must be announced to assistive technology");
assert.ok(page.includes("Feedback could not be saved because browser storage is unavailable."),
  "feedback storage failure message must have an English version");
assert.ok(page.includes("Browser Storage භාවිත කළ නොහැකි නිසා ප්‍රතිචාරය සුරැකීමට නොහැකි වුණා."),
  "feedback storage failure message must have a Sinhala version");
assert.ok(page.includes("disabled={!loaded || !message.trim() || message.trim().length > MAX_FEEDBACK_LENGTH}"),
  "feedback submission must remain disabled while loading or when the message is invalid");
assert.ok(page.includes('!loaded ? <p className="academy-detail-copy">'),
  "feedback history must show a loading state before local data is ready");
assert.ok(page.includes("Feedback is not sent to a server or administrator yet"),
  "the feedback page must disclose that submissions are local-only");

console.log("Feedback accessibility tests passed: visible labels, shared character limit, bilingual status/errors, validation and local-only disclosure.");
