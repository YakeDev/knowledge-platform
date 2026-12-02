"use client";
import { Plus, FileText, Pencil, Eye, Send, ExternalLink, CircleAlert, LoaderCircle } from "lucide-react";
import {useState,useEffect} from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {topics,levels} from "@/lib/topics";
import {concepts} from "@/lib/knowledge";
import {ArticleActions,UnsavedDialog,type ArticleAction} from "@/components/studio-actions";
import type {StudioFields} from "@/lib/studio-document";
const blank=():StudioFields=>({title:"",description:"",date:new Date().toISOString().slice(0,10),topic:"computer-science",level:"Fondamental",tags:"",concepts:"",status:"draft",aiAssisted:true,sources:"",license:"",body:""});
export function StudioEditor(){
 const [items,setItems]=useState<{slug:string;sha:string}[]>([]),[slug,setSlug]=useState(""),[sha,setSha]=useState<string|null>(null),[fields,setFields]=useState<StudioFields>(blank),[message,setMessage]=useState(""),[pr,setPr]=useState(""),[busy,setBusy]=useState(false),[preview,setPreview]=useState(false),[ready,setReady]=useState(false);
 const [baseline,setBaseline]=useState(()=>JSON.stringify({slug:"",fields:blank()}));
 const [pending,setPending]=useState<{id:string;action:ArticleAction}|null>(null);
 const dirty=JSON.stringify({slug,fields})!==baseline;
 useEffect(()=>{fetch("/api/studio/articles",{cache:"no-store"}).then(async r=>{const d=await r.json();if(!r.ok)throw new Error(d.error);setItems(d.articles);setReady(true);}).catch(e=>setMessage(e.message));},[]);
 function change<K extends keyof StudioFields>(k:K,v:StudioFields[K]){setFields(f=>({...f,[k]:v}));setPr("");}
 async function load(id:string,action:ArticleAction="edit"){
  setBusy(true);setMessage("");setPr("");
  try{
   if(!id){const next=blank();setSlug("");setSha(null);setFields(next);setBaseline(JSON.stringify({slug:"",fields:next}));setPreview(false);return;}
   const r=await fetch("/api/studio/articles?slug="+encodeURIComponent(id),{cache:"no-store"});const d=await r.json();if(!r.ok)throw new Error(d.error);
   setSlug(d.slug);setSha(d.sha);setBaseline(JSON.stringify({slug:d.slug,fields:d.fields}));setFields(action==="archive"?{...d.fields,status:"archived"}:d.fields);setPreview(action==="preview");
   if(action==="archive")setMessage("Archivage préparé. Soumets la modification pour créer une pull request ; rien n’est encore archivé.");
  }catch(e){setMessage(e instanceof Error?e.message:"Lecture impossible.");}finally{setBusy(false);}
 }
 function requestOpen(id:string,action:ArticleAction="edit"){
  if(id===slug&&sha!==null){setPreview(action==="preview");if(action==="archive"){change("status","archived");setMessage("Archivage préparé. Soumets la modification pour créer une pull request.");}return;}
  if(dirty)setPending({id,action});else void load(id,action);
 }
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");setPr("");try{const r=await fetch("/api/studio/articles",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug,sha,fields})});const d=await r.json();if(!r.ok)throw new Error(d.error+(d.branch?" Branche : "+d.branch:""));setPr(d.url);setBaseline(JSON.stringify({slug,fields}));setMessage("Modification proposée sur GitHub. Elle n'est pas publiée avant fusion.");}catch(e){setMessage(e instanceof Error?e.message:"Enregistrement impossible.");}finally{setBusy(false);}}
 return <div className="studio-workspace" aria-busy={busy}><p className="studio-warning">Les fichiers soumis à GitHub sont publics, même en brouillon. Ne saisis aucun secret ni donnée personnelle. Le Studio ne fusionne jamais une pull request.</p>
 <section className="studio-article-browser" aria-label="Articles"><div className="studio-browser-heading"><div><div className="eyebrow">CONTENT / ARTICLES</div><h2>Articles</h2></div><button className="primary-button" type="button" disabled={busy||!ready} onClick={()=>requestOpen("")}><Plus size={18} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Nouvel article</button></div>
 {items.length?<ul className="studio-article-list">{items.map(i=><li key={i.slug} className={sha&&slug===i.slug?"is-current":undefined}><button type="button" className="studio-article-open" disabled={busy||!ready} onClick={()=>requestOpen(i.slug)}><span><FileText size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> {i.slug}</span>{sha&&slug===i.slug&&<small>En cours d’édition</small>}</button><ArticleActions slug={i.slug} disabled={busy||!ready} onAction={action=>requestOpen(i.slug,action)}/></li>)}</ul>:<p className="studio-empty-list">{ready?"Aucun article enregistré.":"Chargement des articles…"}</p>}
 </section>
 {dirty&&<span className="studio-dirty" role="status"><CircleAlert size={14} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Modifications non soumises</span>}
 {pending&&<UnsavedDialog onCancel={()=>setPending(null)} onDiscard={()=>{const next=pending;setPending(null);void load(next.id,next.action);}}/>}
 <form onSubmit={submit}><fieldset disabled={busy||!ready}><div className="studio-grid"><label>Identifiant URL<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={100} readOnly={sha!==null} value={slug} onChange={e=>setSlug(e.target.value)}/></label><label>Titre<input required maxLength={240} value={fields.title} onChange={e=>change("title",e.target.value)}/></label><label className="studio-wide">Résumé<textarea required maxLength={1000} value={fields.description} onChange={e=>change("description",e.target.value)}/></label><label>Date<input required type="date" value={fields.date} onChange={e=>change("date",e.target.value)}/></label><label>Domaine<select value={fields.topic} onChange={e=>change("topic",e.target.value)}>{topics.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label><label>Niveau<select value={fields.level} onChange={e=>change("level",e.target.value)}>{levels.map(l=><option key={l}>{l}</option>)}</select></label><label>Statut<select value={fields.status} onChange={e=>change("status",e.target.value)}><option value="draft">Brouillon</option><option value="published">Publication proposée</option><option value="archived">Archivage proposé</option></select></label><label>Tags (un par ligne)<textarea value={fields.tags} onChange={e=>change("tags",e.target.value)}/></label><label>Concepts (sélection multiple)<select multiple size={5} value={fields.concepts.split("\n").filter(Boolean)} onChange={e=>change("concepts",Array.from(e.target.selectedOptions,o=>o.value).join("\n"))}>{concepts.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></label><label className="studio-wide">Sources HTTPS (une par ligne)<textarea required value={fields.sources} onChange={e=>change("sources",e.target.value)}/></label><label>Licence<select value={fields.license} onChange={e=>change("license",e.target.value)}><option value="">Non définie</option><option value="CC-BY-NC-SA-4.0">CC BY-NC-SA 4.0</option><option value="All-Rights-Reserved">Tous droits réservés</option></select></label><label className="studio-check"><input type="checkbox" checked={fields.aiAssisted} onChange={e=>change("aiAssisted",e.target.checked)}/> Assistance rédactionnelle IA</label></div>
 <div className="studio-toolbar"><h2>Contenu</h2><button type="button" className="secondary-button" aria-pressed={preview} onClick={()=>setPreview(v=>!v)}>{preview?<Pencil size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/>:<Eye size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/>} {preview?"Modifier":"Prévisualiser"}</button></div>
 {preview?<div className="studio-preview prose"><h1>{fields.title||"Sans titre"}</h1><Markdown skipHtml remarkPlugins={[remarkGfm]} components={{img:()=>null}}>{fields.body}</Markdown></div>:<label>Article Markdown<textarea className="studio-body" required maxLength={100000} value={fields.body} onChange={e=>change("body",e.target.value)}/></label>}
 <button type="submit" className="primary-button" disabled={busy||!ready||!!pr}>{busy?<LoaderCircle size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon studio-spinner"/>:<Send size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/>} {busy?"Traitement…":"Soumettre à GitHub"}</button></fieldset></form>
 <p role="status" className="studio-motion-status" data-has-message={!!message}>{message}</p>{pr&&<a href={pr} target="_blank" rel="noopener noreferrer" className="text-link">Ouvrir la pull request <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></a>}</div>;
}
