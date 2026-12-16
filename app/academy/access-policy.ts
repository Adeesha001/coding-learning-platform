export type CourseAccess = "free" | "premium";

/**
 * Premium courses do not offer public lesson previews.
 * This is a client-side product rule, not a substitute for server-side
 * authorization when real authentication and protected content are added.
 */
export function isPremiumPreviewLesson(_access: CourseAccess, _lessonIndex: number): boolean {
  return false;
}

export function canAccessLesson(access: CourseAccess, lessonIndex: number): boolean {
  return lessonIndex >= 0 && access === "free";
}

export function canCompleteLesson(access: CourseAccess, lessonIndex: number): boolean {
  return access === "free" && lessonIndex >= 0;
}
