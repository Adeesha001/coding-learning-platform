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
