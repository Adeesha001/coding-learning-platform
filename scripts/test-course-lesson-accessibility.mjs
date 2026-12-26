import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const course = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/page.tsx"), "utf8");
const lesson = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/learn/[lessonId]/page.tsx"), "utf8");
const policy = fs.readFileSync(path.join(process.cwd(), "app/academy/access-policy.ts"), "utf8");
const styles = fs.readFileSync(path.join(process.cwd(), "app/globals.css"), "utf8");
assert.ok(styles.includes(".academy-detail-heading h1 { overflow-wrap: anywhere; }"), "long course titles must wrap within the mobile detail layout");
assert.ok(styles.includes(".academy-curriculum-list li { grid-template-columns: 28px minmax(0, 1fr) auto; gap: 7px; font-size: 10px; }"), "mobile curriculum rows must allow the topic column to shrink without forcing horizontal overflow");
assert.ok(styles.includes(".academy-curriculum-list li > :nth-child(2) { min-width: 0; overflow-wrap: anywhere; }"), "long curriculum topics must wrap inside their grid column");
assert.ok(styles.includes(".academy-detail-content .academy-secondary-link { display: flex; min-height: 44px; align-items: center; justify-content: center; }"), "course detail secondary links must provide a comfortable mobile tap target");


assert.ok(course.includes('role="progressbar" aria-label={si ? "පාඨමාලා ප්‍රගතිය" : "Course progress"}'), "course progress must expose a localized progressbar name");
assert.ok(course.includes('{premium && <b role="img" aria-label={si ? "අගුළු දැමූ Premium පාඩම් මාතෘකාව" : "Locked Premium lesson topic"}>🔒</b>}'), "Premium curriculum lock icons must have localized accessible names");
assert.ok(course.includes('{topic}{premium && <b role="img"'), "curriculum lock indicators must only render for Premium courses");
assert.ok(course.includes('aria-busy={!progressLoaded}'), "course progress must expose when saved progress is loading");
assert.ok(course.includes('aria-valuenow={progressLoaded ? progressPercent : 0}'), "course progress must expose a safe value while loading");
assert.ok(course.includes('aria-valuetext={progressLoaded ?'), "course progress must announce loading or its localized percentage");
assert.ok(course.includes('role={!progressLoaded ? "status" : undefined}'), "course progress loading text must be announced");
assert.ok(course.includes('{progressLoaded && <Link href={"/academy/" + course.slug + "/learn/'), "continue learning must wait until saved progress is read");
assert.ok(course.includes('{progressLoaded && <Link href={"/academy/" + course.slug + "/quiz"}'), "assessment navigation must wait until saved progress is read");
assert.ok(lesson.includes('role="progressbar" aria-label={si ? "පාඩම් ප්‍රගතිය" : "Lesson progress"}'), "lesson progress must expose a localized progressbar name");
assert.ok(lesson.includes("aria-valuemin={0} aria-valuemax={100}"), "lesson progress must expose its valid range");
assert.ok(lesson.includes("aria-valuenow={Math.round(((currentIndex + 1) / lessons.length) * 100)}"), "lesson progress must expose its current percentage");
assert.ok(lesson.includes("aria-valuetext={si ?"), "lesson progress must announce its localized position");
assert.ok(lesson.includes('id="lesson-practice-question"'), "lesson knowledge-check question must have an identifier");
assert.ok(lesson.includes('role="group" aria-labelledby="lesson-practice-question"'), "lesson answer options must be grouped and named by their question");
assert.ok(lesson.includes("aria-pressed={practiceAnswer === index}"), "lesson knowledge-check options must expose their pressed state");
assert.ok(lesson.includes('role="status"'), "lesson knowledge-check feedback must be announced");
assert.ok(lesson.includes('disabled={completed || Boolean(lesson.practice && (!practiceChecked || practiceAnswer !== lesson.practice.answerIndex))}'), "lesson completion must remain gated by a passed knowledge check");
assert.ok(lesson.includes("if (!course || !lesson || !canAccessLesson(course.access, lessonIndex))"), "lesson route must reject missing and inaccessible lessons");
assert.ok(policy.includes("function isValidLessonIndex(lessonIndex: number): boolean"), "lesson policy must centralize strict integer index validation");
assert.ok(policy.includes('access === "free" && isValidLessonIndex(lessonIndex)'), "lesson access must be limited to free courses and valid integer lesson indexes");
assert.ok(policy.includes('access === "free" && isValidLessonIndex(lessonIndex)'), "lesson completion must be limited to free courses and valid integer lesson indexes");
console.log("Course and lesson accessibility tests passed: progress loading, named knowledge-check group and strict lesson access guard.");
