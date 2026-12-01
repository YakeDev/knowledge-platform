const base="https://api.github.com/repos/YakeDev/knowledge-platform";
export const repository="YakeDev/knowledge-platform";
export class GithubError extends Error{constructor(public status:number){super("GitHub HTTP "+status);}}
export async function github<T>(token:string,path:string,method="GET",body?:unknown):Promise<T>{
 const response=await fetch(base+path,{method,headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body),cache:"no-store",redirect:"error",signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw new GithubError(response.status);
 return await response.json() as T;
}
export type GitFile={sha:string;content:string;encoding:string};
export const filePath=(slug:string)=>"/contents/content/articles/"+encodeURIComponent(slug)+".md";
export function decodeFile(file:GitFile){if(file.encoding!=="base64")throw new Error("Unsupported file encoding");return Buffer.from(file.content,"base64").toString("utf8");}
