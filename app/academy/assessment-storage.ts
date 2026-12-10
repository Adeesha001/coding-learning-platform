import { courses } from "./course-data";

export type AssessmentAttemptSummary = {
  attemptId: string;
  courseSlug: string;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
};

function isValidSummary(value: unknown): value is AssessmentAttemptSummary {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.attemptId === "string" && item.attemptId.length > 0 &&
    typeof item.courseSlug === "string" && courses.some((course) => course.slug === item.courseSlug) &&
    typeof item.score === "number" && Number.isInteger(item.score) &&
    typeof item.total === "number" && Number.isInteger(item.total) && item.total > 0 &&
    item.score >= 0 && item.score <= item.total &&
    typeof item.percent === "number" && item.percent === Math.round(item.score / item.total * 100) &&
    typeof item.completedAt === "string" && !Number.isNaN(Date.parse(item.completedAt));
}

export function readAssessmentAttempts(raw: string | null, legacyRaw: string | null): AssessmentAttemptSummary[] {
  if (raw) {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const currentAttempts = parsed.filter(isValidSummary);
      const currentCourses = new Set(currentAttempts.map((item) => item.courseSlug));
      const legacyAttempts = readLegacyAttempts(legacyRaw).filter((item) => !currentCourses.has(item.courseSlug));
      return [...currentAttempts, ...legacyAttempts].sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
    }
  }
  return readLegacyAttempts(legacyRaw);
}

function readLegacyAttempts(legacyRaw: string | null): AssessmentAttemptSummary[] {
    if (!legacyRaw) return [];
    const legacy: unknown = JSON.parse(legacyRaw);
    if (!legacy || typeof legacy !== "object" || Array.isArray(legacy)) return [];
    return Object.entries(legacy as Record<string, unknown>).flatMap(([slug, value]) => {
      if (!value || typeof value !== "object" || Array.isArray(value)) return [];
      const item = value as Record<string, unknown>;
      const summary = { attemptId: "legacy-" + slug, courseSlug: slug, score: item.score, total: item.total, percent: item.percent, completedAt: item.completedAt };
      return isValidSummary(summary) ? [summary] : [];
    }).sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
}
