import { ArrowUpRight, ArrowRight } from "lucide-react";
import type {Metadata} from "next";
import Link from "next/link";
import {getMetadata} from "@/lib/content";
import {getLearningPaths} from "@/lib/learning-paths";
export const metadata:Metadata={title:"Learning Paths",description:"Des parcours de découverte qui relient les concepts du Knowledge Graph."};
export default function PathsPage(){
 const paths=getLearningPaths(getMetadata());
 return <section className="page-section"><div className="eyebrow">ROUTES / LEARNING PATHS</div><h1 className="page-title">Learning Paths<span>.</span></h1><p className="page-intro">Des itinéraires pour explorer les connaissances dans un ordre cohérent. Ils se complètent au fil des publications.</p><div className="articles-grid">{paths.map((p,i)=><Link key={p.id} className="article-card" href={"/paths/"+p.id}><div className="eyebrow">ROUTE / {String(i+1).padStart(2,"0")}</div><h3>{p.title}</h3><p>{p.description}</p><div className="article-meta">{p.steps.length} concepts · {p.steps.filter(s=>s.articles.length).length} documentés <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></div></Link>)}</div><p className="graph-note">Il s'agit de parcours d'orientation éditoriaux, non de cursus exhaustifs ni de certifications.</p><Link className="text-link" href="/graph">Explorer librement le Knowledge Graph <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link></section>;
}
