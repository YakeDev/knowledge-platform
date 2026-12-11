import {readBoundedJson,PayloadTooLarge} from "@/lib/request-body";
import {randomBytes,createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import path from "node:path";
import {studioSession,sameOrigin} from "@/lib/studio-auth";
import {github,GithubError,filePath,decodeFile,type GitFile} from "@/lib/studio-github";
import {validSlug,toFields,createSource} from "@/lib/studio-document";
import {inspectEditorial} from "@/lib/editorial";
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
export async function GET(request:Request){
 const s=await studioSession();if(!s)return reply({error:"Session requise."},401);
 try{
  const slug=new URL(request.url).searchParams.get("slug");
  if(slug!==null){
   if(!validSlug(slug))return reply({error:"Identifiant invalide."},400);
   const file=await github<GitFile>(s.token,filePath(slug)+"?ref=main");
   return reply({slug,sha:file.sha,fields:toFields(decodeFile(file))});
  }
  const files=await github<{name:string;type:string;sha:string}[]>(s.token,"/contents/content/articles?ref=main");
  // Reuse matching local blobs; otherwise read the exact immutable revision from GitHub.
  // This keeps the editorial catalog independent of the last public deployment.
  const articles=await Promise.all(files.filter(f=>f.type==="file"&&f.name.endsWith(".md")&&validSlug(f.name.slice(0,-3))).map(async f=>{
   const base={slug:f.name.slice(0,-3),sha:f.sha};
   try{
    const bytes=await readFile(path.join(process.cwd(),"content","articles",f.name));
    const hash=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
    if(hash===f.sha){
     const fields=toFields(bytes.toString("utf8"));
     return {...base,title:fields.title,topic:fields.topic,status:fields.status,date:fields.date,tags:fields.tags};
    }
   }catch{/* The deployed snapshot may not contain this revision. */}
   try{
    const blob=await github<GitFile>(s.token,"/git/blobs/"+f.sha);
    if(blob.sha!==f.sha)return base;
    const fields=toFields(decodeFile(blob));
    return {...base,title:fields.title,topic:fields.topic,status:fields.status,date:fields.date,tags:fields.tags};
   }catch{return base;}
  }));
  return reply({articles});
 }catch{return reply({error:"Lecture GitHub impossible. Vérifie les permissions de l'application."},502);}
}
export async function POST(request:Request){
 const s=await studioSession();if(!s)return reply({error:"Session requise."},401);
 if(!sameOrigin(request,s.config.origin)||!request.headers.get("content-type")?.startsWith("application/json"))return reply({error:"Origine invalide."},403);
 let input:{slug?:unknown;sha?:unknown;fields?:unknown};
 try{input=await readBoundedJson(request,600000) as typeof input;}catch(e){return reply({error:e instanceof PayloadTooLarge?"Document trop volumineux.":"Requête invalide."},e instanceof PayloadTooLarge?413:400);}
 if(!input||typeof input.slug!=="string"||!validSlug(input.slug)||(input.sha!==null&&(typeof input.sha!=="string"||!/^[a-f0-9]{40}$/.test(input.sha))))return reply({error:"Identifiant ou révision invalide."},400);
 const slug=input.slug;
 let branch:string|undefined;
 try{
  const main=await github<{object:{sha:string}}>(s.token,"/git/ref/heads/main");
  let old:GitFile|undefined;
  try{old=await github<GitFile>(s.token,filePath(slug)+"?ref="+main.object.sha);}catch(e){if(!(e instanceof GithubError&&e.status===404))throw e;}
  if((old?.sha??null)!==input.sha)return reply({error:"Le fichier a changé ou existe déjà. Recharge-le avant de recommencer."},409);
  let source:string;
  try{source=createSource(slug,input.fields,old?decodeFile(old):undefined);}catch(e){return reply({error:e instanceof Error?e.message:"Document invalide."},400);}
  if(old&&source===decodeFile(old))return reply({error:"Aucune modification."},400);
  const checked=inspectEditorial(slug,source);
  branch="editorial/"+slug+"-"+randomBytes(6).toString("hex");
  await github(s.token,"/git/refs","POST",{ref:"refs/heads/"+branch,sha:main.object.sha});
  await github(s.token,filePath(slug),"PUT",{message:"content: "+slug,content:Buffer.from(source).toString("base64"),branch,...(old?{sha:old.sha}:{})});
  const pr=await github<{html_url:string;number:number}>(s.token,"/pulls","POST",{title:"Editorial: "+checked.title,head:branch,base:"main",body:"Statut demandé : "+checked.status+". Vérifier les sources, les droits et la prévisualisation avant fusion.",draft:false});
  return reply({number:pr.number,url:"https://github.com/YakeDev/knowledge-platform/pull/"+pr.number},201);
 }catch{return reply({error:"Enregistrement incomplet. Vérifie GitHub avant de réessayer.",...(branch?{branch}:{} )},502);}
}
