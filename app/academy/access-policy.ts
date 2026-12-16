export type CourseAccess = "free" | "premium";

/**
 * Premium courses expose only their first lesson as a public preview.
 * This is a client-side product rule, not a substitute for server-side
 * authorization when real authentication and protected content are added.
 */
export function isPremiumPreviewLesson(access: CourseAccess, lessonIndex: number): boolean {
  return access === "premium" && lessonIndex === 0;
}

export function canAccessLesson(access: CourseAccess, lessonIndex: number): boolean {
  return lessonIndex >= 0 && (access === "free" || isPremiumPreviewLesson(access, lessonIndex));
}

export function canCompleteLesson(access: CourseAccess, lessonIndex: number): boolean {
  return access === "free" && lessonIndex >= 0;
}
