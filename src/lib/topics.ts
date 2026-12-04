import type { ResearchMeta } from "./research";
export const topics = [
  { id: "computer-science", name: "Computer Science", description: "Les fondements du calcul, de la logique aux architectures.", symbol: "01", color: "lime" },
  { id: "software-engineering", name: "Software Engineering", description: "Concevoir, programmer et comprendre les logiciels.", symbol: "02", color: "blue" },
  { id: "systems-networks", name: "Systems & Networks", description: "Systèmes d'exploitation, matériel et protocoles.", symbol: "03", color: "violet" },
  { id: "cybersecurity", name: "Cybersecurity", description: "Sécurité offensive, CTF et défense des systèmes.", symbol: "04", color: "amber" },
  { id: "security-research", name: "Security Research", description: "Reverse engineering, vulnérabilités et recherche.", symbol: "05", color: "rose" },
  { id: "ai-cryptography", name: "AI & Cryptography", description: "Intelligence artificielle, cryptographie et mathématiques.", symbol: "06", color: "green" },
] as const;
export type Topic = typeof topics[number]["id"];
export const levels = ["Fondamental", "Intermédiaire", "Avancé"] as const;
export type Level = typeof levels[number];
export type ArticleMeta = { slug: string; title: string; description: string; date: string; publishedAt?: string; topic: Topic; tags: string[]; level: Level; minutes: number; concepts?: string[]; research?: ResearchMeta };
