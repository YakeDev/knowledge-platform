import type { Metadata } from "next";
import { KnowledgeGraph } from "@/components/knowledge-graph";
import { buildGraph } from "@/lib/knowledge";
import { getMetadata } from "@/lib/content";
export const metadata:Metadata={title:"Knowledge Graph",description:"Explorez les liens entre domaines, concepts et publications de YAKEDEV."};
export default async function GraphPage({searchParams}:{searchParams:Promise<{concept?:string|string[]}>}) {
  const {concept}=await searchParams;
  const graph=buildGraph(getMetadata());
  const initialId=typeof concept==="string"&&graph.nodes.some(n=>n.id==="concept:"+concept)?"concept:"+concept:graph.nodes[0].id;
  return <section className="page-section"><div className="eyebrow">MAP / CONNECTED KNOWLEDGE</div><h1 className="page-title">Knowledge Graph<span>.</span></h1><p className="page-intro">Les connaissances ne sont pas isolées. Explorez les domaines, les prérequis conseillés et les concepts associés. Les publications apparaissent au fil du travail éditorial.</p><div className="graph-stats eyebrow"><span>{graph.nodes.filter(n=>n.kind==="topic").length} DOMAINES</span><span>{graph.nodes.filter(n=>n.kind==="concept").length} CONCEPTS</span><span>{graph.edges.length} CONNEXIONS</span></div><KnowledgeGraph key={initialId} {...graph} initialId={initialId}/><p className="graph-note">Les relations représentent des repères pédagogiques éditoriaux, pas une liste exhaustive de prérequis. Un concept non documenté ne correspond pas à un article publié.</p></section>;
}
