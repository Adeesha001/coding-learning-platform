import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const course = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/page.tsx"), "utf8");
const lesson = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/learn/[lessonId]/page.tsx"), "utf8");
const policy = fs.readFileSync(path.join(process.cwd(), "app/academy/access-policy.ts"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");
const home = fs.readFileSync(path.join(process.cwd(), "app/components/home-page.tsx"), "utf8");
const translations = fs.readFileSync(path.join(process.cwd(), "app/i18n/translations.ts"), "utf8");
assert.ok(home.includes("t.courses.slice(0, 1)"), "the public free-course section must only display the first, free Fundamentals course");
assert.ok(home.includes('href="/academy/computer-coding-fundamentals"'), "the public free-course card must link directly to Fundamentals");
assert.ok(!/FREE PREVIEW|preview lessons|Explore preview|limited preview/i.test(translations), "bilingual homepage copy must not advertise outdated course or lesson previews");
assert.ok(translations.includes("complete Computer & Coding Fundamentals course, available free"), "English homepage copy must identify the complete free Fundamentals course");
assert.ok(translations.includes("Computer & Coding Fundamentals සම්පූර්ණ පාඨමාලාව නොමිලේ"), "Sinhala homepage copy must identify the complete free Fundamentals course");

assert.ok(styles.includes(".academy-detail-heading h1 { overflow-wrap: anywhere; }"), "long course titles must wrap within the mobile detail layout");
assert.ok(styles.includes(".academy-curriculum-list li { grid-template-columns: 28px minmax(0, 1fr) auto; gap: 7px; font-size: 10px; }"), "mobile curriculum rows must allow the topic column to shrink without forcing horizontal overflow");
assert.ok(styles.includes(".academy-curriculum-list li > :nth-child(2) { min-width: 0; overflow-wrap: anywhere; }"), "long curriculum topics must wrap inside their grid column");
assert.ok(styles.includes(".academy-detail-content .academy-secondary-link { display: flex; min-height: 44px; align-items: center; justify-content: center; }"), "course detail secondary links must provide a comfortable mobile tap target");


assert.ok(course.includes('role="progressbar" aria-label={si ? "පාඨමාලා ප්‍රගතිය" : "Course progress"}'), "course progress must expose a localized progressbar name");
assert.ok(course.includes('{free && (\n            <section className="academy-detail-panel">'), "the detailed curriculum must only render inside the free-course branch");
assert.ok(course.includes('course.curriculum[language].map((topic, index) => <li key={topic}>'), "the free course must retain its complete curriculum list");
assert.ok(!course.includes("overview of the Premium course topics"), "Premium course topic previews must not be exposed");
assert.ok(!course.includes("Locked Premium lesson topic"), "Premium course curriculum preview labels must not be rendered");
assert.ok(course.includes('aria-busy={!currentProgressLoaded}'), "course progress must expose when saved progress is loading");
assert.ok(course.includes('aria-valuenow={currentProgressLoaded ? progressPercent : 0}'), "course progress must expose a safe value while loading");
assert.ok(course.includes('aria-valuetext={currentProgressLoaded ?'), "course progress must announce loading or its localized percentage");
assert.ok(course.includes("const [progressCourseSlug, setProgressCourseSlug] = useState<string | null>(null);") && course.includes("const currentProgressLoaded = progressLoaded && progressCourseSlug === params.courseSlug;"), "course detail must track saved-progress read failures separately from zero progress");
assert.ok(course.includes("setProgressError(true);"), "course detail must record a failed browser-storage read");
assert.ok(course.includes("const [progressRetry, setProgressRetry] = useState(0);"), "course detail must track explicit progress retry attempts");
assert.ok(course.includes("params.courseSlug, course?.access, progressRetry"), "retrying progress must rerun the browser-storage read");
assert.ok(course.includes("onClick={() => setProgressRetry((attempt) => attempt + 1)}"), "course storage errors must expose a working retry action");
assert.ok(course.includes("Retry progress loading") && course.includes("නැවත උත්සාහ කරන්න"), "the progress retry action must be bilingual");
assert.ok(course.includes("Saved progress is unavailable"), "course detail must explain unavailable progress in English");
assert.ok(course.includes("සුරැකි ප්‍රගතිය ලබාගත නොහැකියි"), "course detail must explain unavailable progress in Sinhala");
assert.ok(course.includes("{!progressError && <div className=\"dashboard-progress\""), "course detail must not display a false zero progress bar after a storage failure");
assert.ok(course.includes("{currentProgressLoaded && !progressError && <Link href={\"/academy/\" + course.slug + \"/quiz\"}"), "final assessment navigation must remain hidden until current-course progress is verified");
assert.ok(course.includes('role={!currentProgressLoaded ? "status" : progressError ? "alert" : undefined}'), "course progress loading and storage-error messages must be announced for the current course only");
assert.ok(course.includes('aria-live={!currentProgressLoaded ? "polite" : undefined}'), "course progress loading announcements must be polite and stop repeating after progress is loaded");
assert.ok(course.includes('{currentProgressLoaded && !progressError && <Link href={"/academy/" + course.slug + "/learn/'), "continue learning must wait until current-course saved progress is successfully read");
assert.ok(course.includes('{currentProgressLoaded && !progressError && <Link href={"/academy/" + course.slug + "/quiz"}'), "assessment navigation must wait until current-course saved progress is successfully read");
assert.ok(lesson.includes('role="progressbar" aria-label={si ? "පාඩම් ප්‍රගතිය" : "Lesson progress"}'), "lesson progress must expose a localized progressbar name");
assert.ok(lesson.includes("aria-valuemin={0} aria-valuemax={100}"), "lesson progress must expose its valid range");
assert.ok(lesson.includes("aria-valuenow={Math.round(((currentIndex + 1) / lessons.length) * 100)}"), "lesson progress must expose its current percentage");
assert.ok(lesson.includes("aria-valuetext={si ?"), "lesson progress must announce its localized position");
assert.ok(lesson.includes('id="lesson-practice-question"'), "lesson knowledge-check question must have an identifier");
assert.ok(lesson.includes('role="group" aria-labelledby="lesson-practice-question"'), "lesson answer options must be grouped and named by their question");
assert.ok(lesson.includes("aria-pressed={practiceAnswer === index}"), "lesson knowledge-check options must expose their pressed state");
assert.ok(lesson.includes('type="button"\n                    className={practiceAnswer === index'), "knowledge-check answer choices must use semantic buttons without submitting an enclosing form");
assert.ok(lesson.includes("onClick={() => { setPracticeAnswer(index); setPracticeChecked(false); }}"), "choosing another answer must clear stale knowledge-check feedback");
assert.ok(lesson.includes('disabled={practiceAnswer === null}'), "knowledge-check submission must stay disabled until an answer is selected");
assert.ok(lesson.includes("{practiceChecked && (") && lesson.includes('className={practiceAnswer === lesson.practice.answerIndex ? "lesson-note success" : "lesson-note"} role="status">'), "answer feedback must only appear after checking and be announced to assistive technology");
assert.ok(/setPracticeAnswer\(null\);\s*setPracticeChecked\(false\);\s*\}, \[params\.courseSlug, params\.lessonId\]\)/.test(lesson), "navigating to another lesson must clear the previous answer and result state");
assert.ok(lesson.includes('role="status"'), "lesson knowledge-check feedback must be announced");
assert.ok(lesson.includes('disabled={lessonCompleted || Boolean(lesson.practice && (!practiceChecked || practiceAnswer !== lesson.practice.answerIndex))}'), "lesson completion must remain gated by a passed knowledge check and current-route progress hydration");
assert.ok(lesson.includes("if (!course || !lesson || !canAccessLesson(course.access, lessonIndex))"), "lesson route must reject missing and inaccessible lessons");
assert.ok(lesson.includes('{si ? "Premium පාඩම" : "Premium lesson"}'), "locked Premium sidebar entries must use a generic label instead of revealing lesson titles");
assert.ok(lesson.includes("const [progressLoadedFor, setProgressLoadedFor] = useState<string | null>(null);"), "lesson storage status must track which route has finished loading");
assert.ok(lesson.includes("const progressLoaded = progressLoadedFor === lessonRouteKey;"), "lesson progress must only be considered loaded for the currently rendered route");
assert.ok(lesson.includes("const lessonCompleted = progressLoaded && completed;"), "a previous lesson completion must not render before the current route progress is loaded");
assert.ok(lesson.includes("setProgressLoadedFor(`${params.courseSlug}/${params.lessonId}`);"), "successful and failed storage reads must mark only the matching lesson route as loaded");
assert.ok(/setCompleted\(false\);\s*setSavedProgress\(false\);\s*try\s*\{/.test(lesson), "lesson state must reset before loading another route so stale completion is never shown after a storage failure");
assert.ok(lesson.includes("{progressLoaded && !savedProgress && <p className=\"lesson-storage-warning\""), "lesson storage warning must only appear after the initial storage read fails");
assert.ok(lesson.includes("setProgressLoadedFor(`${params.courseSlug}/${params.lessonId}`);"), "lesson progress loading must finish for the current route on both successful and failed storage reads");
assert.ok(policy.includes("function isValidLessonIndex(lessonIndex: number): boolean"), "lesson policy must centralize strict integer index validation");
assert.ok(policy.includes('access === "free" && isValidLessonIndex(lessonIndex)'), "lesson access must be limited to free courses and valid integer lesson indexes");
assert.ok(policy.includes('access === "free" && isValidLessonIndex(lessonIndex)'), "lesson completion must be limited to free courses and valid integer lesson indexes");
assert.match(course, /<main className="academy-page" aria-busy="true">/,
  "the course detail suspense fallback must expose its busy state while loading");
assert.ok(course.includes('role="status" aria-live="polite"') && course.includes('Loading course...'),
  "the course detail suspense fallback must announce a localized loading status");
assert.ok(course.includes('const { language } = useLanguage();') && course.includes('const si = language === "si";') && course.includes('Loading course...'),
  "the course detail suspense fallback must use the selected site language");

console.log("Course and lesson accessibility tests passed: progress loading, named knowledge-check group and strict lesson access guard.");
