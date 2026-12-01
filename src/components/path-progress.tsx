"use client";
import {useEffect,useState} from "react";
export function PathProgress({pathId,steps}:{pathId:string;steps:{id:string;title:string}[]}){
 const key="yakedev-path-v1:"+pathId;
 const [done,setDone]=useState<string[]>([]);
 const [ready,setReady]=useState(false);
 const [notice,setNotice]=useState("");
 useEffect(()=>{
  try{const raw:unknown=JSON.parse(localStorage.getItem(key)??"[]");setDone(Array.isArray(raw)?raw.filter((id):id is string=>typeof id==="string"&&steps.some(s=>s.id===id)):[]);}catch{setDone([]);}
  setReady(true);
 },[key,steps]);
 function toggle(id:string){
  const next=done.includes(id)?done.filter(d=>d!==id):[...done,id];
  setDone(next);try{localStorage.setItem(key,JSON.stringify(next));setNotice("");}catch{setNotice("Progression non enregistrée sur cet appareil.");}
 }
 return <div className="path-progress"><div className="path-progress-head"><span className="eyebrow">MA PROGRESSION / LOCALE</span><strong>{done.length}/{steps.length}</strong></div><progress className="sr-only" value={done.length} max={steps.length} aria-label="Étapes marquées comme explorées"/><div className="path-meter" aria-hidden="true"><span style={{width:(steps.length?done.length/steps.length*100:0)+"%"}}/></div><p>Marque les notions que tu as explorées, ici ou ailleurs. Ce suivi ne constitue pas une validation de maîtrise.</p><div className="path-checks">{steps.map(s=><label key={s.id} data-complete={done.includes(s.id)}><input type="checkbox" disabled={!ready} checked={done.includes(s.id)} onChange={()=>toggle(s.id)}/>{s.title}</label>)}</div><p role="status">{notice||"Stockage dans ce navigateur uniquement, sans compte."}</p></div>;
}
