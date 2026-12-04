'use strict';
const CACHE='ww-premium-a15-1-shell-v1',PAGE=new URL('./premium-a15-1.html',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(PAGE,{cache:'reload'})))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ww-premium-a15-1-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||e.request.mode!=='navigate'||u.origin!==self.location.origin||u.pathname!==new URL(PAGE).pathname)return;
 e.respondWith(fetch(e.request).then(async res=>{if(res.ok){const cache=await caches.open(CACHE);await cache.put(PAGE,res.clone())}return res}).catch(async()=>{const cached=await caches.match(PAGE,{cacheName:CACHE});return cached||new Response('A15.1: 인터넷 연결 후 다시 열어 주세요.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}));
});