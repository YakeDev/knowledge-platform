import test from "node:test";
import assert from "node:assert/strict";
import { parseArticle, getHeadings } from "../src/lib/content";
const fixture=(status="published",date="2026-12-01")=>["---",'title: "Test"','description: "Description"','date: "'+date+'"',"topic: computer-science","level: Fondamental","tags: [test]","status: "+status,"---","## Introduction","","Texte de test"].join("\n");
test("published content is parsed",()=>{const a=parseArticle("test-article",fixture());assert.equal(a?.title,"Test");assert.equal(a?.minutes,1);});
test("drafts and archives are excluded",()=>{assert.equal(parseArticle("test",fixture("draft")),null);assert.equal(parseArticle("test",fixture("archived")),null);});
test("invalid paths and dates are rejected",()=>{assert.throws(()=>parseArticle("../secret",fixture()));assert.throws(()=>parseArticle("test",fixture("published","2026-02-30")));});
test("status must be explicit",()=>assert.throws(()=>parseArticle("test",fixture("unknown"))));
test("duplicate headings get unique anchors",()=>assert.deepEqual(getHeadings("## Test\n\n### Test").map(h=>h.id),["section-test","section-test-1"]));

test("publication timestamp is normalized and invalid timestamps rejected",()=>{
 const source=fixture().replace("status: published",'publishedAt: "2026-12-01T18:57:27Z"\nstatus: published');
 assert.equal(parseArticle("test",source)?.publishedAt,"2026-12-01T18:57:27.000Z");
 assert.throws(()=>parseArticle("test",source.replace("2026-12-01T18:57:27Z","2026-02-30T18:57:27Z")));
 assert.throws(()=>parseArticle("test",source.replace("2026-12-01T18:57:27Z","2026-12-01")));
});
