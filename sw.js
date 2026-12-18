const root=self.registration.scope,version='snoopyonline-37p-b7713c6e1d-'+root
const homepage=new URL('index.html',root).href
const files=["intro.woff2","pencil.woff2","chars.woff2","01/fast/guests/envelopes.webp","apple.png","192.png","512.png","manifest.webmanifest","night-E10.svg","night-D27.svg","night-C07.svg","01/fast/poses/0body.webp","01/fast/poses/2body.webp","01/fast/poses/3body.webp","01/fast/poses/4body.webp","01/fast/poses/5body.webp","01/fast/guests/balloon.webp","01/fast/guests/bloom.webp","01/fast/guests/bounce.webp","01/fast/guests/cake.webp","01/fast/guests/duo.webp","01/fast/guests/face0.webp","01/fast/guests/face1.webp","01/fast/guests/face2.webp","01/fast/guests/face3.webp","01/fast/guests/face4.webp","01/fast/guests/face5.webp","01/fast/guests/face6.webp","01/fast/guests/face7.webp","01/fast/guests/face8.webp","01/fast/guests/flowers.webp","01/fast/guests/gift.webp","01/fast/guests/gold.webp","01/fast/guests/heart.webp","01/fast/guests/hug.webp","01/fast/guests/ink.webp","01/fast/guests/lamplight.webp","01/fast/guests/letter.webp","01/fast/guests/open.webp","01/fast/guests/pair.webp","01/fast/guests/pal.webp","01/fast/guests/peace.webp","01/fast/guests/read.webp","01/fast/guests/rest.webp","01/fast/guests/scratch.webp","01/fast/guests/seated.webp","01/fast/guests/sketchbook.webp","01/fast/guests/skip.webp","01/fast/guests/spin.webp","01/fast/guests/star.webp","01/fast/guests/wave.webp","02/fast/stickers/A01.webp","02/fast/stickers/A02.webp","02/fast/stickers/A04.webp","02/fast/stickers/A05.webp","02/fast/stickers/A06.webp","02/fast/stickers/A07.webp","02/fast/stickers/A08.webp","02/fast/stickers/A09.webp","02/fast/stickers/A10.webp","02/fast/stickers/A14.webp","02/fast/stickers/A15.webp","02/fast/stickers/A16.webp","02/fast/stickers/A17.webp","02/fast/stickers/A18.webp","02/fast/stickers/A20.webp","02/fast/stickers/A21.webp","02/fast/stickers/B01.webp","02/fast/stickers/B03.webp","02/fast/stickers/B04.webp","02/fast/stickers/B05.webp","02/fast/stickers/B06.webp","02/fast/stickers/B07.webp","02/fast/stickers/B08.webp","02/fast/stickers/B09.webp","02/fast/stickers/B10.webp","02/fast/stickers/B12.webp","02/fast/stickers/B13.webp","02/fast/stickers/B14.webp","02/fast/stickers/B15.webp","02/fast/stickers/C01.webp","02/fast/stickers/C02.webp","02/fast/stickers/C03.webp","02/fast/stickers/C04.webp","02/fast/stickers/C05.webp","02/fast/stickers/C06.webp","02/fast/stickers/C07.webp","02/fast/stickers/C08.webp","02/fast/stickers/C10.webp","02/fast/stickers/C11.webp","02/fast/stickers/C13.webp","02/fast/stickers/C14.webp","02/fast/stickers/C15.webp","02/fast/stickers/C16.webp","02/fast/stickers/D01.webp","02/fast/stickers/D03.webp","02/fast/stickers/D04.webp","02/fast/stickers/D07.webp","02/fast/stickers/D08.webp","02/fast/stickers/D09.webp","02/fast/stickers/D10.webp","02/fast/stickers/D11.webp","02/fast/stickers/D12.webp","02/fast/stickers/D13.webp","02/fast/stickers/D14.webp","02/fast/stickers/D15.webp","02/fast/stickers/D16.webp","02/fast/stickers/D17.webp","02/fast/stickers/D18.webp","02/fast/stickers/D19.webp","02/fast/stickers/D20.webp","02/fast/stickers/D21.webp","02/fast/stickers/D22.webp","02/fast/stickers/D23.webp","02/fast/stickers/D25.webp","02/fast/stickers/D26.webp","02/fast/stickers/D27.webp","02/fast/stickers/D28.webp","02/fast/stickers/D29.webp","02/fast/stickers/E00.webp","02/fast/stickers/E01.webp","02/fast/stickers/E02.webp","02/fast/stickers/E03.webp","02/fast/stickers/E04.webp","02/fast/stickers/E05.webp","02/fast/stickers/E06.webp","02/fast/stickers/E07.webp","02/fast/stickers/E08.webp","02/fast/stickers/E09.webp","02/fast/stickers/E10.webp"]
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
