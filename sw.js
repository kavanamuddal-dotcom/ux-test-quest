/* UX Test Quest service worker: makes the whole game work offline.
   Same-origin files: network-first, revalidated with the server every time (so a new
   deploy shows up on the next load), cache fallback offline. Google Fonts: cache-first. */
const VERSION="uxq-__BUILD__", FONTS="uxq-fonts";
const ASSETS=["./","index.html","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","css/app.css",
 "js/data.js","js/content-pro.js","js/content-ui.js","js/content-platform.js","js/content-figma.js","js/notes.js","js/content-ux.js",
 "js/diagrams.js","js/glossary.js","js/content-testing.js","js/content-consistency.js","js/content-beginner.js","js/content-psych.js","js/content-onboard.js","js/content-search.js","js/db.js","js/engine.js","js/views.js","js/hunt.js","js/quiz.js","js/sim.js","js/ai.js"];

self.addEventListener("install",e=>{ e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });

function withTimeout(p,ms){ return new Promise((res,rej)=>{ const t=setTimeout(()=>rej(new Error("timeout")),ms); p.then(v=>{clearTimeout(t);res(v);},e=>{clearTimeout(t);rej(e);}); }); }

self.addEventListener("fetch",e=>{
  const req=e.request; if(req.method!=="GET") return;
  const url=new URL(req.url);
  if(url.origin===self.location.origin){
    e.respondWith((async()=>{
      const cache=await caches.open(VERSION);
      try{
        const res=await withTimeout(fetch(req,{cache:"no-cache"}),5000);
        if(res.ok) cache.put(req,res.clone());
        return res;
      }catch(_){
        return (await cache.match(req,{ignoreSearch:true}))||(req.mode==="navigate"?await cache.match("index.html"):undefined)||Response.error();
      }
    })());
  } else if(url.hostname==="fonts.googleapis.com"||url.hostname==="fonts.gstatic.com"){
    e.respondWith((async()=>{
      const cache=await caches.open(FONTS), hit=await cache.match(req);
      if(hit) return hit;
      try{ const res=await fetch(req); cache.put(req,res.clone()); return res; }catch(_){ return Response.error(); }
    })());
  }
});
