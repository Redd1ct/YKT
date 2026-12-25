const CACHE='yakit-pwa-v1';
const SHELL=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const EXCEL='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(SHELL);try{await c.add(new Request(EXCEL,{mode:'cors'}));}catch(_){} }).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin && u.href!==EXCEL)return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);if(e.request.mode==='navigate'){try{const r=await fetch(e.request);if(r.ok)await c.put('./index.html',r.clone());return r;}catch(_){return await c.match('./index.html');}}
 const hit=await c.match(e.request,{ignoreVary:true});if(hit)return hit;const r=await fetch(e.request);if(r.ok||r.type==='opaque')await c.put(e.request,r.clone());return r;})());});