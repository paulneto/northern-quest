const C="nq-1",F=["./","index.html","manifest.json","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("nq-")&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* newest version when online, saved copy when not */
self.addEventListener("fetch",e=>{if(e.request.method!="GET"||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
