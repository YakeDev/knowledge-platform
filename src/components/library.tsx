import Link from "next/link";
import { topics, type ArticleMeta } from "@/lib/topics";
import { dateLabel } from "@/lib/site";
export function ArticleCard({ article }: { article: ArticleMeta }) {
  return <Link className="article-card" href={"/articles/" + article.slug}>
    <div className="eyebrow">{topics.find(t => t.id === article.topic)?.name} · {article.level}</div>
    <h3>{article.title}</h3><p>{article.description}</p>
    <div className="article-meta">{dateLabel(article.date)} · {article.minutes} min <span aria-hidden="true">↗</span></div>
  </Link>;
}
