/**
 * Filters out raw URLs accidentally stored in editorial text fields (e.g. affiliate links in editor_view)
 * so neither JSON-LD Review schema nor visible editorial blocks display tracking URLs.
 */
export function sanitizeEditorialText(text?: string | null): string | null {
  if (typeof text !== "string") return null;
  const trimmed = text.trim();
  if (!trimmed) return null;
  if (/^https?:\/\/\S+$/i.test(trimmed)) return null;
  return trimmed;
}
