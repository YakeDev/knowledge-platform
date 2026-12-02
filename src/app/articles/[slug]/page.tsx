import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import { getArticle, getArticles, getHeadings } from "@/lib/content";
import { isExternalWebLink } from "@/lib/external-links";
import { dateLabel, siteUrl } from "@/lib/site";
import { topics } from "@/lib/topics";
import { libraryHref } from "@/lib/search";
import { conceptById } from "@/lib/knowledge";
import { ResearchDetails } from "@/components/research-details";
import { ReadingMotion } from "@/components/motion-system";
import { CodeBlock } from "@/components/code-block";
type Props = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export function generateStaticParams() { return getArticles().map(a=>({slug:a.slug})); }
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? {title:a.title,description:a.description,alternates:{canonical:"/articles/"+a.slug},openGraph:{type:"article",title:a.title,description:a.description,publishedTime:a.date,tags:a.tags}} : {title:"Publication introuvable"};
}
export default async function ArticlePage({params}:Props) {
  const a=getArticle((await params).slug);
  if (!a) notFound();
  const topic=topics.find(t=>t.id===a.topic);
  const headings=getHeadings(a.body);
  const related=getArticles().filter(b=>b.slug!==a.slug && b.topic===a.topic).slice(0,3);
  return <section className="page-section"><ReadingMotion key={a.slug}/><Link className="text-link" href="/library"><ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Bibliothèque</Link><div className="article-layout"><article>
    <header className="article-header"><div className="eyebrow"><Link href={libraryHref({topic:a.topic})}>{topic?.name}</Link> / <Link href={libraryHref({level:a.level})}>{a.level}</Link></div><h1>{a.title}</h1><p className="page-intro">{a.description}</p><div className="eyebrow"><time dateTime={a.date}>{dateLabel(a.date)}</time> · {a.minutes} min de lecture</div></header>
    {headings.length>0 && <details className="mobile-toc"><summary>Sommaire</summary><div className="mobile-toc-content">{headings.map(h=><a key={h.id} href={"#"+h.id}>{h.text}</a>)}</div></details>}
    {a.research && <ResearchDetails research={a.research}/>}
    <div className="prose"><Markdown skipHtml remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeSlug,{prefix:"section-"}],rehypeHighlight]} components={{a:({node,href,children,...props})=>isExternalWebLink(href,siteUrl())?<a {...props} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" className="ui-icon external-link-icon"/><span className="sr-only"> (nouvel onglet)</span></a>:<a {...props} href={href}>{children}</a>,img:({alt,src})=>typeof src==="string"&&src.startsWith("/images/")&&!src.startsWith("//")?<img src={src} alt={alt??""} loading="lazy" decoding="async"/>:null,pre:({node,...props})=><CodeBlock {...props}/>}}>{a.body}</Markdown></div>
    <section className="editorial-provenance" aria-label="Sources et transparence éditoriale"><h2>Sources et transparence</h2>{a.sources.length>0&&<ol>{a.sources.map(url=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{url} <ArrowUpRight size={14} aria-hidden="true" className="ui-icon"/><span className="sr-only"> (nouvel onglet)</span></a></li>)}</ol>}{a.aiAssisted===true&&<p>Rédaction assistée par intelligence artificielle. Cette mention ne constitue pas une preuve de recherche originale.</p>}{a.aiAssisted===false&&<p>Déclaration éditoriale : sans assistance rédactionnelle IA.</p>}{a.license&&<p>Licence du contenu : {a.license==="CC-BY-NC-SA-4.0"?<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0<span className="sr-only"> (nouvel onglet)</span></a>:"Tous droits réservés"}.</p>}</section>
    <div className="tag-list">{a.tags.map(t=><Link key={t} href={libraryHref({tag:t})}>{t}</Link>)}</div>
    {!!a.concepts?.length && <section className="related"><h2>Concepts associés</h2>{a.concepts.map(id=><Link key={id} href={"/graph?concept="+id}>{conceptById(id)?.title} <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link>)}</section>}
    {related.length>0 && <section className="related"><h2>À lire également</h2>{related.map(b=><Link key={b.slug} href={"/articles/"+b.slug}>{b.title} <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link>)}</section>}
    </article>{headings.length>0 && <aside className="toc"><nav aria-label="Sommaire"><div className="eyebrow">DANS CET ARTICLE</div>{headings.map(h=><a key={h.id} className={h.depth===3?"toc-sub":""} href={"#"+h.id}>{h.text}</a>)}</nav></aside>}</div></section>;
}
