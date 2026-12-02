import test from "node:test";
import assert from "node:assert/strict";
import { searchArticles,libraryHref } from "../src/lib/search";
import type { Topic,Level } from "../src/lib/topics";
const base={description:"Une introduction",date:"2026-12-01",topic:"computer-science" as Topic,tags:["calcul"],level:"Fondamental" as Level,minutes:2};
const docs=[{...base,slug:"body",title:"Introduction",body:"La mémoire virtuelle utilise des pages."},{...base,slug:"title",title:"Mémoire virtuelle",body:"Les concepts essentiels."},{...base,slug:"other",title:"Réseaux",topic:"systems-networks" as Topic,body:"Des protocoles."}];
test("searches body and ignores accents, with title relevance first",()=>assert.deepEqual(searchArticles(docs,{query:"MEMOIRE virtuelle"}).map(x=>x.slug),["title","body"]));
test("all query terms and filters must match",()=>{assert.equal(searchArticles(docs,{query:"memoire protocoles"}).length,0);assert.equal(searchArticles(docs,{query:"memoire",topic:"systems-networks"}).length,0);assert.equal(searchArticles(docs,{tag:"inconnu"}).length,0);});
test("empty query preserves date and slug order",()=>assert.deepEqual(searchArticles(docs,{}).map(x=>x.slug),["body","other","title"]));
test("shareable URL encodes tag and level",()=>assert.equal(new URL(libraryHref({tag:"C# & .NET",level:"Avancé"}),"https://example.invalid").searchParams.get("tag"),"C# & .NET"));

test("newest date and same-day publication time come first without a query",()=>{const entries=[{...docs[0],slug:"a-early",publishedAt:"2026-12-01T08:00:00Z"},{...docs[0],slug:"z-late",publishedAt:"2026-12-01T18:00:00Z"},{...docs[0],slug:"old",date:"2026-11-30",publishedAt:"2026-11-30T23:00:00Z"}];assert.deepEqual(searchArticles(entries,{}).map(a=>a.slug),["z-late","a-early","old"]);});
