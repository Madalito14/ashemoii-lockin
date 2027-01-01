const CACHE='ashemoii-shell-v2.5';
const ROOT=new URL('./',self.location.href).href;
const assets=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ashemoii-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return;
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error('offline');return r}).catch(()=>caches.match(ROOT)));
  return;
 }
 if(assets.includes(e.request.url))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
