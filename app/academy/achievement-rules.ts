export type AchievementId =
  | "first-steps"
  | "learning-progress"
  | "first-assessment"
  | "fundamentals-complete";

export function getEarnedBadgeIds(
  completedLessons: number,
  totalLessons: number,
  assessmentCount: number
): AchievementId[] {
  const completed = Number.isInteger(completedLessons) && completedLessons > 0 ? completedLessons : 0;
  const total = Number.isInteger(totalLessons) && totalLessons > 0 ? totalLessons : 0;
  const assessments = Number.isInteger(assessmentCount) && assessmentCount > 0 ? assessmentCount : 0;

  const earned: AchievementId[] = [];
  if (completed >= 1) earned.push("first-steps");
  if (completed >= 5) earned.push("learning-progress");
  if (assessments >= 1) earned.push("first-assessment");
  if (total > 0 && completed >= total) earned.push("fundamentals-complete");
  return earned;
}
