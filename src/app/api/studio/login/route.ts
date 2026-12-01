import {NextResponse} from "next/server";
import {studioConfig,seal,randomToken,challenge,OAUTH,cookieOptions} from "@/lib/studio-auth";
export async function GET(){
 const c=studioConfig();if(!c)return new Response("Studio non configuré.",{status:503});
 const state=randomToken(),verifier=randomToken();
 const url=new URL("https://github.com/login/oauth/authorize");
 url.search=new URLSearchParams({client_id:c.clientId,redirect_uri:c.origin+"/api/studio/callback",state,code_challenge:challenge(verifier),code_challenge_method:"S256"}).toString();
 const response=NextResponse.redirect(url);
 response.cookies.set(OAUTH,seal({state,verifier,exp:Date.now()+600000},c.key,"oauth"),{...cookieOptions,maxAge:600});
 response.headers.set("Cache-Control","no-store");
 return response;
}
