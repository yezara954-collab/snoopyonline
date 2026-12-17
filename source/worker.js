const root=self.registration.scope,version='snoopyonline-33p-'+root
const homepage=new URL('index.html',root).href
async function remember(c,url){
 const hit=await c.match(url)
 if(hit)return hit
 const res=await fetch(url)
 if(res.ok)await c.put(url,res.clone()).catch(()=>{})
 return res
}
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 const page=await fetch(homepage,{cache:'reload'})
 if(!page.ok)throw Error('Homepage unavailable')
 await c.put(homepage,page)
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==version&&key.startsWith('snoopyonline-')&&key.endsWith('-'+root))await caches.delete(key)
 await self.clients.claim()
})())
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(root))return
 const path=r.url.slice(root.length).split('?')[0]
 if(!path||path==='index.html'){
  e.respondWith((async()=>{
   const c=await caches.open(version)
   try{let page=await fetch(r,typeof AbortSignal.timeout==='function'?{signal:AbortSignal.timeout(4800)}:{});if(page.ok){await c.put(homepage,page.clone()).catch(()=>{});return page}return await c.match(homepage)||page}
   catch{return await c.match(homepage)||fetch(r)}
  })())
 }else if(/^(guests|assets|poses)\/|^(apple|192|512)\.png$|^night-.*\.svg$|^manifest\.webmanifest$|^snoopyonline-wallpaper\.html$|\.woff2?$/.test(path)){
  e.respondWith(caches.open(version).then(c=>remember(c,r.url)))
 }
}
self.onmessage=e=>{
 if(e.data!=='warm')return
 e.waitUntil((async()=>{
  const c=await caches.open(version)
  const files=FILES.slice()
  await Promise.all([0,1,2].map(async()=>{while(files.length){const f=files.shift();try{await remember(c,new URL(f,root).href)}catch{}}}))
 })())
}
