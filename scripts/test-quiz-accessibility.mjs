import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/quiz/page.tsx"), "utf8");

assert.match(source, /import \{ readLearningProgress \} from "\.\.\/\.\.\/progress-storage"/,
  "quiz unlock must use the shared validated learning-progress reader");
assert.match(source, /readLearningProgress\(p\)\[params\.courseSlug\]/,
  "quiz unlock must use the same normalized lesson progress as Dashboard and Profile");

assert.match(source, /assessmentQuestionCount[\s\S]*?filter\(\(lesson\) => Boolean\(lesson\.practice\)\)/,
  "saved best-score validation must use the number of questions for the selected course");
assert.match(source, /results <= assessmentQuestionCount/,
  "a saved score above the selected course assessment total must be rejected");
assert.ok(source.includes("const [progressCourseSlug, setProgressCourseSlug] = useState<string | null>(null);"), "quiz progress must be associated with the course whose storage was read");
assert.ok(source.includes("const progressReady = progressLoaded && progressCourseSlug === params.courseSlug;"), "quiz must not reuse progress loaded for a previously viewed course");
assert.ok(source.includes("const [progressLoaded, setProgressLoaded] = useState(false);"), "quiz must wait until saved lesson progress has been read");
assert.ok(source.includes("const [progressLoadError, setProgressLoadError] = useState(false);"), "quiz must distinguish progress-read failures from assessment-save failures");
assert.ok(source.includes("params.courseSlug, assessmentQuestionCount, progressRetry"), "quiz progress retry must rerun the storage read");
assert.ok(source.includes("if (!progressReady || progressLoadError) return"), "quiz must not display an assessment lock until progress has been checked");
assert.ok(source.includes("Retry progress loading") && source.includes("නැවත උත්සාහ කරන්න"), "quiz progress recovery must be available in both languages");
assert.ok(source.includes("setProgressLoaded(false); setProgressRetry((attempt) => attempt + 1);"), "quiz retry must reset loading state and retry the progress read");
assert.match(source, /storageError && <p role="alert" className="practice-code-note">/,
  "a failed progress read must be explained on the locked assessment screen");
assert.match(source, /Lesson progress could not be read/,
  "the locked assessment storage error must have an English explanation");
assert.match(source, /පාඩම් ප්‍රගතිය කියවීමට නොහැකි වුණා/,
  "the locked assessment storage error must have a Sinhala explanation");

assert.match(source, /catch\{setStorageError\(true\);setSubmitted\(true\);\}/,
  "learners must still see their locally calculated answer review when saving the result fails");

assert.match(source, /setStorageError\(true\)/,
  "a browser storage read failure must be exposed to the learner");

assert.ok(source.includes('aria-labelledby={"quiz-question-" + index}'),
  "each quiz question must expose a programmatic name");
assert.ok(source.includes('id={"quiz-question-" + index}>{item.q[language]}</h2>'),
  "each quiz question heading must provide the matching accessible label target");
assert.match(source, /<label className=\{submitted&&optionIndex===item\.answer\?/,
  "answer options must remain native labelled radio controls");
assert.match(source, /name=\{[^}]*question-/,
  "radio answers must remain grouped by question");
assert.match(source, /checked=\{answers\[index\]===optionIndex\}/,
  "selected answer state must remain exposed by the native radio control");
assert.match(source, /disabled=\{submitted\}/,
  "answer options must become unavailable after submission");
assert.match(source, /disabled=\{Object\.keys\(answers\)\.length!==assessmentQuestions\.length\}/,
  "submission must remain unavailable until every question is answered");

// Keep the Premium guard ahead of the learner-facing assessment UI. This is
// a UI regression check; real entitlement enforcement must be server-side.
const premiumGateIndex = source.indexOf('if (course.access === "premium") return');
const quizUiIndex = source.indexOf('className="academy-container quiz-layout"');
assert.ok(premiumGateIndex >= 0, "Premium courses must have an explicit assessment gate");
assert.ok(quizUiIndex >= 0, "the assessment UI must remain identifiable for access-order checks");
assert.ok(premiumGateIndex < quizUiIndex,
  "Premium assessment gate must run before the quiz UI is rendered");
assert.match(source, /Final assessment is part of Premium/,
  "the Premium assessment gate must explain the access requirement in English");
assert.match(source, /අවසන් පරීක්ෂණය Premium තුළ ඇත/,
  "the Premium assessment gate must explain the access requirement in Sinhala");

assert.match(source, /<main className="academy-page" aria-busy="true">/,
  "the quiz suspense fallback must expose its busy state while loading");
assert.ok(source.includes('<h1 role="status" aria-live="polite">{si ? "ප්‍රශ්නාවලිය ලබාගනිමින්..." : "Loading quiz..."}</h1>'),
  "the quiz suspense fallback must announce a localized loading status");
assert.ok(source.includes('const { language } = useLanguage();') && source.includes('const si = language === "si";') && source.includes('return <Suspense fallback='),
  "the quiz suspense fallback must use the selected site language");

console.log("Quiz accessibility and access-order tests passed: named question groups, native radio labels, submission state and Premium UI gate.");
