"use client";
import Link from "next/link";
import { useState } from "react";
import { topics, levels, type ArticleMeta } from "@/lib/topics";
import { dateLabel } from "@/lib/site";
const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();
export function ArticleCard({ article }: { article: ArticleMeta }) {
  return <Link className="article-card" href={"/articles/" + article.slug}>
    <div className="eyebrow">{topics.find(t => t.id === article.topic)?.name} · {article.level}</div>
    <h3>{article.title}</h3><p>{article.description}</p>
    <div className="article-meta">{dateLabel(article.date)} · {article.minutes} min <span aria-hidden="true">↗</span></div>
  </Link>;
}
export function Library({ articles, initialTopic = "" }: { articles: ArticleMeta[]; initialTopic?: string }) {
  const [query,setQuery] = useState("");
  const [topic,setTopic] = useState(initialTopic);
  const [level,setLevel] = useState("");
  const [tag,setTag] = useState("");
  const tags = [...new Set(articles.flatMap(a => a.tags))].sort();
  const matches = articles.filter(a => (!topic || a.topic === topic) && (!level || a.level === level) && (!tag || a.tags.includes(tag)) && normalize(query).trim().split(/\s+/).every(q => normalize([a.title,a.description,...a.tags,topics.find(t=>t.id===a.topic)?.name || ""].join(" ")).includes(q)));
  return <>
    <div className="filters">
      <label className="search-field">Rechercher<input type="search" placeholder="Un concept, un sujet, un mot-clé…" value={query} onChange={e=>setQuery(e.target.value)} /></label>
      <label>Thématique<select value={topic} onChange={e=>setTopic(e.target.value)}><option value="">Toutes</option>{topics.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
      <label>Niveau<select value={level} onChange={e=>setLevel(e.target.value)}><option value="">Tous</option>{levels.map(l=><option key={l}>{l}</option>)}</select></label>
      <label>Tag<select value={tag} onChange={e=>setTag(e.target.value)}><option value="">Tous</option>{tags.map(t=><option key={t}>{t}</option>)}</select></label>
    </div>
    <p className="eyebrow result-count" aria-live="polite">{matches.length} publication{matches.length === 1 ? "" : "s"}</p>
    {matches.length ? <div className="articles-grid">{matches.map(a=><ArticleCard key={a.slug} article={a}/>)}</div> : <div className="empty"><span className="eyebrow">INDEX / {articles.length ? "AUCUN RÉSULTAT" : "EN CONSTRUCTION"}</span><h2>{articles.length ? "Aucune publication ne correspond." : "La bibliothèque prend forme."}</h2><p>{articles.length ? "Modifiez vos filtres ou votre recherche." : "Les premières publications apparaîtront ici après leur validation éditoriale."}</p>{articles.length > 0 && <button className="secondary-button" onClick={()=>{setQuery("");setTopic("");setLevel("");setTag("");}}>Réinitialiser les filtres</button>}</div>}
  </>;
}
