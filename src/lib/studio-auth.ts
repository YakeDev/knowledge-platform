import {createCipheriv,createDecipheriv,createHash,randomBytes,timingSafeEqual} from "node:crypto";
import {cookies} from "next/headers";
export const SESSION="__Host-yakedev-studio";
export const OAUTH="__Host-yakedev-oauth";
export const cookieOptions={httpOnly:true,secure:true,sameSite:"lax" as const,path:"/"};
export function studioConfig(){
 const {STUDIO_ORIGIN,STUDIO_GITHUB_CLIENT_ID,STUDIO_GITHUB_CLIENT_SECRET,STUDIO_SESSION_SECRET,STUDIO_OWNER_ID}=process.env;
 if(process.env.VERCEL_ENV==="preview"||!STUDIO_ORIGIN||!STUDIO_GITHUB_CLIENT_ID||!STUDIO_GITHUB_CLIENT_SECRET||!STUDIO_SESSION_SECRET||!STUDIO_OWNER_ID||!/^\d+$/.test(STUDIO_OWNER_ID))return null;
 try{
  const origin=new URL(STUDIO_ORIGIN);
  const key=Buffer.from(STUDIO_SESSION_SECRET,"base64");
  if(origin.protocol!=="https:"||origin.origin!==STUDIO_ORIGIN||key.length!==32)return null;
  return {origin:origin.origin,clientId:STUDIO_GITHUB_CLIENT_ID,clientSecret:STUDIO_GITHUB_CLIENT_SECRET,key,ownerId:STUDIO_OWNER_ID};
 }catch{return null;}
}
export function seal(value:unknown,key:Buffer,purpose:string){
 const iv=randomBytes(12),cipher=createCipheriv("aes-256-gcm",key,iv);
 cipher.setAAD(Buffer.from(purpose));
 const data=Buffer.concat([cipher.update(JSON.stringify(value),"utf8"),cipher.final()]);
 return Buffer.concat([iv,cipher.getAuthTag(),data]).toString("base64url");
}
export function unseal(value:string|undefined,key:Buffer,purpose:string):unknown{
 try{
  if(!value||value.length>4096)return null;
  const raw=Buffer.from(value,"base64url");
  const d=createDecipheriv("aes-256-gcm",key,raw.subarray(0,12));
  d.setAAD(Buffer.from(purpose));d.setAuthTag(raw.subarray(12,28));
  return JSON.parse(Buffer.concat([d.update(raw.subarray(28)),d.final()]).toString("utf8"));
 }catch{return null;}
}
export function randomToken(){return randomBytes(32).toString("base64url");}
export function challenge(verifier:string){return createHash("sha256").update(verifier).digest("base64url");}
export function equalToken(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export async function studioSession(){
 const config=studioConfig();if(!config)return null;
 const value=unseal((await cookies()).get(SESSION)?.value,config.key,"session") as {token?:unknown;id?:unknown;exp?:unknown}|null;
 if(!value||value.id!==config.ownerId||typeof value.token!=="string"||typeof value.exp!=="number"||value.exp<=Date.now())return null;
 return {token:value.token,config};
}
export function sameOrigin(request:Request,origin:string){return request.headers.get("origin")===origin;}
