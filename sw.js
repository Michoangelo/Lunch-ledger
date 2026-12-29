const CACHE="lunch-ledger-offline";
const KEY=new URL("index.html",self.registration.scope).href;
const keep=async res=>{const b=await res.clone().blob();const c=await caches.open(CACHE);await c.put(KEY,new Response(b,{status:200,headers:{"Content-Type":"text/html; charset=utf-8"}}))};
self.addEventListener("install",e=>{e.waitUntil(fetch(KEY,{cache:"reload"}).then(r=>{if(!r.ok)throw new Error("fetch failed");return keep(r)}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.mode!=="navigate"||r.method!=="GET")return;
 e.respondWith((async()=>{
  try{const res=await Promise.race([fetch(r.url,{cache:"no-cache",credentials:"same-origin"}),new Promise((_,j)=>setTimeout(()=>j(new Error("slow")),4000))]);
   if(res&&res.ok)e.waitUntil(keep(res));return res}
  catch(_){const c=await caches.open(CACHE);const hit=await c.match(KEY);return hit||Response.error()}
 })())});
