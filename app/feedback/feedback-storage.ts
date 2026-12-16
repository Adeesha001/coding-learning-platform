export type FeedbackCategory = "suggestion" | "issue" | "content" | "other";

export type FeedbackEntry = {
  id: string;
  category: FeedbackCategory;
  message: string;
  createdAt: string;
};

const VALID_CATEGORIES = new Set<FeedbackCategory>(["suggestion", "issue", "content", "other"]);
export const MAX_FEEDBACK_ENTRIES = 100;
export const MAX_FEEDBACK_LENGTH = 1200;

function isFeedbackEntry(value: unknown): value is FeedbackEntry {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" && item.id.trim().length > 0 &&
    typeof item.category === "string" && VALID_CATEGORIES.has(item.category as FeedbackCategory) &&
    typeof item.message === "string" && item.message.trim().length > 0 &&
    item.message.trim().length <= MAX_FEEDBACK_LENGTH &&
    typeof item.createdAt === "string" && !Number.isNaN(Date.parse(item.createdAt));
}

export function readFeedbackEntries(raw: string | null): FeedbackEntry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seenIds = new Set<string>();
    return parsed.filter(isFeedbackEntry).filter((entry) => {
      if (seenIds.has(entry.id)) return false;
      seenIds.add(entry.id);
      return true;
    }).slice(0, MAX_FEEDBACK_ENTRIES);
  } catch {
    return [];
  }
}
