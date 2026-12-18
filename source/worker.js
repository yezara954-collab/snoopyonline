const root=self.registration.scope,version='snoopyonline-37p-'+root
const homepage=new URL('index.html',root).href
const files=FILES
const assets=new Set([...files,'snoopyonline-wallpaper.html'].map(f=>new URL(f,root).href))
const pending=new Map()
// Share in-flight fetches. A slow cache write never holds up the visible image.
function download(cache,url,priority){
 if(pending.has(url))return pending.get(url)
 const response=fetch(url,{priority})
 const stored=response.then(res=>{
  if(!res.ok||res.redirected||res.type==='opaque')return
  if(!url.endsWith('.html')&&res.headers.get('content-type')?.includes('text/html'))return
  return cache.put(url,res.clone()).catch(()=>{})
 }).finally(()=>pending.delete(url))
 const task={response,stored}
 pending.set(url,task)
 return task
}
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 const page=await fetch(root,{cache:'no-cache',priority:'low'})
 if(!page.ok||page.redirected)throw Error('Homepage unavailable')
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
 // The worker URL stays stable. Changes to the built page change the worker
 // digest, triggering a fresh install without blocking a returning visitor.
 const url=(!path||path==='index.html')?homepage:r.url
 if(url!==homepage&&!assets.has(url))return
 const lookup=caches.open(version).then(async c=>{
  const hit=await c.match(url)
  return hit?{response:hit}:download(c,url,'auto')
 })
 e.waitUntil(lookup.then(task=>task.stored).catch(()=>{}))
 e.respondWith(lookup.then(async task=>task.stored?(await task.response).clone():task.response))
}
let warming
async function warm(){
 const c=await caches.open(version)
 const hits=new Set((await c.keys()).map(r=>r.url))
 for(const f of files){
  const url=new URL(f,root).href
  if(hits.has(url)||await c.match(url))continue
  if(self.navigator.connection?.saveData||self.navigator.onLine===false)break
  try{await download(c,url,'low').stored}catch{break}
 }
}
self.onmessage=e=>{
 if(e.data!=='warm')return
 warming ||= warm().finally(()=>{warming=null})
 e.waitUntil(warming)
}
