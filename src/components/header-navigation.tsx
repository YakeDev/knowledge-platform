"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Menu,X} from "lucide-react";

const links=[
 {href:"/library",label:"Bibliothèque"},
 {href:"/graph",label:"Knowledge Graph"},
 {href:"/paths",label:"Parcours"},
 {href:"/lab",label:"Research Lab"},
 {href:"/resources",label:"Ressources"},
 {href:"/about",label:"À propos"},
] as const;

export function HeaderNavigation(){
 const [open,setOpen]=useState(false);
 const pathname=usePathname();
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{setOpen(false);},[pathname]);
 useEffect(()=>{
  const desktop=window.matchMedia("(min-width: 1024px)");
  const onResize=()=>{if(desktop.matches)setOpen(false);};
  desktop.addEventListener("change",onResize);
  return()=>desktop.removeEventListener("change",onResize);
 },[]);
 useEffect(()=>{
  if(!open)return;
  const onKey=(event:KeyboardEvent)=>{
   if(event.key==="Escape"){event.preventDefault();setOpen(false);trigger.current?.focus();}
  };
  document.addEventListener("keydown",onKey);
  return()=>document.removeEventListener("keydown",onKey);
 },[open]);
 return <>
  <button ref={trigger} type="button" className="mobile-nav-toggle" aria-label={open?"Fermer le menu":"Ouvrir le menu"} aria-expanded={open} aria-controls="primary-navigation" onClick={()=>setOpen(value=>!value)}>
   {open?<X size={22} strokeWidth={1.8} aria-hidden="true"/>:<Menu size={22} strokeWidth={1.8} aria-hidden="true"/>}
  </button>
  <nav id="primary-navigation" className="primary-navigation" data-open={open} aria-label="Navigation principale">
   {links.map(({href,label})=><Link key={href} href={href} aria-current={pathname===href||pathname?.startsWith(href+"/")?"page":undefined} onClick={()=>setOpen(false)}>{label}</Link>)}
  </nav>
 </>;
}
