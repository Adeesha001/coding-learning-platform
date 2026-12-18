import { courses } from "./course-data";

export type AssessmentAttemptSummary = {
  attemptId: string;
  courseSlug: string;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
};

export type SavedAssessmentQuestion = {
  question: { en: string; si: string };
  options: { en: string; si: string }[];
  correctIndex: number;
  selectedIndex: number;
  explanation: { en: string; si: string };
};

export type SavedAssessmentResult = Omit<AssessmentAttemptSummary, "attemptId"> & {
  attemptId?: string;
  questions: SavedAssessmentQuestion[];
};

function isLocalizedText(value: unknown): value is { en: string; si: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.en === "string" && item.en.trim().length > 0 &&
    typeof item.si === "string" && item.si.trim().length > 0;
}

function hasValidResultDetails(value: unknown, summary: AssessmentAttemptSummary): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  if (item.courseSlug !== summary.courseSlug || !Array.isArray(item.questions) ||
      item.questions.length !== summary.total) return false;

  let calculatedScore = 0;
  for (const rawQuestion of item.questions) {
    if (!rawQuestion || typeof rawQuestion !== "object" || Array.isArray(rawQuestion)) return false;
    const question = rawQuestion as Record<string, unknown>;
    if (!isLocalizedText(question.question) || !isLocalizedText(question.explanation) ||
        !Array.isArray(question.options) || question.options.length < 2 ||
        !question.options.every(isLocalizedText) ||
        !Number.isInteger(question.correctIndex) || !Number.isInteger(question.selectedIndex)) return false;
    const correctIndex = question.correctIndex as number;
    const selectedIndex = question.selectedIndex as number;
    if (correctIndex < 0 || correctIndex >= question.options.length ||
        selectedIndex < 0 || selectedIndex >= question.options.length) return false;
    if (correctIndex === selectedIndex) calculatedScore += 1;
  }
  return calculatedScore === summary.score;
}

function isValidSummary(value: unknown): value is AssessmentAttemptSummary {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.attemptId === "string" && item.attemptId.trim().length > 0 &&
    typeof item.courseSlug === "string" && courses.some((course) => course.slug === item.courseSlug) &&
    typeof item.score === "number" && Number.isInteger(item.score) &&
    typeof item.total === "number" && Number.isInteger(item.total) && item.total > 0 &&
    item.score >= 0 && item.score <= item.total &&
    typeof item.percent === "number" && item.percent === Math.round(item.score / item.total * 100) &&
    typeof item.completedAt === "string" && !Number.isNaN(Date.parse(item.completedAt));
}

export function findAssessmentAttempt(
  attempts: SavedAssessmentResult[],
  requestedAttemptId: string | null
): SavedAssessmentResult | undefined {
  if (requestedAttemptId) {
    return attempts.find((attempt) => attempt.attemptId === requestedAttemptId);
  }
  return [...attempts].sort((a, b) =>
    Date.parse(b.completedAt) - Date.parse(a.completedAt)
  )[0];
}

export function isValidAssessmentResult(value: unknown, courseSlug: string): value is SavedAssessmentResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  if (item.attemptId !== undefined && (typeof item.attemptId !== "string" || !item.attemptId.trim())) return false;
  if (item.courseSlug !== courseSlug) return false;
  const summaryCandidate: unknown = {
    ...item,
    attemptId: typeof item.attemptId === "string" ? item.attemptId : "legacy-" + courseSlug,
  };
  return isValidSummary(summaryCandidate) &&
    hasValidResultDetails(item, summaryCandidate);
}

function parseArray(raw: string | null): unknown[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readLegacyAttempts(legacyRaw: string | null): AssessmentAttemptSummary[] {
  if (!legacyRaw) return [];
  try {
    const legacy: unknown = JSON.parse(legacyRaw);
    if (!legacy || typeof legacy !== "object" || Array.isArray(legacy)) return [];
    return Object.entries(legacy as Record<string, unknown>).flatMap(([slug, value]) => {
      if (!value || typeof value !== "object" || Array.isArray(value)) return [];
      const item = value as Record<string, unknown>;
      const summary = {
        attemptId: "legacy-" + slug,
        courseSlug: slug,
        score: item.score,
        total: item.total,
        percent: item.percent,
        completedAt: item.completedAt,
      };
      return isValidSummary(summary) && hasValidResultDetails(value, summary) ? [summary] : [];
    });
  } catch {
    return [];
  }
}

export function readAssessmentAttempts(raw: string | null, legacyRaw: string | null): AssessmentAttemptSummary[] {
  const currentAttempts = parseArray(raw).filter((value): value is AssessmentAttemptSummary =>
    isValidSummary(value) && hasValidResultDetails(value, value)
  );
  const seenIds = new Set<string>();
  const uniqueCurrent = currentAttempts.filter((item) => {
    if (seenIds.has(item.attemptId)) return false;
    seenIds.add(item.attemptId);
    return true;
  });
  const currentCourses = new Set(uniqueCurrent.map((item) => item.courseSlug));
  const legacyAttempts = readLegacyAttempts(legacyRaw).filter((item) => !currentCourses.has(item.courseSlug));
  return [...uniqueCurrent, ...legacyAttempts].sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
}
