import test from "node:test";
import assert from "node:assert/strict";
import {createSource,toFields,validSlug} from "../src/lib/studio-document";
const fields={title:"Test",description:"Résumé",date:"2026-12-01",topic:"computer-science",level:"Fondamental",tags:"test",concepts:"algorithms",status:"draft",aiAssisted:true,sources:"https://example.org/reference",license:"",body:"## Introduction\n\nTexte."};
test("round-trip studio fields",()=>{const source=createSource("test",fields);assert.equal(toFields(source).title,fields.title);assert.equal(toFields(source).body,fields.body);});
test("slug and publication validation",()=>{assert.equal(validSlug("../secret"),false);assert.throws(()=>createSource("../secret",fields));assert.throws(()=>createSource("test",{...fields,status:"published"}));assert.doesNotThrow(()=>createSource("test",{...fields,status:"published",license:"All-Rights-Reserved"}));});
test("existing research metadata survives edits",()=>{const source=createSource("test",fields);const previous=source.replace("status: draft","status: draft\nresearch:\n  kind: experiment\n  state: planned\n  question: Question\n  environment: Lab\n  method: Method\n  limitations: Limits\n  evidence: []");assert.match(createSource("test",{...fields,title:"Updated"},previous),/research:/);});

test("publication time is assigned once and preserved across edits",()=>{const published={...fields,status:"published",license:"All-Rights-Reserved"};const first=createSource("test",published);const stamped=first.match(/publishedAt: [^\n]+/)?.[0];assert.ok(stamped);const revised=createSource("test",{...published,title:"Revision"},first);assert.equal(revised.match(/publishedAt: [^\n]+/)?.[0],stamped);});
