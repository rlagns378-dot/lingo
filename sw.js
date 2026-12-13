// 오프라인 지원: 먼저 네트워크에서 받아 캐시에 저장하고, 연결이 없으면 캐시에서 꺼냄(새 버전이 항상 우선)
const C='lingo-v10';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html',{ignoreSearch:true}))))});
