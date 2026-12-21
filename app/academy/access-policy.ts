export type CourseAccess = "free" | "premium";

function isValidLessonIndex(lessonIndex: number): boolean {
  return Number.isInteger(lessonIndex) && lessonIndex >= 0;
}

export function canAccessLesson(access: CourseAccess, lessonIndex: number): boolean {
  return access === "free" && isValidLessonIndex(lessonIndex);
}

export function canCompleteLesson(access: CourseAccess, lessonIndex: number): boolean {
  return access === "free" && isValidLessonIndex(lessonIndex);
}

export function canAccessAiTutor(isPremiumMember: boolean): boolean {
  return isPremiumMember === true;
}
