import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/quiz/result/page.tsx"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");

assert.match(source, /<h2 className="academy-eyebrow">\\{si \\? "ලකුණු" : "SCORE"\\}<\\/h2>/,
  "the assessment score summary must use a navigable localized heading");
assert.match(source, /<h2 className="academy-eyebrow">\\{si \\? "ප්‍රතිශතය" : "PERCENTAGE"\\}<\\/h2>/,
  "the assessment percentage summary must use a navigable localized heading");
assert.match(source, /<h2 className="academy-eyebrow">\\{si \\? "සම්පූර්ණ කළ දිනය" : "COMPLETED"\\}<\\/h2>/,
  "the assessment completion-date summary must use a navigable localized heading");

assert.match(source, /<strong>\{result\.percent\}%<\/strong>/,
  "the assessment result must continue to display the percentage as text");
assert.match(source, /<time dateTime=\{result\.completedAt\}>/,
  "the completion date must expose its machine-readable timestamp");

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

assert.match(source, /if \(!loaded\) return <main className="academy-page" aria-busy="true">/,
  "the result page must expose its busy state while saved data loads");
assert.match(source, /<h1 role="status" aria-live="polite">\{si \? "ප්‍රතිඵල ලබාගනිමින්\.\.\." : "Loading result\.\.\."\}<\/h1>/,
  "the localized result loading message must be announced politely");
assert.match(source, /fallback=\{<main className="academy-page" aria-busy="true">/,
  "the suspense fallback must expose its busy state");
assert.match(source, /\{si \? "ප්‍රතිඵල ලබාගනිමින්\.\.\." : "Loading result\.\.\."\}/,
  "the suspense fallback loading message must be localized in Sinhala and English");

assert.match(source, /const attemptId = searchParams\.get\("attempt"\)/,
  "the result page must read the requested attempt identifier from the URL");
assert.match(source, /findAssessmentAttempt\(attempts, attemptId\)/,
  "the result page must load the exact requested attempt instead of silently switching to the latest one");

assert.match(source, /const \[storageError, setStorageError\] = useState\(false\)/,
  "the result page must track browser storage read failures separately from missing results");
assert.match(source, /setStorageError\(true\)/,
  "a browser storage exception must be recorded as a storage failure");
assert.match(source, /Unable to read saved results/,
  "English users must receive a clear message when result storage is unavailable");
assert.match(source, /ප්‍රතිඵල කියවීමට නොහැකි වුණා/,
  "Sinhala users must receive a clear message when result storage is unavailable");
assert.match(source, /Browser storage is unavailable/,
  "the storage failure must explain the cause rather than claim the result does not exist");
assert.match(source, /Browser Storage වෙත පිවිසීමට නොහැකි වුණා/,
  "the storage failure explanation must also be available in Sinhala");
assert.match(source, /storageError && <p role="alert" className="practice-code-note">/,
  "storage failures must be announced accessibly as an alert");

assert.match(source, /<Link href="\/dashboard">\{si \? "Dashboard වෙත ආපසු" : "Back to dashboard"\} →<\/Link>/,
  "learners without a saved result must have a clear route back to the dashboard");

assert.match(source, /<section className="academy-container dashboard-content assessment-answer-review" aria-labelledby="assessment-answer-review-title">/,
  "the answer review section must use its responsive class and be programmatically associated with its heading");
assert.match(source, /<h2 id="assessment-answer-review-title">\{si \? "පිළිතුරු සමාලෝචනය" : "Answer review"\}<\/h2>/,
  "the answer review heading must provide a localized accessible section name");

assert.match(source, /<article className="academy-detail-panel quiz-question" key=\{index\} aria-labelledby=\{"assessment-question-" \+ index\}>/,
  "each answer review card must be associated with its question heading");
assert.match(source, /<h2 id=\{"assessment-question-" \+ index\}>\{item\.question\[language\]\}<\/h2>/,
  "each reviewed question must expose a stable accessible heading identifier");

assert.match(source, /className="academy-container dashboard-content assessment-answer-review"/,
  "the answer review must use its dedicated responsive layout");
assert.match(styles, /\.assessment-answer-review\s*\{\s*grid-template-columns:\s*minmax\(0,\s*1fr\);/,
  "the answer review must use the full available width instead of an unused second grid column");
assert.match(styles, /\.assessment-answer-review \.quiz-question\s*\{[^}]*overflow-wrap:\s*anywhere;/,
  "long question and answer text must wrap safely in narrow layouts");

assert.match(source, /<p role="status" className=\{item\.selectedIndex === item\.correctIndex \? "quiz-result-status is-correct" : "quiz-result-status is-incorrect"\}>/,
  "each answer correctness result must be announced as a status");
assert.match(source, /className=\{item\.selectedIndex === item\.correctIndex \? "quiz-result-status is-correct" : "quiz-result-status is-incorrect"\}/,
  "each reviewed answer must clearly distinguish correct from incorrect responses");
assert.match(source, /\(si \? "නිවැරදියි" : "Correct"\).*\(si \? "වැරදියි" : "Incorrect"\)/,
  "answer correctness status must be localized in Sinhala and English");
assert.match(styles, /\.assessment-answer-review \.quiz-result-status\.is-correct/,
  "correct answers must have a distinct visual status");
assert.match(styles, /\.assessment-answer-review \.quiz-result-status\.is-incorrect/,
  "incorrect answers must have a distinct visual status");

console.log("Assessment result accessibility and storage-error tests passed: exact attempt selection, localized storage failures, score and answer review.");
