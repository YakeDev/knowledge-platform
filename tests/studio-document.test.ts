import test from "node:test";
import assert from "node:assert/strict";
import {readFrontmatter} from "../src/lib/frontmatter";
import {createSource,toFields,validSlug} from "../src/lib/studio-document";
const fields={title:"Test",description:"Résumé",date:"2026-12-01",topic:"computer-science",level:"Fondamental",tags:"test",concepts:"algorithms",status:"draft",aiAssisted:true,sources:"https://example.org/reference",license:"",body:"## Introduction\n\nTexte."};
test("round-trip studio fields",()=>{const source=createSource("test",fields);assert.equal(toFields(source).title,fields.title);assert.equal(toFields(source).body,fields.body);});
test("slug and publication validation",()=>{assert.equal(validSlug("../secret"),false);assert.throws(()=>createSource("../secret",fields));assert.throws(()=>createSource("test",{...fields,status:"published"}));assert.doesNotThrow(()=>createSource("test",{...fields,status:"published",license:"All-Rights-Reserved"}));});
test("existing research metadata survives edits",()=>{const source=createSource("test",fields);const previous=source.replace("status: draft","status: draft\nresearch:\n  kind: experiment\n  state: planned\n  question: Question\n  environment: Lab\n  method: Method\n  limitations: Limits\n  evidence: []");assert.match(createSource("test",{...fields,title:"Updated"},previous),/research:/);});

test("first publication proposal records time and subsequent edits retain it",()=>{
 const published={...fields,status:"published",license:"All-Rights-Reserved"};
 const source=createSource("test",published);
 assert.match(source,/publishedAt:/);
 const previous=source.replace(/publishedAt:.*\n/,"publishedAt: '2026-12-01T18:57:27.000Z'\n");
 const updated=createSource("test",{...published,title:"Updated"},previous);
 assert.equal(new Date(readFrontmatter(updated).data.publishedAt).toISOString(),"2026-12-01T18:57:27.000Z");
});
