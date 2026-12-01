import test from "node:test";
import assert from "node:assert/strict";
import {readFrontmatter} from "../src/lib/frontmatter";
import {readBoundedJson,PayloadTooLarge} from "../src/lib/request-body";
test("front matter only permits an exact YAML opener",()=>{
 assert.equal(readFrontmatter("---\ntitle: Example\n---\nBody").data.title,"Example");
 assert.equal(readFrontmatter("---\r\ntitle: Example\r\n---\r\nBody").data.title,"Example");
 for(const prefix of ["---js","---javascript","---json","--- yaml","\ufeff---","----"])assert.throws(()=>readFrontmatter(prefix+"\ntitle: Example\n---\nBody"));
 assert.throws(()=>readFrontmatter("---\ntitle: Example"));
});
test("request size is limited in bytes, including streamed bodies",async()=>{
 assert.deepEqual(await readBoundedJson(new Request("https://example.org",{method:"POST",body:'{"ok":true}'}),32),{ok:true});
 await assert.rejects(readBoundedJson(new Request("https://example.org",{method:"POST",body:'"éééé"'}),8),PayloadTooLarge);
 await assert.rejects(readBoundedJson(new Request("https://example.org",{method:"POST",body:'{}',headers:{"content-length":"99"}}),32),PayloadTooLarge);
 await assert.rejects(readBoundedJson(new Request("https://example.org",{method:"POST",body:'not json'}),32));
});
