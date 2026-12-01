import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content";
import { siteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const base=siteUrl();
  if(!base) return [];
  return [...["","/library","/about","/graph"].map(p=>({url:base+p})),...getArticles().map(a=>({url:base+"/articles/"+a.slug,lastModified:a.date}))];
}
