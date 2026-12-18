export type CourseAccess = "free" | "premium";

export function canAccessLesson(access: CourseAccess, lessonIndex: number): boolean {
  return lessonIndex >= 0 && access === "free";
}

export function canCompleteLesson(access: CourseAccess, lessonIndex: number): boolean {
  return access === "free" && lessonIndex >= 0;
}

export function canAccessAiTutor(isPremiumMember: boolean): boolean {
  return isPremiumMember === true;
}
