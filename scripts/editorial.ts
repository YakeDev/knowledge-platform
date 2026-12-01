import fs from "node:fs";
import path from "node:path";
import {inspectEditorial} from "../src/lib/editorial";
const root=path.join(process.cwd(),"content","articles");
let errors=0;
const titles=new Map<string,string>();
const entries=fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isFile()&&e.name.endsWith(".md")).sort((a,b)=>a.name.localeCompare(b.name));
for(const file of entries){
 const slug=file.name.slice(0,-3);
 try{
  const result=inspectEditorial(slug,fs.readFileSync(path.join(root,file.name),"utf8"));
  const title=result.title.normalize("NFKC").trim().toLowerCase();
  if(titles.has(title))throw new Error("Duplicate title: "+titles.get(title));
  titles.set(title,slug);
  console.log(result.status.toUpperCase()+" | "+result.slug+" | "+result.title);
 }catch(error){errors++;console.error(file.name+": "+(error instanceof Error?error.message:String(error)));}
}
console.log((entries.length-errors)+"/"+entries.length+" editorial files valid");
if(errors)process.exitCode=1;
