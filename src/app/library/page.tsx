import { Search } from "lucide-react";
import {MotionCounter} from "@/components/motion-system";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/library";
import { getArticles } from "@/lib/content";
import { topics, levels } from "@/lib/topics";
import { searchArticles, type SearchFilters } from "@/lib/search";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const first = (value: string | string[] | undefined) => typeof value === "string" ? value : "";
export async function generateMetadata({searchParams}:Props):Promise<Metadata> {
  const p = await searchParams;
  return { title: "Bibliothèque", description: "Explorez les publications de YAKEDEV par domaine, niveau et mot-clé.", ...(Object.keys(p).length ? {robots:{index:false,follow:true}} : {}) };
}
export default async function LibraryPage({searchParams}: Props) {
  const p = await searchParams;
  const articles = getArticles();
  const tags = [...new Set(articles.flatMap(a => a.tags))].sort((a,b)=>a.localeCompare(b,"fr"));
  const topic = first(p.topic), level = first(p.level), tag = first(p.tag);
  const filters:SearchFilters = {query:first(p.q).trim().slice(0,160),topic:topics.some(t=>t.id===topic)?topic:"",level:levels.some(l=>l===level)?level:"",tag:tags.includes(tag)?tag:""};
  const matches = searchArticles(articles,filters);
  const active = Object.values(filters).some(Boolean);
  return <section className="page-section">
    <div className="eyebrow">INDEX / KNOWLEDGE BASE</div><h1 className="page-title">Bibliothèque<span>.</span></h1>
    <p className="page-intro">Explorez les concepts, les systèmes et les méthodes qui façonnent l’informatique.</p>
    <form action="/library" method="get" key={JSON.stringify(filters)} aria-label="Recherche dans la bibliothèque">
      <div className="filters">
        <label className="search-field">Rechercher<input name="q" type="search" placeholder="Un concept, un sujet, un mot-clé…" maxLength={160} defaultValue={filters.query}/></label>
        <label>Thématique<select name="topic" defaultValue={filters.topic}><option value="">Toutes</option>{topics.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
        <label>Niveau<select name="level" defaultValue={filters.level}><option value="">Tous</option>{levels.map(l=><option key={l}>{l}</option>)}</select></label>
        <label>Tag<select name="tag" defaultValue={filters.tag}><option value="">Tous</option>{tags.map(t=><option key={t}>{t}</option>)}</select></label>
      </div>
      <div className="search-actions"><button className="primary-button" type="submit">Rechercher <Search size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></button>{active && <Link className="text-link" href="/library">Effacer les filtres</Link>}<span className="eyebrow">RECHERCHE INTÉGRALE</span></div>
    </form>
    <p className="eyebrow result-count"><MotionCounter value={matches.length}/> publication{matches.length === 1 ? "" : "s"}</p>
    {matches.length ? <div className="articles-grid">{matches.map(({body,...article})=><ArticleCard key={article.slug} article={article}/>)}</div> : <div className="empty"><span className="eyebrow">INDEX / {articles.length ? "AUCUN RÉSULTAT" : "EN CONSTRUCTION"}</span><h2>{articles.length ? "Aucune publication ne correspond." : "La bibliothèque prend forme."}</h2><p>{articles.length ? "Modifiez vos filtres ou votre recherche." : "Les premières publications apparaîtront ici après leur validation éditoriale."}</p>{articles.length > 0 && <Link className="secondary-button" href="/library">Réinitialiser les filtres</Link>}</div>}
  </section>;
}
