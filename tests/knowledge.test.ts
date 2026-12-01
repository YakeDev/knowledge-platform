import test from "node:test";
import assert from "node:assert/strict";
import {buildGraph,concepts,validateConcepts,type Concept} from "../src/lib/knowledge";
import {parseArticle} from "../src/lib/content";
test("graph has valid unique nodes and edges",()=>{validateConcepts(concepts);const {nodes,edges}=buildGraph([]);const ids=new Set(nodes.map(n=>n.id));assert.equal(ids.size,nodes.length);for(const e of edges){assert.ok(ids.has(e.from));assert.ok(ids.has(e.to));}assert.ok(nodes.every(n=>n.articles.length===0));});
test("cycles and unknown references fail",()=>{const a:Concept={id:"a",title:"A",topic:"computer-science",description:"A",prerequisites:["b"]};const b:Concept={...a,id:"b",prerequisites:["a"]};assert.throws(()=>validateConcepts([a,b]));assert.throws(()=>validateConcepts([a]));});
const source=(id:string)=>["---","title: Test","description: Test","date: '2026-12-01'","topic: computer-science","level: Fondamental","tags: [test]","concepts: ["+id+"]","status: published","---","Body"].join("\n");
test("published article is linked only to its declared concepts",()=>{const article=parseArticle("test",source("binary-search"))!;const {nodes}=buildGraph([article]);assert.equal(nodes.find(n=>n.id==="concept:binary-search")?.articles.length,1);assert.equal(nodes.find(n=>n.id==="concept:algorithms")?.articles.length,0);assert.throws(()=>parseArticle("test",source("unknown")));});
