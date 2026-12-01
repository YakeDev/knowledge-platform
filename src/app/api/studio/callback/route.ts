import {NextResponse} from "next/server";
import {cookies} from "next/headers";
import {studioConfig,seal,unseal,equalToken,OAUTH,SESSION,cookieOptions} from "@/lib/studio-auth";
export async function GET(request:Request){
 const c=studioConfig();if(!c)return new Response("Studio non configuré.",{status:503});
 const fail=()=>{const r=NextResponse.redirect(c.origin+"/studio?error=auth");r.cookies.set(OAUTH,"",{...cookieOptions,maxAge:0});r.headers.set("Cache-Control","no-store");return r;};
 try{
  const p=new URL(request.url).searchParams;
  const pending=unseal((await cookies()).get(OAUTH)?.value,c.key,"oauth") as {state?:unknown;verifier?:unknown;exp?:unknown}|null;
  const state=p.get("state"),code=p.get("code");
  if(!pending||typeof pending.state!=="string"||typeof pending.verifier!=="string"||typeof pending.exp!=="number"||pending.exp<Date.now()||!state||!code||!equalToken(state,pending.state))return fail();
  const tokenResponse=await fetch("https://github.com/login/oauth/access_token",{method:"POST",headers:{Accept:"application/json","Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:c.clientId,client_secret:c.clientSecret,code,redirect_uri:c.origin+"/api/studio/callback",code_verifier:pending.verifier}),cache:"no-store",redirect:"error"});
  if(!tokenResponse.ok)return fail();
  const token=await tokenResponse.json();
  if(typeof token.access_token!=="string"||!token.access_token.startsWith("ghu_"))return fail();
  const user=await fetch("https://api.github.com/user",{headers:{Authorization:"Bearer "+token.access_token,Accept:"application/vnd.github+json"},cache:"no-store",redirect:"error"});
  if(!user.ok||String((await user.json()).id)!==c.ownerId)return fail();
  const ttl=Math.min(3600,typeof token.expires_in==="number"?token.expires_in:3600);
  if(ttl<=0)return fail();
  const response=NextResponse.redirect(c.origin+"/studio");
  response.cookies.set(OAUTH,"",{...cookieOptions,maxAge:0});
  response.cookies.set(SESSION,seal({token:token.access_token,id:c.ownerId,exp:Date.now()+ttl*1000},c.key,"session"),{...cookieOptions,maxAge:ttl});
  response.headers.set("Cache-Control","no-store");
  return response;
 }catch{return fail();}
}
