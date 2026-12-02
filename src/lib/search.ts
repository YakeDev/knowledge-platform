import type { ArticleMeta } from "./topics";
import { topics } from "./topics";
import { compareNewestFirst } from "./article-order";

export type SearchableArticle = ArticleMeta & { body: string };
export type SearchFilters = { query?: string; topic?: string; level?: string; tag?: string };
export const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
export function searchArticles<T extends SearchableArticle>(articles: T[], filters: SearchFilters): T[] {
  const terms = normalize((filters.query ?? "").slice(0, 160)).trim().split(/\s+/).filter(Boolean).slice(0, 20);
  return articles.flatMap(article => {
    if ((filters.topic && article.topic !== filters.topic) || (filters.level && article.level !== filters.level) || (filters.tag && !article.tags.includes(filters.tag))) return [];
    const title = normalize(article.title);
    const tags = normalize(article.tags.join(" "));
    const description = normalize(article.description + " " + (topics.find(t => t.id === article.topic)?.name ?? ""));
    const body = normalize(article.body);
    let score = 0;
    for (const term of terms) {
      const weight = (title.includes(term) ? 12 : 0) + (tags.includes(term) ? 8 : 0) + (description.includes(term) ? 4 : 0) + (body.includes(term) ? 1 : 0);
      if (!weight) return [];
      score += weight;
    }
    return [{article, score}];
  }).sort((a,b) => b.score - a.score || compareNewestFirst(a.article,b.article)).map(r => r.article);
}
export function libraryHref(filters: SearchFilters) {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.topic) params.set("topic", filters.topic);
  if (filters.level) params.set("level", filters.level);
  if (filters.tag) params.set("tag", filters.tag);
  return "/library" + (params.size ? "?" + params.toString() : "");
}
