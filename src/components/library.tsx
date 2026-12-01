import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { topics, type ArticleMeta } from "@/lib/topics";
import { dateLabel } from "@/lib/site";
import { researchKindLabels,researchStateLabels } from "@/lib/research";
export function ArticleCard({ article }: { article: ArticleMeta }) {
  return <Link className="article-card" href={"/articles/" + article.slug}>
    <div className="eyebrow">{topics.find(t => t.id === article.topic)?.name} · {article.level}</div>
    {article.research && <div className="lab-card-label">{researchKindLabels[article.research.kind]} · {researchStateLabels[article.research.state]}</div>}
    <h3>{article.title}</h3><p>{article.description}</p>
    <div className="article-meta">{dateLabel(article.date)} · {article.minutes} min <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></div>
  </Link>;
}
