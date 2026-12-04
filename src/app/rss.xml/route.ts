import { getArticles } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";
export const dynamic = "force-static";
const escapeXml=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c] || c));
export function GET() {
  const base=siteUrl();
  if(!base) return new Response("SITE_URL is not configured",{status:503});
  const items=getArticles().map(a=>{const url=escapeXml(base+"/articles/"+a.slug);return "<item><title>"+escapeXml(a.title)+"</title><link>"+url+"</link><guid>"+url+"</guid><description>"+escapeXml(a.description)+"</description><pubDate>"+new Date(a.publishedAt ?? a.date).toUTCString()+"</pubDate></item>";}).join("");
  return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>YAKEDEV</title><link>'+escapeXml(base)+'</link><description>'+escapeXml(site.description)+'</description><language>fr</language>'+items+'</channel></rss>',{headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
}
