export function readKnownNotificationIds(raw: string | null, knownIds: string[]): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const known = new Set(knownIds);
    return [...new Set(parsed.filter((id): id is string => typeof id === "string" && known.has(id)))];
  } catch {
    return [];
  }
}

export function mergeReadNotificationIds(existingIds: string[], visibleIds: string[]): string[] {
  return [...new Set([...existingIds, ...visibleIds])];
}
