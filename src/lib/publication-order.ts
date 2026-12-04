import type { ArticleMeta } from "./topics";

/** Strict UTC ISO timestamp, canonicalized for chronological comparison. */
export function publicationTimestamp(value: unknown): string | undefined {
  const raw = value instanceof Date && Number.isFinite(value.getTime()) ? value.toISOString() : value;
  if (typeof raw !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(raw)) return undefined;
  const normalized = raw.length === 20 ? raw.slice(0,-1)+".000Z" : raw;
  const millis = Date.parse(normalized);
  return Number.isFinite(millis) && new Date(millis).toISOString() === normalized ? normalized : undefined;
}
export function compareNewest(a: Pick<ArticleMeta,"date"|"publishedAt"|"slug">, b: Pick<ArticleMeta,"date"|"publishedAt"|"slug">): number {
  const instant = (article: typeof a) => Date.parse(article.publishedAt ?? article.date);
  return instant(b)-instant(a) || a.slug.localeCompare(b.slug);
}
