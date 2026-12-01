import matter from "gray-matter";

/** Only plain YAML is accepted. Never let gray-matter select a language from input. */
export function readFrontmatter(source:string){
 if(!/^---\r?\n/.test(source))throw new Error("Expected plain YAML front matter");
 if(!/\r?\n---(?:\r?\n|$)/.test(source.slice(3)))throw new Error("Missing closing YAML delimiter");
 return matter(source,{language:"yaml",engines:{javascript:()=>{throw new Error("Executable front matter is forbidden");},json:()=>{throw new Error("Only YAML front matter is allowed");}}});
}
