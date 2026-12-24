// Mở được khi mất mạng: ưu tiên bản mới trên mạng, không có thì dùng bản đã lưu.
const C='so-suc-khoe';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','store.js','manifest.webmanifest','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
