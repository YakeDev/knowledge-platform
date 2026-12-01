import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {getMetadata} from "@/lib/content";
import {getLearningPaths,learningPaths} from "@/lib/learning-paths";
import {resourcesForConcept} from "@/lib/resources";
import {PathProgress} from "@/components/path-progress";
type Props={params:Promise<{id:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return learningPaths.map(p=>({id:p.id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const id=(await params).id;const path=learningPaths.find(p=>p.id===id);return path?{title:path.title,description:path.description}:{title:"Parcours introuvable"};}
export default async function PathPage({params}:Props){
 const id=(await params).id;
 const path=getLearningPaths(getMetadata()).find(p=>p.id===id);
 if(!path)notFound();
 return <section className="page-section"><Link className="text-link" href="/paths"><ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Learning Paths</Link><div className="eyebrow path-kicker">GUIDED EXPLORATION / {path.steps.length} CONCEPTS</div><h1 className="page-title">{path.title}<span>.</span></h1><p className="page-intro">{path.description}</p><div className="path-layout"><ol className="path-steps">{path.steps.map(({concept,articles},i)=><li key={concept.id}><div className="path-step-number">{String(i+1).padStart(2,"0")}</div><div className="path-step-content"><span className="eyebrow">{articles.length?"DOCUMENTÉ":"À EXPLORER"}</span><h2>{concept.title}</h2><p>{concept.description}</p>{articles.length?<ul>{articles.map(a=><li key={a.slug}><Link href={"/articles/"+a.slug}>{a.title} <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link></li>)}</ul>:<p className="path-pending">Aucun article associé pour le moment.</p>}{resourcesForConcept(concept.id).length>0&&<div className="path-resources"><span className="eyebrow">RESSOURCES EXTERNES</span><ul>{resourcesForConcept(concept.id).map(r=><li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></a></li>)}</ul></div>}<Link className="text-link" href={"/graph?concept="+concept.id}>Voir dans le graphe <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link></div></li>)}</ol><PathProgress pathId={path.id} steps={path.steps.map(s=>({id:s.concept.id,title:s.concept.title}))}/></div></section>;
}
