const C="homefit-v15",F=["./","index.html","manifest.json","logo.svg","tw.css","icon.svg","apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// network first so your edits show up; cache is the offline fallback
self.addEventListener("fetch",e=>{if(e.request.method!="GET"||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
