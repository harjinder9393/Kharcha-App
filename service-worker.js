const CACHE_NAME="mere-kharche-pwa-v3";
const FILES=["./","./index.html","./manifest.json","./icon-192.svg","./icon-512.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("mere-kharche-pwa-")&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
if(e.request.mode==="navigate"){e.respondWith(fetch(e.request,{cache:"no-store"}).then(async r=>{if(r.ok){const c=await caches.open(CACHE_NAME);await c.put("./index.html",r.clone());}return r;}).catch(()=>caches.match("./index.html")));return;}
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});