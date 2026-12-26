const CACHE="lwe-trial-011";
const VERSIONED=["manifest.webmanifest","vendor/leaflet/leaflet.css","style.css","cameras.js","japan.js","app.js","weather.js","vendor/leaflet/leaflet.js","world-data.js","map-locations.js","map.js","firebase-config.js","sync.js"].map(x=>"./"+x+"?v=110");
const ASSETS=["./","./index.html","./index_v101.html","./index_v110.html","./icon-192.png","./icon-512.png",...VERSIONED];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(x=>new Request(x,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("lwe-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(fetch(e.request,{cache:"no-store"}).catch(async()=>{const c=await caches.open(CACHE);if(e.request.mode==="navigate"){const u=new URL(e.request.url);if(u.pathname.endsWith("/index_v110.html"))return await c.match("./index_v110.html")||Response.error();if(u.pathname.endsWith("/index_v101.html"))return await c.match("./index_v101.html")||Response.error();if(u.pathname.endsWith("/index.html")||u.pathname.endsWith("/"))return await c.match("./index.html")||Response.error()}return await c.match(e.request)||Response.error()}));
});
