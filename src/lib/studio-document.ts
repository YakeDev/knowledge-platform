import matter from "gray-matter";
import {readFrontmatter} from "./frontmatter";
import {inspectEditorial} from "./editorial";
export const validSlug=(slug:string)=>slug.length<=100&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
export type StudioFields={title:string;description:string;date:string;topic:string;level:string;tags:string;concepts:string;status:string;aiAssisted:boolean;sources:string;license:string;body:string};
const list=(s:string)=>s.split("\n").map(x=>x.trim()).filter(Boolean);
export function toFields(source:string):StudioFields{
 const {data,content}=readFrontmatter(source);
 const joined=(v:unknown)=>Array.isArray(v)?v.join("\n"):"";
 return {title:String(data.title??""),description:String(data.description??""),date:data.date instanceof Date?data.date.toISOString().slice(0,10):String(data.date??""),topic:String(data.topic??""),level:String(data.level??""),tags:joined(data.tags),concepts:joined(data.concepts),status:String(data.status??"draft"),aiAssisted:data.aiAssisted===true,sources:joined(data.sources),license:String(data.license??""),body:content.trim()};
}
export function createSource(slug:string,fields:unknown,previous?:string){
 if(!validSlug(slug)||!fields||typeof fields!=="object")throw new Error("Identifiant ou formulaire invalide.");
 const f=fields as Record<string,unknown>;
 const str=(key:string,max=2000)=>{const v=f[key];if(typeof v!=="string"||v.length>max)throw new Error("Champ invalide : "+key);return v;};
 if(typeof f.aiAssisted!=="boolean")throw new Error("Déclaration IA requise.");
 const body=str("body",100000).trim();
 // Preserve structured metadata not exposed in the article editor, notably research.
 const data=previous?{...readFrontmatter(previous).data}:{};
 Object.assign(data,{title:str("title",240).trim(),description:str("description",1000).trim(),date:str("date",10),topic:str("topic",100),level:str("level",100),tags:list(str("tags",3000)),concepts:list(str("concepts",3000)),status:str("status",20),aiAssisted:f.aiAssisted,sources:list(str("sources",12000))});
 // Record the first publication proposal on the server; preserve it during edits and archival.
 if(data.status==="published" && data.publishedAt===undefined) data.publishedAt=new Date().toISOString();
 const license=str("license",100);
 if(license)data.license=license;else delete data.license;
 if(license&&!["CC-BY-NC-SA-4.0","All-Rights-Reserved"].includes(license))throw new Error("Licence invalide.");
 const source=matter.stringify(body+"\n",data);
 inspectEditorial(slug,source);
 return source;
}
