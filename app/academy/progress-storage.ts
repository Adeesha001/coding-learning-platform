import { courses } from "./course-data";
import { getCourseLessons } from "./lesson-data";
import { canCompleteLesson } from "./access-policy";

export type LearningProgress = Record<string, string[]>;

/**
 * Reads browser-local lesson progress and keeps only known, accessible lesson IDs.
 * This is a client-side data consistency helper, not an authorization boundary.
 */
export function readLearningProgress(raw: string | null): LearningProgress {
  if (!raw) return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {};
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

  const source = parsed as Record<string, unknown>;
  return Object.fromEntries(courses.map((course) => {
    const lessons = getCourseLessons(course.slug);
    const saved = source[course.slug];
    const validIds = new Set(lessons.map((lesson) => lesson.id));
    const accepted = Array.isArray(saved)
      ? saved.filter((id): id is string => {
          if (typeof id !== "string" || !validIds.has(id)) return false;
          return canCompleteLesson(course.access, lessons.findIndex((lesson) => lesson.id === id));
        })
      : [];
    return [course.slug, [...new Set(accepted)]];
  }));
}
