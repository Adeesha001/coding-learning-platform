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
    typeof item.completedAt === "string" && Number.isFinite(Date.parse(item.completedAt)) &&
    new Date(item.completedAt).toISOString() === item.completedAt;
}

export type AssessmentSavePayload = {
  attemptsRaw: string;
  historyRaw: string;
  bestScoresRaw: string;
  bestScore: number;
};

export function persistAssessmentSavePayload(
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem">,
  payload: AssessmentSavePayload
): void {
  const keys = [
    ["clp-assessment-attempts-v1", payload.attemptsRaw],
    ["clp-assessment-history-v1", payload.historyRaw],
    ["clp-course-assessments-v1", payload.bestScoresRaw],
  ] as const;
  const previous = keys.map(([key]) => storage.getItem(key));

  try {
    keys.forEach(([key, value]) => storage.setItem(key, value));
  } catch (error) {
    keys.forEach(([key], index) => {
      try {
        const oldValue = previous[index];
        if (oldValue === null) storage.removeItem(key);
        else storage.setItem(key, oldValue);
      } catch {
        // Preserve the original write error; rollback is best-effort.
      }
    });
    throw error;
  }
}

export function buildAssessmentSavePayload(
  attempt: SavedAssessmentResult & { attemptId: string },
  attemptsRaw: string | null,
  historyRaw: string | null,
  bestScoresRaw: string | null
): AssessmentSavePayload {
  if (!isValidAssessmentResult(attempt, attempt.courseSlug) ||
      typeof attempt.attemptId !== "string" || !attempt.attemptId.trim()) {
    throw new Error("Cannot save an invalid assessment attempt.");
  }

  const parsedAttempts: unknown = attemptsRaw ? JSON.parse(attemptsRaw) : [];
  if (!Array.isArray(parsedAttempts)) {
    throw new Error("Saved assessment attempts have an invalid format.");
  }
  if (parsedAttempts.some((item) =>
    item && typeof item === "object" && !Array.isArray(item) &&
    (item as Record<string, unknown>).attemptId === attempt.attemptId
  )) {
    throw new Error("This assessment attempt ID already exists.");
  }

  const parsedHistory: unknown = historyRaw ? JSON.parse(historyRaw) : {};
  if (!parsedHistory || typeof parsedHistory !== "object" || Array.isArray(parsedHistory)) {
    throw new Error("Saved assessment history has an invalid format.");
  }

  const parsedBestScores: unknown = bestScoresRaw ? JSON.parse(bestScoresRaw) : {};
  if (!parsedBestScores || typeof parsedBestScores !== "object" || Array.isArray(parsedBestScores)) {
    throw new Error("Saved assessment scores have an invalid format.");
  }

  const history = { ...(parsedHistory as Record<string, unknown>), [attempt.courseSlug]: attempt };
  const bestScores = { ...(parsedBestScores as Record<string, unknown>) };
  const existingBest = bestScores[attempt.courseSlug];
  const validExistingBest = typeof existingBest === "number" &&
    Number.isInteger(existingBest) && existingBest >= 0 && existingBest <= attempt.total
      ? existingBest
      : 0;
  const bestScore = Math.max(validExistingBest, attempt.score);
  bestScores[attempt.courseSlug] = bestScore;

  return {
    attemptsRaw: JSON.stringify([...parsedAttempts, attempt]),
    historyRaw: JSON.stringify(history),
    bestScoresRaw: JSON.stringify(bestScores),
    bestScore,
  };
}

export function getAssessmentResultHref(courseSlug: string, attemptId: string): string {
  return "/academy/" + encodeURIComponent(courseSlug) + "/quiz/result?attempt=" + encodeURIComponent(attemptId);
}

export function readAssessmentResultDetails(raw: string | null, legacyRaw: string | null): SavedAssessmentResult[] {
  const current = parseArray(raw).filter((value): value is SavedAssessmentResult => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const item = value as Record<string, unknown>;
    return typeof item.courseSlug === "string" && isValidAssessmentResult(value, item.courseSlug);
  });
  const seenIds = new Set<string>();
  const uniqueCurrent = current.filter((item) => {
    const id = item.attemptId;
    if (!id || seenIds.has(id)) return false;
    seenIds.add(id);
    return true;
  });
  const currentCourses = new Set(uniqueCurrent.map((item) => item.courseSlug));
  const legacy: SavedAssessmentResult[] = [];
  if (legacyRaw) {
    try {
      const parsed: unknown = JSON.parse(legacyRaw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [slug, value] of Object.entries(parsed as Record<string, unknown>)) {
          const legacyAttemptId = "legacy-" + slug;
          if (currentCourses.has(slug) || seenIds.has(legacyAttemptId) || !isValidAssessmentResult(value, slug)) continue;
          seenIds.add(legacyAttemptId);
          legacy.push({ ...value, attemptId: legacyAttemptId } as SavedAssessmentResult);
        }
      }
    } catch {
      // Ignore malformed legacy history, matching the shared summary reader.
    }
  }
  return [...uniqueCurrent, ...legacy].sort((a, b) =>
    Date.parse(b.completedAt) - Date.parse(a.completedAt)
  );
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
  const legacyAttempts = readLegacyAttempts(legacyRaw).filter((item) => {
    if (currentCourses.has(item.courseSlug) || seenIds.has(item.attemptId)) return false;
    seenIds.add(item.attemptId);
    return true;
  });
  return [...uniqueCurrent, ...legacyAttempts].sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt));
}
