import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const course = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/page.tsx"), "utf8");
const lesson = fs.readFileSync(path.join(process.cwd(), "app/academy/[courseSlug]/learn/[lessonId]/page.tsx"), "utf8");
const policy = fs.readFileSync(path.join(process.cwd(), "app/academy/access-policy.ts"), "utf8");

assert.ok(course.includes('role="progressbar" aria-label={si ? "පාඨමාලා ප්‍රගතිය" : "Course progress"}'), "course progress must expose a localized progressbar name");
assert.ok(course.includes("aria-valuemin={0} aria-valuemax={100}"), "course progress must expose its valid range");
assert.ok(course.includes("aria-valuetext={si ?"), "course progress must announce its localized percentage");
assert.ok(lesson.includes('role="progressbar" aria-label={si ? "පාඩම් ප්‍රගතිය" : "Lesson progress"}'), "lesson progress must expose a localized progressbar name");
assert.ok(lesson.includes("aria-valuemin={0} aria-valuemax={100}"), "lesson progress must expose its valid range");
assert.ok(lesson.includes("aria-valuenow={Math.round(((currentIndex + 1) / lessons.length) * 100)}"), "lesson progress must expose its current percentage");
assert.ok(lesson.includes("aria-valuetext={si ?"), "lesson progress must announce its localized position");
assert.ok(lesson.includes('id="lesson-practice-question"'), "lesson knowledge-check question must have an identifier");
assert.ok(lesson.includes('role="group" aria-labelledby="lesson-practice-question"'), "lesson answer options must be grouped and named by their question");
assert.ok(lesson.includes('aria-pressed={practiceAnswer === index}'), "lesson knowledge-check options must expose their pressed state");
assert.ok(lesson.includes('role="status"'), "lesson knowledge-check feedback must be announced");
assert.ok(lesson.includes('disabled={completed || Boolean(lesson.practice && (!practiceChecked || practiceAnswer !== lesson.practice.answerIndex))}'), "lesson completion must remain gated by a passed knowledge check");
assert.ok(lesson.includes("if (!course || !lesson || !canAccessLesson(course.access, lessonIndex))"), "lesson route must reject missing and inaccessible lessons");
assert.ok(policy.includes('lessonIndex >= 0 && access === "free"'), "lesson access must be limited to free courses and valid lesson indexes");
assert.ok(policy.includes('access === "free" && lessonIndex >= 0'), "lesson completion must be limited to free courses and valid lesson indexes");
console.log("Course and lesson accessibility tests passed: localized progress semantics, named knowledge-check group and lesson access guard.");
