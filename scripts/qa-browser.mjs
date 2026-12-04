import {chromium} from "playwright";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import assert from "node:assert/strict";
const base=process.env.QA_URL??"http://127.0.0.1:3000";
const paths=["/","/library","/graph","/paths","/lab","/resources","/about","/articles/recherche-binaire","/articles/entrainement-algorithmique-csharp","/studio"];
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
    const badLinks=await page.evaluate(()=>Array.from(document.querySelectorAll("a[href]")).filter(a=>/^https?:$/.test(a.protocol)&&a.origin!==location.origin&&a.origin!=="https://yakedev.vercel.app"&&(a.target!=="_blank"||!a.relList.contains("noopener")||!a.relList.contains("noreferrer"))).map(a=>a.href));
    assert.deepEqual(badLinks,[],"External links must open safely in a new tab");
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
 const expectedOrder=["/articles/logique-booleenne-additionneurs","/articles/entrainement-algorithmique-csharp","/articles/recherche-binaire"];
 for(const route of ["/","/library","/library?level=Fondamental"]){
  await page.goto(base+route);
  const links=await page.locator("a.article-card").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("href")));
  if(route==="/"){const known=links.filter(h=>expectedOrder.includes(h));assert.deepEqual(known,expectedOrder.filter(h=>known.includes(h)));}
  else {assert.deepEqual(links.filter(h=>expectedOrder.includes(h)),expectedOrder);}
 }
 const rss=await page.request.get(base+"/rss.xml");
 assert.ok(rss.ok());const xml=await rss.text();
 assert.ok(xml.indexOf(expectedOrder[0])>=0 && xml.indexOf(expectedOrder[0])<xml.indexOf(expectedOrder[1]) && xml.indexOf(expectedOrder[1])<xml.indexOf(expectedOrder[2]),"RSS should follow publication order");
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
 assert.ok(await page.getByRole("link",{name:/^CC BY-NC-SA 4\.0/}).isVisible());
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
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+"/");
 const burger=page.locator(".nav-toggle");
 await burger.click();
 assert.equal(await burger.getAttribute("aria-expanded"),"true");
 await page.keyboard.press("Escape");
 assert.equal(await burger.getAttribute("aria-expanded"),"false");
 await page.goto(base+"/articles/recherche-binaire");
 await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight/2));
 await page.waitForFunction(()=>Number(document.querySelector(".reading-motion")?.style.getPropertyValue("--reading-progress"))>0);
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  await page.setViewportSize(viewport);
  await page.goto(base+"/articles/entrainement-algorithmique-csharp");
  await page.emulateMedia({reducedMotion:"reduce"});
  const external=page.locator(".prose a[href^=\"https://\"]").first();
  assert.equal(await external.getAttribute("target"),"_blank");
  const internal=page.locator(".prose a[href=\"/articles/recherche-binaire\"]");
  assert.equal(await internal.getAttribute("target"),null);
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight/3));
  await page.waitForFunction(()=>scrollY>100&&Math.abs(document.querySelector(".site-header").getBoundingClientRect().top)<2);
  const toc=page.locator(".toc");if(viewport.width>960)assert.ok(await toc.evaluate(el=>el.getBoundingClientRect().top>=document.querySelector(".site-header").getBoundingClientRect().bottom));
 }
 await page.close();

 // Observe the actual canvas projection, not just pointer events.
 const neural=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
 await neural.addInitScript(()=>{
  const moveTo=CanvasRenderingContext2D.prototype.moveTo;
  CanvasRenderingContext2D.prototype.moveTo=function(x,y){
   if(this.canvas.closest(".hero-diagram") && Math.abs(y-this.canvas.clientHeight*0.06)<0.5){
    window.__neuralCenter=x/this.canvas.clientWidth;
   }
   return moveTo.call(this,x,y);
  };
 });
 await neural.goto(base+"/",{waitUntil:"networkidle"});
 const hero=neural.locator(".hero");
 const bounds=await hero.boundingBox();
 assert.ok(bounds);
 await neural.waitForFunction(()=>Number.isFinite(window.__neuralCenter));
 await neural.mouse.move(bounds.x+bounds.width*0.08,bounds.y+bounds.height*0.4);
 await neural.waitForFunction(()=>window.__neuralCenter<0.48);
 await neural.mouse.move(bounds.x+bounds.width*0.92,bounds.y+bounds.height*0.4);
 await neural.waitForFunction(()=>window.__neuralCenter>0.52);
 await neural.waitForFunction(()=>window.__neuralCenter>0.54);
 const beforeReturn=await neural.evaluate(()=>window.__neuralCenter-0.5);
 await neural.mouse.move(0,0);
 await neural.waitForTimeout(350);
 const earlyReturn=await neural.evaluate(()=>window.__neuralCenter-0.5);
 assert.ok(earlyReturn>beforeReturn*0.65,"Return should ease in gently, not snap back");
 await neural.waitForFunction(()=>Math.abs(window.__neuralCenter-0.5)<0.005);
 const pause=neural.getByRole("button",{name:"Mettre l’animation en pause"});
 await pause.click();
 const neuralCanvas=neural.locator(".hero-diagram canvas");
 const still=await neuralCanvas.evaluate(c=>c.toDataURL());
 await neural.mouse.move(bounds.x+bounds.width*0.9,bounds.y+bounds.height*0.4);
 await neural.waitForTimeout(350);
 assert.equal(await neuralCanvas.evaluate(c=>c.toDataURL()),still,"Pause should freeze the projection");
 await neural.getByRole("button",{name:"Reprendre l’animation"}).click();
 await neural.emulateMedia({reducedMotion:"reduce"});
 // Wait for the actual React/media-query handler, not a center value left over from the previous paused frame.
 await neural.waitForFunction(()=>{const button=document.querySelector(".hero-diagram button");return !!button && getComputedStyle(button).visibility==="hidden" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;});
 await neural.evaluate(async()=>{await document.fonts.ready;await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});
 await neural.waitForFunction(()=>Math.abs(window.__neuralCenter-0.5)<0.005);
 const reducedFrame=await neuralCanvas.evaluate(c=>c.toDataURL());
 await neural.mouse.move(bounds.x+bounds.width*0.1,bounds.y+bounds.height*0.3);
 await neural.waitForTimeout(350);
 assert.equal(await neuralCanvas.evaluate(c=>c.toDataURL()),reducedFrame,"Reduced motion should remain static");
 await neural.screenshot({path:"qa-results/neural-core-desktop.png"});
 await neural.close();

 // Real touch input on an emulated mobile device, including horizontal drag.
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:"no-preference"});
 await mobile.addInitScript(()=>{
  const moveTo=CanvasRenderingContext2D.prototype.moveTo;
  CanvasRenderingContext2D.prototype.moveTo=function(x,y){
   if(this.canvas.closest(".hero-diagram") && Math.abs(y-this.canvas.clientHeight*0.06)<0.5){
    window.__neuralCenter=x/this.canvas.clientWidth;
   }
   return moveTo.call(this,x,y);
  };
 });
 await mobile.goto(base+"/",{waitUntil:"networkidle"});
 const mobileCanvas=mobile.locator(".hero-diagram canvas");
 await mobileCanvas.scrollIntoViewIfNeeded();
 await mobile.waitForFunction(()=>Number.isFinite(window.__neuralCenter));
 assert.ok((await mobileCanvas.evaluate(c=>getComputedStyle(c).touchAction)).includes("pan-y"));
 const mb=await mobileCanvas.boundingBox();
 assert.ok(mb);
 const my=mb.y+mb.height*0.5;
 await mobile.touchscreen.tap(mb.x+mb.width*0.15,my);
 await mobile.waitForFunction(()=>window.__neuralCenter<0.48);
 await mobile.waitForFunction(()=>Math.abs(window.__neuralCenter-0.5)<0.005);
 const cdp=await mobile.context().newCDPSession(mobile);
 const point=x=>({x,y:my,id:1});
 await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point(mb.x+mb.width*0.15)]});
 await mobile.waitForFunction(()=>window.__neuralCenter<0.48);
 for(const fraction of [0.3,0.5,0.7,0.85]){
  await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[point(mb.x+mb.width*fraction)]});
 }
 await mobile.waitForFunction(()=>window.__neuralCenter>0.52);
 await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 await mobile.waitForTimeout(650);
 assert.ok(await mobile.evaluate(()=>window.__neuralCenter>0.515),"Touch release should return gradually");
 await mobile.waitForFunction(()=>Math.abs(window.__neuralCenter-0.5)<0.005);
 await mobile.close();
}catch(e){failures.push({functional:String(e)});}finally{await browser.close();await writeFile("qa-results/browser.json",JSON.stringify({base,results,failures},null,2));}
console.log(JSON.stringify({checks:results.length,failures},null,2));if(failures.length)process.exitCode=1;
