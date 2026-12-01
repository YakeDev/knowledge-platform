import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  const base=siteUrl();
  return base && process.env.VERCEL_ENV !== "preview" ? {rules:{userAgent:"*",allow:"/"},sitemap:base+"/sitemap.xml"} : {rules:{userAgent:"*",disallow:"/"}};
}
