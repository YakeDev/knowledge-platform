import assert from "node:assert/strict";
const base=process.env.QA_URL??"http://127.0.0.1:3000";
const get=(path,options={})=>fetch(base+path,{redirect:"manual",...options});
for(const path of ["/","/library","/graph","/paths","/lab","/resources","/about","/articles/recherche-binaire","/robots.txt","/sitemap.xml","/rss.xml","/studio"]){const r=await get(path);assert.equal(r.status,200,path);console.log(path,r.status);}
const article=await get("/articles/recherche-binaire");const html=await article.text();
assert.ok(html.includes("Sources et transparence"));assert.ok(html.includes("CC BY-NC-SA 4.0"));assert.ok(html.includes('rel="canonical"'));
for(const path of ["/sitemap.xml","/rss.xml"]){const r=await get(path);const text=await r.text();assert.ok(text.includes("/articles/recherche-binaire"));assert.ok(!text.includes("/studio"));}
const studio=await get("/studio");assert.ok(studio.headers.get("x-robots-tag")?.includes("noindex"));assert.ok(studio.headers.get("cache-control")?.includes("no-store"));
for(const method of ["GET","POST"]){const r=await get("/api/studio/articles",{method,...(method==="POST"?{headers:{"content-type":"application/json",origin:"https://example.invalid"},body:"{}"}:{})});assert.equal(r.status,401);}
const logout=await get("/api/studio/logout",{method:"POST",headers:{origin:"https://example.invalid"}});assert.equal(logout.status,403);
const bogus=await get("/api/studio/articles",{headers:{cookie:"__Host-yakedev-studio=invalid"}});assert.equal(bogus.status,401);
for(const header of ["x-content-type-options","x-frame-options","content-security-policy","referrer-policy","permissions-policy"])assert.ok(article.headers.get(header),header);
assert.equal((await get("/articles/nonexistent-qa-slug")).status,404);
console.log("HTTP / SEO / anonymous Studio checks passed");
