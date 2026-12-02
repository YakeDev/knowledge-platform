import test from "node:test";
import assert from "node:assert/strict";
import {inspectEditorial} from "../src/lib/editorial";
import {parseArticle} from "../src/lib/content";
const fixture=(status="draft",extra="")=>["---","title: Test","description: Description","date: '2026-12-01'","topic: computer-science","level: Fondamental","tags: [test]","concepts: [algorithms]","status: "+status,"aiAssisted: true","sources: ['https://example.org/reference']",extra,"---","## Introduction","","Body"].join("\n");
test("draft can be validated without appearing in the public index",()=>{assert.equal(inspectEditorial("test",fixture()).status,"draft");assert.equal(parseArticle("test",fixture()),null);});
test("publication requires explicit license",()=>{assert.throws(()=>inspectEditorial("test",fixture("published","publishedAt: 2026-12-01T12:00:00Z")),/license/);assert.equal(inspectEditorial("test",fixture("published","license: CC-BY-NC-SA-4.0\npublishedAt: 2026-12-01T12:00:00Z")).status,"published");});
test("invalid metadata, source and assistance declaration are rejected",()=>{assert.throws(()=>inspectEditorial("test",fixture().replace("Fondamental","Wrong")));assert.throws(()=>inspectEditorial("test",fixture().replace("https://","http://")));assert.throws(()=>inspectEditorial("test",fixture().replace("aiAssisted: true","aiAssisted: unknown")));});

test("publication needs a timestamp",()=>assert.throws(()=>inspectEditorial("test",fixture("published","license: All-Rights-Reserved")),/publishedAt/));
