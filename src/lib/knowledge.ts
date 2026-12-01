import { topics, type Topic, type ArticleMeta } from "./topics";

export type Concept = { id: string; title: string; topic: Topic; description: string; prerequisites: string[]; related?: string[] };
export const concepts: Concept[] = [
  {id:"algorithms",title:"Algorithmique",topic:"computer-science",description:"Décrire une méthode de résolution de problème sous forme d'étapes.",prerequisites:[]},
  {id:"data-structures",title:"Structures de données",topic:"computer-science",description:"Organiser les données pour permettre des opérations adaptées.",prerequisites:[]},
  {id:"binary-search",title:"Recherche binaire",topic:"computer-science",description:"Réduire progressivement un espace de recherche ordonné.",prerequisites:["algorithms"],related:["data-structures"]},
  {id:"programming",title:"Programmation",topic:"software-engineering",description:"Exprimer des calculs et comportements dans un langage.",prerequisites:[],related:["algorithms"]},
  {id:"object-oriented",title:"Programmation orientée objet",topic:"software-engineering",description:"Organiser le logiciel autour d'objets et de leurs interactions.",prerequisites:["programming"]},
  {id:"operating-systems",title:"Systèmes d'exploitation",topic:"systems-networks",description:"Comprendre les abstractions et la gestion des ressources d'un ordinateur.",prerequisites:[]},
  {id:"networks",title:"Réseaux informatiques",topic:"systems-networks",description:"Comprendre les échanges de données entre systèmes.",prerequisites:[]},
  {id:"web-security",title:"Sécurité web",topic:"cybersecurity",description:"Étudier les propriétés de sécurité des applications web.",prerequisites:["networks"],related:["programming"]},
  {id:"ctf",title:"Capture The Flag",topic:"cybersecurity",description:"Résoudre des défis de sécurité dans un cadre autorisé.",prerequisites:[],related:["web-security"]},
  {id:"reverse-engineering",title:"Reverse engineering",topic:"security-research",description:"Analyser un système pour comprendre son fonctionnement.",prerequisites:[],related:["programming","operating-systems"]},
  {id:"binary-exploitation",title:"Binary exploitation",topic:"security-research",description:"Étudier les failles des programmes compilés dans un cadre autorisé.",prerequisites:["reverse-engineering"],related:["operating-systems"]},
  {id:"perceptron",title:"Perceptron",topic:"ai-cryptography",description:"Un modèle de classification linéaire binaire.",prerequisites:[],related:["algorithms"]},
  {id:"cryptography",title:"Cryptographie",topic:"ai-cryptography",description:"Étudier les mécanismes mathématiques de protection de l'information.",prerequisites:[],related:["networks"]},
];
export const conceptById = (id:string) => concepts.find(c=>c.id===id);
export type GraphNode = { id:string; kind:"topic"|"concept"; title:string; topic:Topic; description:string; articles:ArticleMeta[] };
export type GraphEdge = { from:string; to:string; kind:"belongs"|"prerequisite"|"related" };
export function validateConcepts(items:Concept[]) {
  const byId=new Map(items.map(c=>[c.id,c]));
  if(byId.size!==items.length) throw new Error("Duplicate concept ID");
  const visited=new Set<string>(), visiting=new Set<string>();
  function visit(id:string) {
    if(visiting.has(id)) throw new Error("Cyclic prerequisite: "+id);
    if(visited.has(id)) return;
    const c=byId.get(id);
    if(!c) throw new Error("Unknown concept: "+id);
    visiting.add(id);
    for(const dep of c.prerequisites) visit(dep);
    visiting.delete(id);visited.add(id);
  }
  for(const c of items) {
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.id) || !topics.some(t=>t.id===c.topic)) throw new Error("Invalid concept "+c.id);
    for(const id of c.related??[]) if(id===c.id || !byId.has(id)) throw new Error("Invalid related concept "+id);
    visit(c.id);
  }
}
export function buildGraph(articles:ArticleMeta[]) {
  validateConcepts(concepts);
  const nodes:GraphNode[] = [
    ...topics.map(t=>({id:"topic:"+t.id,kind:"topic" as const,title:t.name,topic:t.id,description:t.description,articles:articles.filter(a=>a.topic===t.id)})),
    ...concepts.map(c=>({id:"concept:"+c.id,kind:"concept" as const,title:c.title,topic:c.topic,description:c.description,articles:articles.filter(a=>a.concepts?.includes(c.id))})),
  ];
  const edges:GraphEdge[]=[];
  const relatedKeys=new Set<string>();
  for(const c of concepts) {
    edges.push({from:"topic:"+c.topic,to:"concept:"+c.id,kind:"belongs"});
    for(const dep of c.prerequisites) edges.push({from:"concept:"+dep,to:"concept:"+c.id,kind:"prerequisite"});
    for(const dep of c.related??[]) {
      const key=[c.id,dep].sort().join(":");
      if(!relatedKeys.has(key)){relatedKeys.add(key);edges.push({from:"concept:"+c.id,to:"concept:"+dep,kind:"related"});}
    }
  }
  return {nodes,edges};
}
