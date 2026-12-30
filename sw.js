const bucket='study-pocket-v1',root=self.registration.scope
const bank=new URL('practice-v1.bin',root).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(bucket)
 const html=await fetch(root,{cache:'reload'})
 if(!html.ok||!(await html.clone().text()).includes('id="currentD"'))throw Error('Release not available')
 await c.add(new Request(bank,{cache:'reload'}))
 await c.put(root,html)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(root))return
 const doc=u.pathname===new URL(root).pathname||u.pathname===new URL(root).pathname+'index.html'
 if(!doc&&!u.pathname.endsWith('.bin'))return
 e.respondWith((async()=>{
 const c=await caches.open(bucket),url=doc?root:u.pathname
 const old=await c.match(url)
 if(old)return old
 const r=await fetch(e.request)
 if(r.ok)await c.put(url,r.clone())
 return r
 })())
})
