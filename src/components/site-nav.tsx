"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";

const links=[["/library","Bibliothèque"],["/graph","Knowledge Graph"],["/paths","Parcours"],["/lab","Research Lab"],["/resources","Ressources"],["/about","À propos"]];
export function SiteNav(){
 const path=usePathname();
 const [mobile,setMobile]=useState(false),[ready,setReady]=useState(false),[open,setOpen]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null),nav=useRef<HTMLElement>(null);
 useEffect(()=>{
  const query=matchMedia("(max-width: 960px)");
  const sync=()=>{setMobile(query.matches);setOpen(false);};
  sync();setReady(true);query.addEventListener("change",sync);
  return()=>query.removeEventListener("change",sync);
 },[]);
 useEffect(()=>{setOpen(false);},[path]);
 useEffect(()=>{
  if(!open)return;
  const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);trigger.current?.focus();}};
  document.addEventListener("keydown",close);return()=>document.removeEventListener("keydown",close);
 },[open]);
 const collapsed=ready&&mobile&&!open;
 return <>
  <noscript><style>{`@media(max-width:960px){.site-header{position:relative}.header-inner .nav-toggle{display:none}.header-inner .nav-frame[data-open=false]{grid-template-rows:1fr;visibility:visible;margin-top:0}}`}</style></noscript>
  <button ref={trigger} type="button" className="nav-toggle" data-ready={ready} aria-label={open?"Fermer le menu":"Ouvrir le menu"} aria-expanded={open} aria-controls="site-nav" onClick={()=>setOpen(v=>!v)}><span/><span/><span/></button>
  <div className="nav-frame" data-ready={ready} data-open={open}>
   <nav id="site-nav" ref={nav} aria-label="Navigation principale" inert={collapsed} aria-hidden={collapsed||undefined}>
   {links.map(([href,label],i)=><Link key={href} href={href} style={{"--nav-index":i} as React.CSSProperties} aria-current={path===href||path.startsWith(href+"/")||(href==="/library"&&path.startsWith("/articles/"))?"page":undefined} onClick={()=>{if(mobile)setOpen(false);}}>{label}</Link>)}
   </nav>
  </div>
 </>;
}
