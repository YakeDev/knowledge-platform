import {test} from "node:test";
import assert from "node:assert/strict";
import {isExternalWebLink} from "../src/lib/external-links";
test("external HTTP(S) links only",()=>{
 for(const href of ["https://www.codewars.com/kata/csharp","//example.com","http://example.com"])assert.equal(isExternalWebLink(href),true,href);
 for(const href of ["#section","/library","../articles/foo","mailto:test@example.com","https://yakedev.vercel.app/library","https://custom.example/library","",undefined])assert.equal(isExternalWebLink(href,"https://custom.example"),false,String(href));
});
