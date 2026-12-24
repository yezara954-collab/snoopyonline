const root=self.registration.scope
const home=new URL('index.html',root).href
const version='snoopyonline-christmas-2026-2-'+root
async function fresh(){
 const page=await fetch(home,{cache:'no-store'})
 if(!page.ok||page.redirected||!page.headers.get('content-type')?.includes('text/html'))throw Error('Homepage unavailable')
 return page
}
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.put(home,await fresh())
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(root)||!['','index.html'].includes(r.url.slice(root.length).split('?')[0]))return
 const task=fresh().then(page=>{
  const copy=page.clone()
  return {page,stored:caches.open(version).then(c=>c.put(home,copy)).catch(()=>{})}
 }).catch(async()=>({page:await caches.match(home,{cacheName:version})||await caches.match(home)||Response.error()}))
 e.waitUntil(task.then(t=>t.stored))
 e.respondWith(task.then(t=>t.page))
}
