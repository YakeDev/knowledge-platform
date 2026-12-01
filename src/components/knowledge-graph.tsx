"use client";
import { Minus, Plus, ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { topics } from "@/lib/topics";
import type { GraphNode,GraphEdge } from "@/lib/knowledge";
import { resources } from "@/lib/resources";
import { libraryHref } from "@/lib/search";

const colors:Record<string,string>={lime:"var(--accent)",blue:"var(--blue)",violet:"var(--violet)",amber:"var(--amber)",rose:"var(--rose)",green:"var(--green)"};
function color(node:GraphNode){return colors[topics.find(t=>t.id===node.topic)?.color??"lime"];}
export function KnowledgeGraph({nodes,edges,initialId}:{nodes:GraphNode[];edges:GraphEdge[];initialId:string}) {
  const [selected,setSelected]=useState(initialId);
  const [scope,setScope]=useState("");
  const [showRelations,setShowRelations]=useState(true);
  const [zoom,setZoom]=useState(1);
  const [hovered,setHovered]=useState<string|null>(null);
  const node=nodes.find(n=>n.id===selected)??nodes[0];
  const byId=new Map(nodes.map(n=>[n.id,n]));
  const visible=nodes.filter(n=>!scope||n.topic===scope);
  const shown=new Set(visible.map(n=>n.id));
  const positions=new Map<string,{x:number;y:number}>();
  const groups=topics.filter(t=>!scope||t.id===scope);
  groups.forEach((t,i)=>{
    const angle=(i/groups.length)*Math.PI*2-Math.PI/2;
    const center=groups.length===1?{x:450,y:300}:{x:450+225*Math.cos(angle),y:300+170*Math.sin(angle)};
    positions.set("topic:"+t.id,center);
    const children=visible.filter(n=>n.kind==="concept"&&n.topic===t.id);
    children.forEach((n,j)=>{
      const spread=children.length===1?0:(j-(children.length-1)/2)*.66;
      const a=angle+spread, radius=groups.length===1?165:105;
      positions.set(n.id,{x:center.x+radius*Math.cos(a),y:Math.max(45,Math.min(565,center.y+radius*Math.sin(a)))});
    });
  });
  const linkedResources=resources.filter(r=>node.kind==="topic"?r.topic===node.topic:r.concepts.includes(node.id.slice(8)));
  const connected=edges.filter(e=>e.from===node.id||e.to===node.id);
  const neighbours=new Set(connected.flatMap(e=>[e.from,e.to]));
  const highlighted=hovered??node.id;
  const hoverNeighbours=new Set(edges.filter(e=>e.from===highlighted||e.to===highlighted).flatMap(e=>[e.from,e.to]));
  function select(id:string){const next=byId.get(id);if(next&&scope&&next.topic!==scope)setScope("");setSelected(id);}
  return <div className="graph-shell">
    <div className="graph-controls"><label>Domaine<select value={scope} onChange={e=>{const value=e.target.value;setScope(value);if(value&&node.topic!==value)setSelected("topic:"+value);}}><option value="">Tous les domaines</option>{topics.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label><label className="graph-check"><input type="checkbox" checked={showRelations} onChange={e=>setShowRelations(e.target.checked)}/> Afficher les liens entre concepts</label></div>
    <div className="graph-layout"><div className="graph-board"><div className="eyebrow graph-board-label graph-toolbar"><span>FIG. 02 / KNOWLEDGE GRAPH</span><div className="graph-zoom"><button type="button" disabled={zoom<=1} onClick={()=>setZoom(z=>Math.max(1,z-.25))} aria-label="Réduire le zoom"><Minus size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></button><button type="button" onClick={()=>setZoom(1)} aria-label="Réinitialiser le zoom">{Math.round(zoom*100)}%</button><button type="button" disabled={zoom>=2.5} onClick={()=>setZoom(z=>Math.min(2.5,z+.25))} aria-label="Agrandir le zoom"><Plus size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></button></div></div><div className="graph-scroll" tabIndex={0} aria-label="Zone graphique défilable"><svg viewBox="0 0 900 600" className="graph-svg" style={{width:(zoom*100)+"%",minWidth:(620*zoom)+"px"}} role="group" aria-label="Carte des domaines et concepts. Une liste équivalente est disponible sous la carte.">
      <defs><pattern id="knowledge-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="var(--muted)" opacity=".15"/></pattern><marker id="knowledge-arrow" markerWidth="8" markerHeight="8" refX="15" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="var(--accent)"/></marker></defs>
      <rect width="900" height="600" fill="url(#knowledge-dots)"/>
      {edges.filter(e=>shown.has(e.from)&&shown.has(e.to)&&(showRelations||e.kind==="belongs")).map(e=>{const a=positions.get(e.from)!,b=positions.get(e.to)!;return <line key={e.from+e.to+e.kind} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={e.kind==="prerequisite"?"var(--accent)":"var(--muted)"} className="graph-edge" strokeOpacity={e.from===highlighted||e.to===highlighted? .95:.22} strokeWidth={e.kind==="belongs"?1.2:1.7} strokeDasharray={e.kind==="related"?"4 5":undefined} markerEnd={e.kind==="prerequisite"?"url(#knowledge-arrow)":undefined}/>;})}
      {visible.map(n=>{const p=positions.get(n.id)!;const active=n.id===node.id;const lines=n.title.length>23?n.title.split(" ").reduce<string[]>((a,w)=>{const i=a.length-1;if(i>=0&&(a[i]+" "+w).length<=23)a[i]+=" "+w;else a.push(w);return a;},[]):[n.title];return <g key={n.id} className="graph-node" style={{transform:`translate(${p.x}px, ${p.y}px)`}} onPointerEnter={()=>setHovered(n.id)} onPointerLeave={()=>setHovered(null)} onFocus={()=>setHovered(n.id)} onBlur={()=>setHovered(null)} role="button" tabIndex={0} aria-label={n.title+", "+n.articles.length+" publication(s)"} aria-pressed={active} onClick={()=>select(n.id)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(n.id);}}} opacity={active||neighbours.has(n.id)||hoverNeighbours.has(n.id)?1:.78}><circle r={n.kind==="topic"?12:7} fill={n.kind==="topic"?color(n):"var(--surface)"} stroke={color(n)} strokeWidth={active?3:1.8}/>{active&&<circle r={n.kind==="topic"?19:14} stroke={color(n)} strokeDasharray="3 3" fill="none"/>}<text y={n.kind==="topic"?-22:-13} textAnchor="middle" fill="var(--fg)" fontSize={n.kind==="topic"?13:11} fontWeight={n.kind==="topic"?650:500} stroke="var(--deep)" strokeWidth="3" paintOrder="stroke">{lines.map((line,i)=><tspan key={i} x="0" dy={i===0?-(lines.length-1)*13:13}>{line}</tspan>)}</text></g>;})}
    </svg></div><div className="graph-legend"><span><i className="legend-topic"/> Domaine</span><span><i className="legend-concept"/> Concept</span><span><i className="legend-line"/> Prérequis conseillé</span><span><i className="legend-dash"/> Association</span></div></div>
    <aside className="graph-detail" aria-live="polite"><div key={node.id} className="graph-detail-content"><div className="eyebrow">{node.kind==="topic"?"DOMAINE":"CONCEPT"} / {node.articles.length?"DOCUMENTÉ":"À EXPLORER"}</div><h2>{node.title}<span style={{color:color(node)}}>.</span></h2><p>{node.description}</p><h3>Connexions</h3>{connected.length?<ul>{connected.map(e=>{const other=byId.get(e.from===node.id?e.to:e.from)!;const label=e.kind==="prerequisite"?(e.to===node.id?"Prérequis conseillé":"À explorer ensuite"):e.kind==="belongs"?(node.kind==="topic"?"Concept du domaine":"Domaine"):"Concept associé";return <li key={e.from+e.to+e.kind}><button type="button" onClick={()=>select(other.id)}><small>{label}</small>{other.title} <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></button></li>;})}</ul>:<p>Aucune connexion renseignée.</p>}<h3>Publications</h3>{node.articles.length?<ul>{node.articles.map(a=><li key={a.slug}><Link href={"/articles/"+a.slug}>{a.title} <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link></li>)}</ul>:<p>Pas encore de publication associée. Ce nœud est un repère de navigation.</p>}<h3>Ressources</h3>{linkedResources.length?<ul>{linkedResources.map(r=><li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></a></li>)}</ul>:<p>Pas encore de ressource associée.</p>}<Link className="text-link" href={"/resources?"+(node.kind==="topic"?"topic="+node.topic:"concept="+node.id.slice(8))}>Catalogue des ressources <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link><br/><Link className="text-link" href={libraryHref({topic:node.topic})}>Explorer le domaine <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></Link></div></aside></div>
    <details className="graph-directory"><summary>Liste accessible des domaines et concepts</summary><div>{visible.map(n=><button type="button" key={n.id} aria-pressed={n.id===node.id} onClick={()=>select(n.id)}>{n.title}</button>)}</div></details>
  </div>;
}
