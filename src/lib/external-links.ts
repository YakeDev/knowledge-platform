/** Only external HTTP(S) destinations open a new tab; anchors, relative URLs and other protocols retain native behavior. */
export function isExternalWebLink(href:string|undefined,siteOrigin:string="https://yakedev.vercel.app"):boolean {
 if(!href||! /^(?:https?:\/\/|\/\/)/i.test(href))return false;
 try {
  const target=new URL(href,siteOrigin);
  return (target.protocol==="https:"||target.protocol==="http:")&&target.origin!==new URL(siteOrigin).origin&&target.origin!=="https://yakedev.vercel.app";
 } catch {return false;}
}
