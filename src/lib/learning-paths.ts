import { conceptById, type Concept } from "./knowledge";
import type { ArticleMeta } from "./topics";
export type LearningPath = {id:string;title:string;description:string;steps:string[]};
export const learningPaths:LearningPath[]=[
 {id:"foundations",title:"Computer Science Foundations",description:"Des premiers programmes aux algorithmes et aux structures de données.",steps:["programming","algorithms","data-structures","binary-search","object-oriented"]},
 {id:"systems-security",title:"Systems & Security Foundations",description:"Des mécanismes des systèmes et réseaux à la sécurité des applications.",steps:["operating-systems","networks","programming","web-security","ctf"]},
 {id:"security-research",title:"Security Research Foundations",description:"Une orientation progressive vers la compréhension des programmes compilés.",steps:["programming","operating-systems","reverse-engineering","binary-exploitation"]},
];
export function validatePaths(paths:LearningPath[],lookup:(id:string)=>Concept|undefined=conceptById){
 const ids=new Set<string>();
 for(const path of paths){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path.id)||ids.has(path.id)||!path.steps.length)throw new Error("Invalid path: "+path.id);
  ids.add(path.id);
  const seen=new Set<string>();
  for(const id of path.steps){
   const c=lookup(id);
   if(!c||seen.has(id))throw new Error("Invalid path step: "+id);
   for(const p of c.prerequisites)if(!seen.has(p))throw new Error("Prerequisite must precede "+id+": "+p);
   seen.add(id);
  }
 }
}
export function getLearningPaths(articles:ArticleMeta[]){
 validatePaths(learningPaths);
 return learningPaths.map(path=>({...path,steps:path.steps.map(id=>({concept:conceptById(id)!,articles:articles.filter(a=>a.concepts?.includes(id))}))}));
}
