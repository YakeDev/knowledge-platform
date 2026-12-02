"use client";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";

const revealSelector=".section-heading, .topics-grid > *, .explore-grid > *, .articles-grid > *, .path-steps > li, .lab-stats > *, .lab-principles, .research-details, .graph-board";
export function MotionSystem(){
 const path=usePathname();
 useEffect(()=>{
  const header=document.querySelector<HTMLElement>(".site-header");if(!header)return;
  const update=()=>{header.dataset.scrolled=String(window.scrollY>8);};
  update();window.addEventListener("scroll",update,{passive:true});
  return()=>{window.removeEventListener("scroll",update);delete header.dataset.scrolled;};
 },[]);
 useEffect(()=>{
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const main=document.getElementById("main");
  if(!main)return;
  const seen=new WeakSet<Element>();
  const observer=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(entries=>{
   for(const entry of entries){if(!entry.isIntersecting)continue;
    observer?.unobserve(entry.target);
    if(!media.matches)entry.target.classList.add("motion-reveal");
   }
  },{rootMargin:"0px 0px -24px 0px",threshold:0.08}):null;
  const scan=()=>{
   for(const el of main.querySelectorAll<HTMLElement>(revealSelector)){
    if(seen.has(el))continue;seen.add(el);
    const siblings=el.parentElement?Array.from(el.parentElement.children):[];
    el.style.setProperty("--motion-index",String(Math.min(4,Math.max(0,siblings.indexOf(el)))));
    if(observer&&!media.matches)observer.observe(el);
   }
  };
  scan();
  const changes=new MutationObserver(scan);changes.observe(main,{childList:true,subtree:true});
  const heading=main.querySelector(".page-title");
  if(heading&&!media.matches)heading.classList.add("motion-page-heading");
  let current:HTMLElement|null=null;
  const move=(event:PointerEvent)=>{
   if(event.pointerType!=="mouse"||media.matches)return;
   const card=event.target instanceof Element?event.target.closest<HTMLElement>(".topic-card,.article-card,.resource-card"):null;
   if(current&&current!==card)current.removeAttribute("data-spotlight");
   current=card;
   if(!card)return;
   const rect=card.getBoundingClientRect();
   card.style.setProperty("--spot-x",event.clientX-rect.left+"px");
   card.style.setProperty("--spot-y",event.clientY-rect.top+"px");
   card.dataset.spotlight="true";
  };
  const clear=()=>{current?.removeAttribute("data-spotlight");current=null;};
  const reduce=()=>{if(media.matches){clear();observer?.disconnect();}};
  main.addEventListener("pointermove",move,{passive:true});
  main.addEventListener("pointerleave",clear);media.addEventListener("change",reduce);
  return()=>{observer?.disconnect();changes.disconnect();clear();main.removeEventListener("pointermove",move);main.removeEventListener("pointerleave",clear);media.removeEventListener("change",reduce);};
 },[path]);
 return null;
}

export function MotionCounter({value,pad=0}:{value:number;pad?:number}){
 const ref=useRef<HTMLSpanElement>(null);
 const [display,setDisplay]=useState(value);
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  setDisplay(value);
  const start=()=>{
   if(media.matches||value===0)return;
   const began=performance.now();
   const tick=(now:number)=>{
    if(media.matches){setDisplay(value);return;}
    const t=Math.min(1,(now-began)/550);
    setDisplay(Math.round(value*(1-Math.pow(1-t,3))));
    if(t<1)frame=requestAnimationFrame(tick);
   };
   frame=requestAnimationFrame(tick);
  };
  const observer=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer?.disconnect();start();}},{threshold:0.5}):null;
  observer?.observe(el);
  const reduce=()=>{if(media.matches){cancelAnimationFrame(frame);setDisplay(value);}};
  media.addEventListener("change",reduce);
  return()=>{observer?.disconnect();cancelAnimationFrame(frame);media.removeEventListener("change",reduce);};
 },[value]);
 return <><span ref={ref} aria-hidden="true">{String(display).padStart(pad,"0")}</span><span className="sr-only">{String(value).padStart(pad,"0")}</span></>;
}

export function ReadingMotion(){
 const bar=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const article=document.querySelector<HTMLElement>(".article-layout article");
  if(!article)return;
  const links=Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc a[href^='#'],.mobile-toc a[href^='#']"));
  const headings=Array.from(article.querySelectorAll<HTMLElement>(".prose h2[id],.prose h3[id],.prose h4[id]"));
  let frame=0,previous="";
  function update(){
   frame=0;
   const rect=article!.getBoundingClientRect();
   const headerBottom=document.querySelector(".site-header")?.getBoundingClientRect().bottom??0;
   const top=Math.max(0,headerBottom)+16;
   const range=Math.max(1,rect.height-innerHeight+top);
   const progress=Math.max(0,Math.min(1,(top-rect.top)/range));
   bar.current?.style.setProperty("--reading-progress",String(progress));
   let active="";
   for(const heading of headings){if(heading.getBoundingClientRect().top<=top+48)active=heading.id;else break;}
   if(active!==previous){previous=active;for(const link of links){
    let id=link.hash.slice(1);try{id=decodeURIComponent(id);}catch{}
    if(id===active&&active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");
   }}
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  const resize=typeof ResizeObserver!=="undefined"?new ResizeObserver(schedule):null;
  resize?.observe(article);
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);schedule();
  return()=>{cancelAnimationFrame(frame);resize?.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
 },[]);
 return <div ref={bar} className="reading-motion" aria-hidden="true"><span/></div>;
}
