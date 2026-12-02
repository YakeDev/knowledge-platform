import type { ArticleMeta } from "./topics";

type Publication = Pick<ArticleMeta, "date" | "slug" | "publishedAt">;

/** Keep the editorial day first, then the actual publication time for same-day entries. */
export function compareNewestFirst(a: Publication, b: Publication): number {
  return b.date.localeCompare(a.date)
    || Date.parse(b.publishedAt ?? b.date) - Date.parse(a.publishedAt ?? a.date)
    || a.slug.localeCompare(b.slug);
}
