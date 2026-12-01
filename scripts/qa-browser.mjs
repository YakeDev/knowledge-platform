import {chromium} from "playwright";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";
const base=process.env.QA_URL??"http://127.0.0.1:3000";
const paths=["/","/library","/graph","/paths","/lab","/resources","/about","/articles/recherche-binaire","/studio"];
const sizes=[{name:"mobile-small",width:320,height:740},{name:"mobile",width:390,height:844},{name:"tablet",width:768,height:1024},{name:"desktop",width:1440,height:900}];
const browser=await chromium.launch({headless:true});
const axe=await readFile("node_modules/axe-core/axe.min.js","utf8");
const results=[],failures=[];
await mkdir("qa-results",{recursive:true});
try{
 for(const size of sizes){
  const page=await browser.newPage({viewport:{width:size.width,height:size.height},reducedMotion:"reduce"});
  for(const path of paths){
   const errors=[];const handler=e=>errors.push(e.message);page.on("pageerror",handler);
   try{
    const response=await page.goto(base+path,{waitUntil:"networkidle",timeout:30000});
    assert.equal(response?.status(),200);
    await page.evaluate(()=>document.fonts.ready);
    const meta=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,title:document.title,h1:document.querySelectorAll("h1").length,description:document.querySelector('meta[name="description"]')?.getAttribute("content"),lang:document.documentElement.lang,canonical:document.querySelector('link[rel="canonical"]')?.getAttribute("href")}));
    assert.ok(meta.width<=meta.viewport+1,"Horizontal overflow: "+JSON.stringify(meta));
    assert.equal(meta.h1,1);assert.equal(meta.lang,"fr");assert.ok(meta.title);assert.ok(meta.description);
    await page.addScriptTag({content:axe});
    for(const theme of ["dark","light"]){
     await page.evaluate(t=>{document.documentElement.dataset.theme=t;},theme);
     const audit=await page.evaluate(async()=>await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}}));
     const violations=audit.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
     results.push({size:size.name,path,theme,...meta,violations});
     if(violations.length)failures.push({size:size.name,path,theme,violations});
    }
    if(errors.length)failures.push({size:size.name,path,errors});
    if(["/","/articles/recherche-binaire","/studio"].includes(path))await page.screenshot({path:"qa-results/"+size.name+"-"+(path==="/"?"home":path.replaceAll("/","-"))+".png",fullPage:true});
   }catch(e){failures.push({size:size.name,path,error:String(e)});}finally{page.off("pageerror",handler);}
  }
  await page.close();
 }
 const page=await browser.newPage();
 await page.goto(base+"/library?q=binaire");
 assert.ok(await page.locator('a[href="/articles/recherche-binaire"]').count());
 await page.goto(base+"/");
 await page.keyboard.press("Tab");
 assert.equal(await page.locator(":focus").getAttribute("href"),"#main");
 await page.locator(".theme-button").click();
 assert.equal(await page.locator("html").getAttribute("data-theme"),"light");
 await page.reload();assert.equal(await page.locator("html").getAttribute("data-theme"),"light");
 await page.goto(base+"/articles/recherche-binaire");
 assert.ok(await page.getByText("Sources et transparence",{exact:true}).isVisible());
 assert.ok(await page.getByText("CC BY-NC-SA 4.0",{exact:true}).isVisible());
 await page.setViewportSize({width:320,height:740});
 const scrollable=page.locator(".code-block pre").filter({visible:true});
 let testedScroll=false;
 for(const pre of await scrollable.all()){
  if(!await pre.evaluate(el=>el.scrollWidth>el.clientWidth+1))continue;
  assert.equal(await pre.getAttribute("tabindex"),"0");
  assert.ok(await pre.getAttribute("aria-label"));
  await pre.focus();
  assert.ok(await pre.evaluate(el=>document.activeElement===el));
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(el=>el.scrollLeft>0,await pre.elementHandle());
  testedScroll=true;
 }
 assert.ok(testedScroll,"Expected a horizontally scrollable code block at 320px");
 await page.setViewportSize({width:1440,height:900});
 await page.goto(base+"/graph");
 await page.getByRole("button",{name:"Agrandir le zoom"}).click();
 assert.ok(await page.getByRole("button",{name:"Réinitialiser le zoom"}).getByText("125%").count());
 // Explicitly exercise the mobile navigation instead of checking layout alone.
 for(const width of [320,390,768]){
  await page.setViewportSize({width,height:844});
  await page.goto(base+"/");
  const toggle=page.locator(".mobile-nav-toggle"),nav=page.locator("#primary-navigation");
  assert.ok(await toggle.isVisible());
  assert.equal(await toggle.getAttribute("aria-expanded"),"false");
  assert.equal(await nav.isVisible(),false);
  await toggle.focus();
  await page.keyboard.press("Enter");
  assert.equal(await toggle.getAttribute("aria-expanded"),"true");
  assert.ok(await nav.isVisible());
  assert.equal(await nav.getByRole("link").count(),6);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.addScriptTag({content:axe});
  for(const theme of ["dark","light"]){
   await page.evaluate(t=>{document.documentElement.dataset.theme=t;},theme);
   const audit=await page.evaluate(async()=>await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}}));
   assert.deepEqual(audit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[]);
  }
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").getAttribute("href"),"/library");
  await page.keyboard.press("Escape");
  assert.equal(await toggle.getAttribute("aria-expanded"),"false");
  assert.ok(await toggle.evaluate(el=>document.activeElement===el));
  await toggle.click();
  await nav.getByRole("link",{name:"Bibliothèque"}).click();
  await page.waitForURL("**/library");
  assert.equal(await nav.isVisible(),false);
  assert.equal(await nav.locator('a[href="/library"]').getAttribute("aria-current"),"page");
  await page.setViewportSize({width:1440,height:900});
  assert.equal(await toggle.isVisible(),false);
  assert.ok(await nav.isVisible());
 }
 await page.close();
}catch(e){failures.push({functional:String(e)});}finally{await browser.close();await writeFile("qa-results/browser.json",JSON.stringify({base,results,failures},null,2));}
console.log(JSON.stringify({checks:results.length,failures},null,2));if(failures.length)process.exitCode=1;
