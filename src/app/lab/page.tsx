import { Filter } from "lucide-react";
import {MotionCounter} from "@/components/motion-system";
import type {Metadata} from "next";
import Link from "next/link";
import {getMetadata} from "@/lib/content";
import {researchKinds,researchStates,researchKindLabels,researchStateLabels} from "@/lib/research";
import {ArticleCard} from "@/components/library";
export const metadata:Metadata={title:"Research Lab",description:"Expérimentations, analyses techniques, projets et notes de recherche documentés."};
type Props={searchParams:Promise<{kind?:string|string[];state?:string|string[]}>};
export default async function LabPage({searchParams}:Props){
 const p=await searchParams;
 const kind=typeof p.kind==="string"&&researchKinds.some(k=>k===p.kind)?p.kind:"";
 const state=typeof p.state==="string"&&researchStates.some(s=>s===p.state)?p.state:"";
 const records=getMetadata().filter(a=>a.research);
 const filtered=records.filter(a=>(!kind||a.research?.kind===kind)&&(!state||a.research?.state===state));
 return <section className="page-section"><div className="eyebrow">LAB / METHOD & EVIDENCE</div><h1 className="page-title">Research Lab<span>.</span></h1><p className="page-intro">Comprendre par l’expérimentation. Un espace pour documenter les questions, les protocoles, les observations et les limites de la recherche technique.</p>
 <div className="lab-stats"><div><strong><MotionCounter value={records.length}/></strong><span>TRAVAUX PUBLIÉS</span></div><div><strong><MotionCounter value={records.filter(a=>a.research?.state==="observed").length}/></strong><span>OBSERVATIONS DOCUMENTÉES</span></div><div><strong><MotionCounter value={records.filter(a=>a.research?.state==="reproduced").length}/></strong><span>RÉSULTATS REPRODUITS</span></div></div>
 <div className="lab-principles"><span className="eyebrow">RESEARCH PRINCIPLES</span><h2>La méthode avant le résultat.</h2><p>Un protocole proposé n’est pas une expérience réalisée. Les observations doivent être attribuées et étayées. Les recherches en sécurité restent limitées aux environnements autorisés.</p></div>
 <form action="/lab" method="get" key={kind+":"+state} className="lab-filter"><label>Type de travail<select name="kind" defaultValue={kind}><option value="">Tous</option>{researchKinds.map(k=><option key={k} value={k}>{researchKindLabels[k]}</option>)}</select></label><label>État scientifique<select name="state" defaultValue={state}><option value="">Tous</option>{researchStates.map(s=><option key={s} value={s}>{researchStateLabels[s]}</option>)}</select></label><button className="primary-button" type="submit">Filtrer <Filter size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></button>{(kind||state)&&<Link href="/lab" className="text-link">Réinitialiser</Link>}</form>
 <div className="eyebrow result-count"><MotionCounter value={filtered.length}/> TRAVAUX</div>{filtered.length?<div className="articles-grid">{filtered.map(a=><ArticleCard key={a.slug} article={a}/>)}</div>:<div className="empty"><span className="eyebrow">LAB / {records.length?"NO MATCH":"AWAITING EVIDENCE"}</span><h2>{records.length?"Aucun travail ne correspond.":"Le laboratoire est prêt."}</h2><p>{records.length?"Modifiez les filtres.":"Les travaux apparaîtront après leur documentation et leur validation éditoriale. Aucun résultat fictif ne sera ajouté."}</p></div>}
 </section>;
}
