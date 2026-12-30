const bucket='study-pocket-v1',root=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(bucket).then(c=>c.add(root))))
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!u.href.startsWith(root)||e.request.method!=='GET'||!(u.pathname===new URL(root).pathname||u.pathname.endsWith('.bin')))return;
e.respondWith(caches.open(bucket).then(async c=>{const path=u.pathname;const old=await c.match(path);if(old)return old;let r=await fetch(e.request);if(r.ok)await c.put(path,r.clone());return r}))})