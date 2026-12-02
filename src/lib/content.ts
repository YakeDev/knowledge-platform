import fs from "node:fs";
import path from "node:path";
import {readFrontmatter} from "./frontmatter";
import {cache} from "react";
import { topics, levels, type ArticleMeta, type Topic, type Level } from "./topics";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { toString } from "mdast-util-to-string";
import GithubSlugger from "github-slugger";
import { conceptById } from "./knowledge";
import { parseResearch } from "./research";
import { compareNewestFirst } from "./article-order";

export type Article = ArticleMeta & { body: string; aiAssisted?: boolean; license?: string; sources: string[] };
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const root = path.join(process.cwd(), "content", "articles");
export function parseArticle(slug: string, source: string): Article | null {
  if (!slugPattern.test(slug)) throw new Error("Invalid article slug: " + slug);
  const { data, content } = readFrontmatter(source);
  if (data.status === "draft" || data.status === "archived") return null;
  if (data.status !== "published") throw new Error(slug + ": explicit status required");
  const date = data.date instanceof Date ? data.date.toISOString().slice(0,10) : data.date;
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date) throw new Error(slug + ": invalid date");
  const publishedAt = data.publishedAt instanceof Date ? data.publishedAt.toISOString() : data.publishedAt;
  if (publishedAt !== undefined && (typeof publishedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(publishedAt) || !Number.isFinite(Date.parse(publishedAt)) || new Date(publishedAt).toISOString() !== publishedAt.replace(/Z$/, publishedAt.includes(".") ? "Z" : ".000Z"))) throw new Error(slug + ": invalid publishedAt");
  if (typeof data.title !== "string" || !data.title.trim() || typeof data.description !== "string" || !data.description.trim() || !content.trim()) throw new Error(slug + ": missing text");
  if (!topics.some(t => t.id === data.topic) || !levels.some(l => l === data.level)) throw new Error(slug + ": invalid topic or level");
  if (!Array.isArray(data.tags) || !data.tags.every((t: unknown) => typeof t === "string" && t.trim().length > 0)) throw new Error(slug + ": invalid tags");
  const concepts: unknown = data.concepts ?? [];
  if (!Array.isArray(concepts) || !concepts.every((id: unknown) => typeof id === "string" && conceptById(id))) throw new Error(slug + ": unknown concept");
  const research = parseResearch(data.research);
  const body = content.trim();
  return { slug, title: data.title, description: data.description, date, ...(publishedAt ? {publishedAt: new Date(publishedAt).toISOString()} : {}), topic: data.topic as Topic, level: data.level as Level, tags: [...new Set<string>(data.tags)], concepts: [...new Set<string>(concepts)], ...(research ? {research} : {}), aiAssisted: typeof data.aiAssisted==="boolean"?data.aiAssisted:undefined, license: typeof data.license==="string"?data.license:undefined, sources:Array.isArray(data.sources)?data.sources.filter((v:unknown):v is string=>typeof v==="string"&&safeSource(v)):[], minutes: Math.max(1, Math.ceil(body.split(/\s+/).length / 220)), body };
}
function safeSource(value:string){try{const url=new URL(value);return url.protocol==="https:"&&!url.username&&!url.password;}catch{return false;}}
function readArticles(directory:string): Article[] {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).filter(e => e.isFile() && e.name.endsWith(".md")).map(e => parseArticle(e.name.slice(0,-3), fs.readFileSync(path.join(directory,e.name), "utf8"))).filter((a): a is Article => a !== null).sort(compareNewestFirst);
}
const cachedArticles=cache(()=>readArticles(root));
export function getArticles(directory=root):Article[]{return directory===root?cachedArticles():readArticles(directory);}
export function getArticle(slug: string) { return slugPattern.test(slug) ? getArticles().find(a => a.slug === slug) : undefined; }
export function getMetadata(): ArticleMeta[] { return getArticles().map(({ body, aiAssisted, license, sources, ...meta }) => meta); }
export function getHeadings(body: string) {
  const slugger = new GithubSlugger();
  return unified().use(remarkParse).use(remarkGfm).parse(body).children.flatMap(n => {
    if (n.type !== "heading") return [];
    const text = toString(n);
    const id = "section-" + slugger.slug(text);
    return n.depth === 2 || n.depth === 3 ? [{ id, text, depth: n.depth }] : [];
  });
}
