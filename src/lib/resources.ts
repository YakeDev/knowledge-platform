import {conceptById} from "./knowledge";
import {topics,levels,type Topic,type Level} from "./topics";
import {normalize} from "./search";
export const resourceKinds=["course","book","documentation","standard","practice","tool","paper"] as const;
export type ResourceKind=typeof resourceKinds[number];
export type Resource={id:string;title:string;publisher:string;description:string;url:string;kind:ResourceKind;topic:Topic;level:Level;concepts:string[];language:"en"|"fr";checkedOn:string};
export const resourceLabels:Record<ResourceKind,string>={course:"Cours",book:"Ouvrage",documentation:"Documentation",standard:"Standard / RFC",practice:"Pratique",tool:"Outil",paper:"Publication scientifique"};
export const resources:Resource[]=[
 {id:"mit-algorithms",title:"Introduction to Algorithms — 6.006",publisher:"MIT OpenCourseWare",description:"Cours universitaire avec notes, exercices et examens sur les algorithmes et structures de données.",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",kind:"course",topic:"computer-science",level:"Intermédiaire",concepts:["algorithms","data-structures"],language:"en",checkedOn:"2026-12-01"},
 {id:"csharp-tour",title:"A tour of C#",publisher:"Microsoft Learn",description:"Présentation officielle du langage, de ses types et de la programmation orientée objet.",url:"https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview",kind:"documentation",topic:"software-engineering",level:"Fondamental",concepts:["programming","object-oriented"],language:"en",checkedOn:"2026-12-01"},
 {id:"ostep",title:"Operating Systems: Three Easy Pieces",publisher:"Remzi et Andrea Arpaci-Dusseau",description:"Ouvrage accessible en ligne consacré à la virtualisation, la concurrence et la persistance.",url:"https://pages.cs.wisc.edu/~remzi/OSTEP/",kind:"book",topic:"systems-networks",level:"Intermédiaire",concepts:["operating-systems"],language:"en",checkedOn:"2026-12-01"},
 {id:"tcp-rfc",title:"RFC 9293 — Transmission Control Protocol",publisher:"RFC Editor / IETF",description:"Spécification de référence de TCP, publiée en août 2022.",url:"https://www.rfc-editor.org/rfc/rfc9293.html",kind:"standard",topic:"systems-networks",level:"Avancé",concepts:["networks"],language:"en",checkedOn:"2026-12-01"},
 {id:"web-security-academy",title:"Web Security Academy",publisher:"PortSwigger",description:"Cours et laboratoires dédiés à l'apprentissage de la sécurité web dans un cadre autorisé.",url:"https://portswigger.net/web-security/",kind:"practice",topic:"cybersecurity",level:"Fondamental",concepts:["web-security"],language:"en",checkedOn:"2026-12-01"},
 {id:"cylab-academy",title:"CyLab Security Academy (anciennement picoCTF)",publisher:"Carnegie Mellon University",description:"Plateforme d'apprentissage de la cybersécurité et de défis, issue de picoCTF.",url:"https://picoctf.org/",kind:"practice",topic:"cybersecurity",level:"Fondamental",concepts:["ctf"],language:"en",checkedOn:"2026-12-01"},
 {id:"ghidra",title:"Ghidra",publisher:"National Security Agency",description:"Framework open source d'analyse de programmes compilés et de reverse engineering.",url:"https://ghidra-sre.org/",kind:"tool",topic:"security-research",level:"Intermédiaire",concepts:["reverse-engineering"],language:"en",checkedOn:"2026-12-01"},
 {id:"cryptopals",title:"The Cryptopals Crypto Challenges",publisher:"Cryptopals",description:"Exercices progressifs sur les constructions cryptographiques et leurs limites, destinés à un cadre pédagogique.",url:"https://cryptopals.com/",kind:"practice",topic:"ai-cryptography",level:"Intermédiaire",concepts:["cryptography"],language:"en",checkedOn:"2026-12-01"}
];
export function validateResources(items:Resource[]){
 const ids=new Set<string>(),urls=new Set<string>();
 for(const r of items){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id)||ids.has(r.id))throw new Error("Invalid or duplicate resource ID: "+r.id);
  ids.add(r.id);
  const url=new URL(r.url);
  if(url.protocol!=="https:"||url.username||url.password||urls.has(url.href))throw new Error("Invalid or duplicate resource URL: "+r.id);
  urls.add(url.href);
  if(!r.title.trim()||!r.publisher.trim()||!r.description.trim()||!resourceKinds.includes(r.kind)||!topics.some(t=>t.id===r.topic)||!levels.includes(r.level)||!["en","fr"].includes(r.language))throw new Error("Invalid resource metadata: "+r.id);
  if(!r.concepts.length||new Set(r.concepts).size!==r.concepts.length||r.concepts.some(id=>!conceptById(id)))throw new Error("Invalid resource concepts: "+r.id);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(r.checkedOn)||!Number.isFinite(Date.parse(r.checkedOn))||new Date(r.checkedOn).toISOString().slice(0,10)!==r.checkedOn)throw new Error("Invalid review date: "+r.id);
 }
}
export function resourcesForConcept(id:string){return resources.filter(r=>r.concepts.includes(id));}
export type ResourceFilters={q?:string;topic?:string;kind?:string;level?:string;concept?:string;language?:string};
export function filterResources(items:Resource[],f:ResourceFilters){
 const terms=normalize((f.q??"").slice(0,160)).trim().split(/\s+/).filter(Boolean).slice(0,20);
 return items.filter(r=>(!f.topic||r.topic===f.topic)&&(!f.kind||r.kind===f.kind)&&(!f.level||r.level===f.level)&&(!f.language||r.language===f.language)&&(!f.concept||r.concepts.includes(f.concept))&&terms.every(t=>normalize([r.title,r.publisher,r.description,...r.concepts.map(id=>conceptById(id)?.title??"")].join(" ")).includes(t)));
}
