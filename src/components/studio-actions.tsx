"use client";
import { Ellipsis, Pencil, Eye, Archive, TriangleAlert } from "lucide-react";
import {useEffect,useRef,useState,type KeyboardEvent} from "react";

export type ArticleAction="edit"|"preview"|"archive";
export function ArticleActions({slug,disabled,onAction}:{slug:string;disabled:boolean;onAction:(action:ArticleAction)=>void}){
 const [open,setOpen]=useState(false);
 const root=useRef<HTMLDivElement>(null), trigger=useRef<HTMLButtonElement>(null),menu=useRef<HTMLDivElement>(null);
 const focusLast=useRef(false);
 useEffect(()=>{
  if(!open)return;
  const buttons=menu.current?.querySelectorAll<HTMLButtonElement>("button");
  buttons?.[focusLast.current?buttons.length-1:0]?.focus();
  function outside(e:PointerEvent){if(!root.current?.contains(e.target as Node))setOpen(false);}
  document.addEventListener("pointerdown",outside);
  return()=>document.removeEventListener("pointerdown",outside);
 },[open]);
 function show(last=false){focusLast.current=last;setOpen(true);}
 function close(restore=true){setOpen(false);if(restore)trigger.current?.focus();}
 function keyboard(e:KeyboardEvent<HTMLDivElement>){
  const buttons=Array.from(menu.current?.querySelectorAll<HTMLButtonElement>("button")??[]);
  const index=buttons.indexOf(document.activeElement as HTMLButtonElement);
  if(e.key==="Escape"){e.preventDefault();close();return;}
  if(e.key==="Tab"){setOpen(false);return;}
  let next:number;
  if(e.key==="ArrowDown")next=(index+1)%buttons.length;
  else if(e.key==="ArrowUp")next=(index-1+buttons.length)%buttons.length;
  else if(e.key==="Home")next=0;
  else if(e.key==="End")next=buttons.length-1;
  else return;
  e.preventDefault();buttons[next]?.focus();
 }
 const actions:[ArticleAction,string][]=[["edit","Modifier"],["preview","Prévisualiser"],["archive","Préparer l’archivage"]];
 return <div className="studio-action-root" ref={root}><button type="button" ref={trigger} className="studio-more" disabled={disabled} aria-label={"Actions pour "+slug} aria-haspopup="menu" aria-expanded={open} onClick={()=>open?close():show()} onKeyDown={e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();show(e.key==="ArrowUp");}}}><Ellipsis size={20} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/></button>{open&&<div ref={menu} role="menu" aria-label={"Actions pour "+slug} className="studio-context-menu" onKeyDown={keyboard}>{actions.map(([action,label])=><button role="menuitem" tabIndex={-1} type="button" key={action} className={action==="archive"?"studio-archive-action":undefined} onClick={()=>{close();onAction(action);}}>{action==="edit"?<Pencil size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/>:action==="preview"?<Eye size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/>:<Archive size={16} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/>} {label}</button>)}</div>}</div>;
}

export function UnsavedDialog({onCancel,onDiscard}:{onCancel:()=>void;onDiscard:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const dialog=ref.current;if(dialog&&!dialog.open)dialog.showModal();return()=>{if(dialog?.open)dialog.close();};},[]);
 return <dialog ref={ref} className="studio-dialog" aria-labelledby="studio-dialog-title" aria-describedby="studio-dialog-description" onCancel={e=>{e.preventDefault();onCancel();}} onClick={e=>{if(e.target===e.currentTarget)onCancel();}}>
 <div className="studio-dialog-inner"><div className="eyebrow">EDITORIAL / MODIFICATIONS LOCALES</div><h2 id="studio-dialog-title"><TriangleAlert size={22} strokeWidth={1.8} aria-hidden="true" className="ui-icon"/> Modifications non enregistrées</h2><p id="studio-dialog-description">Changer d’article maintenant abandonnera les modifications qui n’ont pas été soumises. Tu peux revenir à l’éditeur pour les conserver.</p><div className="studio-dialog-actions"><button type="button" className="secondary-button" autoFocus onClick={onCancel}>Continuer l’édition</button><button type="button" className="studio-discard" onClick={onDiscard}>Abandonner les modifications</button></div></div>
 </dialog>;
}
