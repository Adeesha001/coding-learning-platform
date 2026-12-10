export const PRACTICE_DRAFT_MAX_LENGTH = 50000;

export function parsePracticeDrafts(
  raw: string | null,
  allowedChallengeIds: readonly string[],
  maxLength = PRACTICE_DRAFT_MAX_LENGTH
): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const allowed = new Set(allowedChallengeIds);
    const drafts: Record<string, string> = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (allowed.has(id) && typeof value === "string" && value.length <= maxLength) {
        drafts[id] = value;
      }
    }
    return drafts;
  } catch {
    return {};
  }
}

export function serializePracticeDrafts(
  drafts: Record<string, string>,
  allowedChallengeIds: readonly string[],
  maxLength = PRACTICE_DRAFT_MAX_LENGTH
): string {
  const allowed = new Set(allowedChallengeIds);
  const validDrafts: Record<string, string> = {};
  for (const [id, value] of Object.entries(drafts)) {
    if (allowed.has(id) && typeof value === "string" && value.length <= maxLength) {
      validDrafts[id] = value;
    }
  }
  return JSON.stringify(validDrafts);
}

export function parsePracticeProgress(
  raw: string | null,
  allowedChallengeIds: readonly string[]
): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const allowed = new Set(allowedChallengeIds);
    const seen = new Set<string>();
    return parsed.filter((id): id is string => {
      if (typeof id !== "string" || !allowed.has(id) || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  } catch {
    return [];
  }
}

export function serializePracticeProgress(
  completedIds: readonly string[],
  allowedChallengeIds: readonly string[]
): string {
  const allowed = new Set(allowedChallengeIds);
  return JSON.stringify([...new Set(completedIds.filter((id) => allowed.has(id)))]);
}
