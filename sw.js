// Erst Netz, sonst Zwischenspeicher: Verbesserungen kommen sofort an, ohne Internet laeuft Gespieltes weiter.
const N='raumstation-202612291610';
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();caches.open(N).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
