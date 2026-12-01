import type { Metadata } from "next";
import { Library } from "@/components/library";
import { getMetadata } from "@/lib/content";
import { topics } from "@/lib/topics";
export const metadata: Metadata = { title: "Bibliothèque", description: "Explorez les publications de YAKEDEV par domaine, niveau et mot-clé." };
export default async function LibraryPage({searchParams}: {searchParams: Promise<{topic?: string | string[]}>}) {
  const {topic} = await searchParams;
  return <section className="page-section"><div className="eyebrow">INDEX / KNOWLEDGE BASE</div><h1 className="page-title">Bibliothèque<span>.</span></h1><p className="page-intro">Explorez les concepts, les systèmes et les méthodes qui façonnent l’informatique.</p><Library key={typeof topic === "string" ? topic : ""} articles={getMetadata()} initialTopic={typeof topic === "string" && topics.some(t=>t.id===topic) ? topic : ""}/></section>;
}
