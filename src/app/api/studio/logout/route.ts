import {NextResponse} from "next/server";
import {studioConfig,sameOrigin,SESSION,cookieOptions} from "@/lib/studio-auth";
export async function POST(request:Request){
 const c=studioConfig();if(!c||!sameOrigin(request,c.origin))return new Response("Forbidden",{status:403});
 const response=NextResponse.redirect(c.origin+"/studio",303);
 response.cookies.set(SESSION,"",{...cookieOptions,maxAge:0});response.headers.set("Cache-Control","no-store");
 return response;
}
