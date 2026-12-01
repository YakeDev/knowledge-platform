import test from "node:test";
import assert from "node:assert/strict";
import {resources,validateResources,filterResources,resourcesForConcept} from "../src/lib/resources";
test("catalogue contains unique valid resources and known concepts",()=>{validateResources(resources);assert.ok(resources.length>0);});
test("bad URLs, unknown concepts and duplicates fail",()=>{const r=resources[0];assert.throws(()=>validateResources([r,r]));assert.throws(()=>validateResources([{...r,url:"javascript:alert(1)"}]));assert.throws(()=>validateResources([{...r,concepts:["unknown"]}]));});
test("concept, language and kind filters compose with accent insensitive search",()=>{assert.deepEqual(filterResources(resources,{q:"ALGORITHMIQUE",kind:"course",language:"en"}).map(r=>r.id),["mit-algorithms"]);assert.equal(filterResources(resources,{concept:"networks",kind:"book"}).length,0);assert.ok(resourcesForConcept("programming").some(r=>r.id==="csharp-tour"));});
