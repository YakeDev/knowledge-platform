import test from "node:test";
import assert from "node:assert/strict";
import { parseArticle, getHeadings, getArticles } from "../src/lib/content";
const fixture=(status="published",date="2026-12-01")=>["---",'title: "Test"','description: "Description"','date: "'+date+'"',"topic: computer-science","level: Fondamental","tags: [test]","status: "+status,"---","## Introduction","","Texte de test"].join("\n");
test("published content is parsed",()=>{const a=parseArticle("test-article",fixture());assert.equal(a?.title,"Test");assert.equal(a?.minutes,1);});
test("drafts and archives are excluded",()=>{assert.equal(parseArticle("test",fixture("draft")),null);assert.equal(parseArticle("test",fixture("archived")),null);});
test("invalid paths and dates are rejected",()=>{assert.throws(()=>parseArticle("../secret",fixture()));assert.throws(()=>parseArticle("test",fixture("published","2026-02-30")));});
test("status must be explicit",()=>assert.throws(()=>parseArticle("test",fixture("unknown"))));
test("duplicate headings get unique anchors",()=>assert.deepEqual(getHeadings("## Test\n\n### Test").map(h=>h.id),["section-test","section-test-1"]));

test("publication timestamp is normalized and validated",()=>{const source=fixture().replace("status: published","status: published\npublishedAt: \"2026-12-01T09:00:00Z\"");assert.equal(parseArticle("test",source)?.publishedAt,"2026-12-01T09:00:00.000Z");assert.throws(()=>parseArticle("test",source.replace("09:00:00","25:00:00")));});

import {mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
test("article index puts newest same-day publication first",()=>{const dir=mkdtempSync(join(tmpdir(),"yakedev-order-"));try{const timed=(hour:string)=>fixture().replace("status: published","status: published\npublishedAt: \"2026-12-01T"+hour+":00:00Z\"");writeFileSync(join(dir,"a-early.md"),timed("08"));writeFileSync(join(dir,"z-late.md"),timed("18"));writeFileSync(join(dir,"old.md"),fixture("published","2026-11-30"));writeFileSync(join(dir,"draft.md"),fixture("draft"));assert.deepEqual(getArticles(dir).map(a=>a.slug),["z-late","a-early","old"]);}finally{rmSync(dir,{recursive:true,force:true});}});
