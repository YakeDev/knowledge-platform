import Link from "next/link";
import { topics } from "@/lib/topics";
import { getMetadata } from "@/lib/content";
import { ArticleCard } from "@/components/library";
export default function Home() {
  const articles = getMetadata();
  return <>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow hero-label"><span className="status-dot"/> OPEN KNOWLEDGE / 001</div>
      <h1>Comprendre.<br/>Construire.<br/><span>Explorer.</span></h1>
      <p>Une bibliothèque de connaissances pour aller au-delà de l’usage des technologies et comprendre ce qui les rend possibles.</p>
      <div className="hero-actions"><Link className="primary-button" href="/library">Explorer la bibliothèque <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/about">La démarche <span aria-hidden="true">→</span></Link></div></div>
      <div className="hero-diagram" aria-hidden="true"><div className="diagram-label">FIG. 01 — KNOWLEDGE SYSTEM</div><svg viewBox="0 0 360 300" fill="none"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" opacity=".23"/></pattern></defs><rect width="360" height="300" fill="url(#dots)"/><g stroke="currentColor" opacity=".4"><path d="M180 25V275M40 150H320M94 64L266 236M94 236L266 64" strokeDasharray="4 6"/><circle cx="180" cy="150" r="113"/><circle cx="180" cy="150" r="82"/><circle cx="180" cy="150" r="48"/><path d="M180 37L293 150 180 263 67 150Z"/></g><g stroke="var(--accent)" strokeWidth="1.5"><path d="M67 150L180 68 293 150 180 232Z"/><path d="M180 68V232M67 150H293"/><circle cx="180" cy="150" r="24" fill="var(--surface)"/></g><g fill="var(--accent)"><circle cx="67" cy="150" r="4"/><circle cx="180" cy="68" r="4"/><circle cx="293" cy="150" r="4"/><circle cx="180" cy="232" r="4"/><circle cx="180" cy="150" r="7"/></g></svg><div className="diagram-foot"><span>INPUT / CURIOSITY</span><span>OUTPUT / KNOWLEDGE</span></div></div>
    </section>
    <section className="index-strip" aria-label="État de la bibliothèque"><span><strong>{String(topics.length).padStart(2,"0")}</strong> THÉMATIQUES</span><span><strong>{String(articles.length).padStart(2,"0")}</strong> PUBLICATIONS</span><span><i className="status-dot"/> PROJET ÉVOLUTIF</span></section>
    <section id="explorer" className="section"><div className="section-heading"><div><div className="eyebrow">01 / KNOWLEDGE MAP</div><h2>Domaines d’exploration.</h2></div><Link className="text-link" href="/graph">Explorer le Knowledge Graph ↗</Link></div><div className="topics-grid">{topics.map(t=><Link key={t.id} className={"topic-card "+t.color} href={"/library?topic="+t.id}><div className="topic-top"><span className="topic-number">/{t.symbol}</span><span aria-hidden="true">↗</span></div><h3>{t.name}</h3><p>{t.description}</p><span className="topic-count">{articles.filter(a=>a.topic===t.id).length} publication(s)</span></Link>)}</div></section>
    <section className="section"><div className="section-heading"><div><div className="eyebrow">02 / RECENT ENTRIES</div><h2>Dernières publications.</h2></div><Link className="text-link" href="/library">Tout parcourir →</Link></div>{articles.length ? <div className="articles-grid">{articles.slice(0,3).map(a=><ArticleCard key={a.slug} article={a}/>)}</div> : <div className="empty"><span className="eyebrow">JOURNAL / 000</span><h3>Chaque connaissance commence par une question.</h3><p>Les articles seront ajoutés au fil des apprentissages, lectures et expérimentations.</p></div>}</section>
  </>;
}
