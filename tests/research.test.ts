import test from "node:test";
import assert from "node:assert/strict";
import {parseResearch} from "../src/lib/research";
import {parseArticle} from "../src/lib/content";
const protocol={kind:"experiment",state:"planned",question:"Question de test",environment:"Environnement de test",method:"Méthode de test",limitations:"Limites de test",evidence:[]};
test("normal articles do not require research metadata",()=>assert.equal(parseResearch(undefined),undefined));
test("planned protocols cannot claim results",()=>{assert.equal(parseResearch(protocol)?.state,"planned");assert.throws(()=>parseResearch({...protocol,evidence:["result"]}));});
test("observed and reproduced records require evidence and methodological fields",()=>{assert.throws(()=>parseResearch({...protocol,state:"observed"}));assert.throws(()=>parseResearch({...protocol,method:""}));assert.equal(parseResearch({...protocol,state:"reproduced",evidence:["test evidence"]})?.evidence.length,1);});
test("malformed research metadata is rejected",()=>{assert.throws(()=>parseResearch(null));assert.throws(()=>parseResearch({...protocol,kind:"invalid"}));});
