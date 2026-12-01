import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content";
import { learningPaths } from "@/lib/learning-paths";
import { siteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const base=siteUrl();
  if(!base) return [];
  return [...["","/library","/about","/graph","/paths","/lab","/resources"].map(p=>({url:base+p})),...learningPaths.map(p=>({url:base+"/paths/"+p.id})),...getArticles().map(a=>({url:base+"/articles/"+a.slug,lastModified:a.date}))];
}
