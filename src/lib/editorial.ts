import matter from "gray-matter";
import {readFrontmatter} from "./frontmatter";
import {parseArticle} from "./content";

export const editorialStatuses=["draft","published","archived"] as const;
export type EditorialStatus=typeof editorialStatuses[number];
export function inspectEditorial(slug:string,source:string){
 const {data,content}=readFrontmatter(source);
 if(!editorialStatuses.includes(data.status)) throw new Error(slug+": invalid editorial status");
 // Reuse production metadata validation without exposing drafts to the site.
 const article=parseArticle(slug,matter.stringify(content,{...data,status:"published"}));
 if(!article)throw new Error(slug+": invalid article");
 if(!Array.isArray(data.sources)||!data.sources.length)throw new Error(slug+": sources required");
 const sources: string[]=data.sources.map((value:unknown)=>{
   if(typeof value!=="string")throw new Error(slug+": invalid source");
   let url:URL;
   try{url=new URL(value);}catch{throw new Error(slug+": invalid source URL");}
   if(url.protocol!=="https:"||url.username||url.password)throw new Error(slug+": source must use HTTPS without credentials");
   return url.href;
 });
 if(new Set(sources).size!==sources.length)throw new Error(slug+": duplicate sources");
 if(data.status==="published"&&!article.publishedAt)throw new Error(slug+": publication requires publishedAt (UTC ISO timestamp)");
 if(data.status==="published"&& !["CC-BY-NC-SA-4.0","All-Rights-Reserved"].includes(data.license))throw new Error(slug+": publication requires explicit content license");
 if(typeof data.aiAssisted!=="boolean")throw new Error(slug+": aiAssisted must be true or false");
 return {slug,title:article.title,status:data.status as EditorialStatus,topic:article.topic,concepts:article.concepts??[],sources,aiAssisted:data.aiAssisted as boolean};
}
