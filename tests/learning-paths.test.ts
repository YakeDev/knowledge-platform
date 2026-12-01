import test from "node:test";
import assert from "node:assert/strict";
import {getLearningPaths,learningPaths,validatePaths} from "../src/lib/learning-paths";
test("all paths are valid and empty corpus is represented honestly",()=>{validatePaths(learningPaths);assert.ok(getLearningPaths([]).every(p=>p.steps.every(s=>s.articles.length===0)));});
test("missing or late prerequisites and duplicate concepts are rejected",()=>{const p={id:"test",title:"Test",description:"Test"};assert.throws(()=>validatePaths([{...p,steps:["binary-search","algorithms"]}]));assert.throws(()=>validatePaths([{...p,steps:["unknown"]}]));assert.throws(()=>validatePaths([{...p,steps:["programming","programming"]}]));});
