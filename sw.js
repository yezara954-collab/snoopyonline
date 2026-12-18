const root=self.registration.scope,version='snoopyonline-37p-3074789383-'+root
const homepage=new URL('index.html',root).href
const files=["intro.woff2","pencil.woff2","chars.woff2","fast/guests/envelopes.webp","apple.png","192.png","512.png","manifest.webmanifest","night-E10.svg","night-D27.svg","night-C07.svg","fast/poses/0body.webp","fast/poses/2body.webp","fast/poses/3body.webp","fast/poses/4body.webp","fast/poses/5body.webp","fast/guests/balloon.webp","fast/guests/bloom.webp","fast/guests/bounce.webp","fast/guests/cake.webp","fast/guests/duo.webp","fast/guests/face0.webp","fast/guests/face1.webp","fast/guests/face2.webp","fast/guests/face3.webp","fast/guests/face4.webp","fast/guests/face5.webp","fast/guests/face6.webp","fast/guests/face7.webp","fast/guests/face8.webp","fast/guests/flowers.webp","fast/guests/gift.webp","fast/guests/gold.webp","fast/guests/heart.webp","fast/guests/hug.webp","fast/guests/ink.webp","fast/guests/lamplight.webp","fast/guests/letter.webp","fast/guests/open.webp","fast/guests/pair.webp","fast/guests/pal.webp","fast/guests/peace.webp","fast/guests/read.webp","fast/guests/rest.webp","fast/guests/scratch.webp","fast/guests/seated.webp","fast/guests/sketchbook.webp","fast/guests/skip.webp","fast/guests/spin.webp","fast/guests/star.webp","fast/guests/wave.webp","fast/stickers/A01.webp","fast/stickers/A02.webp","fast/stickers/A04.webp","fast/stickers/A05.webp","fast/stickers/A06.webp","fast/stickers/A07.webp","fast/stickers/A08.webp","fast/stickers/A09.webp","fast/stickers/A10.webp","fast/stickers/A14.webp","fast/stickers/A15.webp","fast/stickers/A16.webp","fast/stickers/A17.webp","fast/stickers/A18.webp","fast/stickers/A20.webp","fast/stickers/A21.webp","fast/stickers/B01.webp","fast/stickers/B03.webp","fast/stickers/B04.webp","fast/stickers/B05.webp","fast/stickers/B06.webp","fast/stickers/B07.webp","fast/stickers/B08.webp","fast/stickers/B09.webp","fast/stickers/B10.webp","fast/stickers/B12.webp","fast/stickers/B13.webp","fast/stickers/B14.webp","fast/stickers/B15.webp","fast/stickers/C01.webp","fast/stickers/C02.webp","fast/stickers/C03.webp","fast/stickers/C04.webp","fast/stickers/C05.webp","fast/stickers/C06.webp","fast/stickers/C07.webp","fast/stickers/C08.webp","fast/stickers/C10.webp","fast/stickers/C11.webp","fast/stickers/C13.webp","fast/stickers/C14.webp","fast/stickers/C15.webp","fast/stickers/C16.webp","fast/stickers/D01.webp","fast/stickers/D03.webp","fast/stickers/D04.webp","fast/stickers/D07.webp","fast/stickers/D08.webp","fast/stickers/D09.webp","fast/stickers/D10.webp","fast/stickers/D11.webp","fast/stickers/D12.webp","fast/stickers/D13.webp","fast/stickers/D14.webp","fast/stickers/D15.webp","fast/stickers/D16.webp","fast/stickers/D17.webp","fast/stickers/D18.webp","fast/stickers/D19.webp","fast/stickers/D20.webp","fast/stickers/D21.webp","fast/stickers/D22.webp","fast/stickers/D23.webp","fast/stickers/D25.webp","fast/stickers/D26.webp","fast/stickers/D27.webp","fast/stickers/D28.webp","fast/stickers/D29.webp","fast/stickers/E00.webp","fast/stickers/E01.webp","fast/stickers/E02.webp","fast/stickers/E03.webp","fast/stickers/E04.webp","fast/stickers/E05.webp","fast/stickers/E06.webp","fast/stickers/E07.webp","fast/stickers/E08.webp","fast/stickers/E09.webp","fast/stickers/E10.webp"]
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
