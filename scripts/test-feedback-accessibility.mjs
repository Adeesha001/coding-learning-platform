import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const page = fs.readFileSync(path.join(process.cwd(), "app/feedback/page.tsx"), "utf8");

assert.match(page, /<form className="feedback-form" onSubmit=\\{submitFeedback\\}>/,
  "feedback form must keep its submit handler");
assert.match(page, /<label>\\s*<span>\\{si \\? "ප්‍රතිචාර වර්ගය" : "Feedback type"\\}<\\/span>\\s*<select/,
  "feedback category selector must have an accessible visible label");
assert.match(page, /<label>\\s*<span>\\{si \\? "ඔබේ අදහස" : "Your feedback"\\}<\\/span>\\s*<textarea/,
  "feedback message field must have an accessible visible label");
assert.match(page, /maxLength=\\{MAX_FEEDBACK_LENGTH\\} aria-describedby="feedback-message-count" required/,
  "feedback message must remain required, length-limited and linked to its character guidance");
assert.match(page, /id="feedback-message-count" className="feedback-character-count">\\{message.length\\}\\/\\{MAX_FEEDBACK_LENGTH\\}/,
  "the visible character count must use the shared feedback length limit");
assert.match(page, /MAX_FEEDBACK_LENGTH, readFeedbackEntries/,
  "the feedback form must use the same maximum length as storage validation");
assert.match(page, /role="status"/,
  "successful feedback save must be announced to assistive technology");
assert.match(page, /role="alert"/,
  "feedback storage failures must be announced to assistive technology");
assert.match(page, /si \\? "Browser Storage භාවිත කළ නොහැකි නිසා ප්‍රතිචාරය සුරැකීමට නොහැකි වුණා\\." : "Feedback could not be saved because browser storage is unavailable\\."/,
  "feedback storage failure message must be bilingual");
assert.match(page, /disabled=\\{!loaded \\|\\| !message\\.trim\\(\\) \\|\\| message\\.trim\\(\\)\\.length > MAX_FEEDBACK_LENGTH\\}/,
  "feedback submission must remain disabled while loading or when the message is invalid");
assert.match(page, /!loaded \\? <p className="academy-detail-copy">/,
  "feedback history must show a loading state before local data is ready");
assert.match(page, /Feedback is not sent to a server or administrator yet/i,
  "the feedback page must disclose that submissions are local-only");

console.log("Feedback accessibility tests passed: labelled fields, shared character limit, bilingual status/errors, validation and local-only disclosure.");
