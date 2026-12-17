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
  const files=["guests/balloon.png","guests/bloom.png","guests/bounce.png","guests/cake.png","guests/duo.png","guests/face0.png","guests/face1.png","guests/face2.png","guests/face3.png","guests/face4.png","guests/face5.png","guests/face6.png","guests/face7.png","guests/face8.png","guests/flowers.png","guests/gift.png","guests/gold.png","guests/heart.png","guests/hug.png","guests/ink.png","guests/letter.png","guests/open.png","guests/pair.png","guests/pal.png","guests/peace.png","guests/read.png","guests/rest.png","guests/scratch.png","guests/seated.png","guests/skip.png","guests/spin.png","guests/star.png","guests/wave.png","assets/png/A01.png","assets/png/A02.png","assets/png/A04.png","assets/png/A05.png","assets/png/A06.png","assets/png/A07.png","assets/png/A08.png","assets/png/A09.png","assets/png/A10.png","assets/png/A14.png","assets/png/A15.png","assets/png/A16.png","assets/png/A17.png","assets/png/A18.png","assets/png/A20.png","assets/png/A21.png","assets/png/B01.png","assets/png/B03.png","assets/png/B04.png","assets/png/B05.png","assets/png/B06.png","assets/png/B07.png","assets/png/B08.png","assets/png/B09.png","assets/png/B10.png","assets/png/B12.png","assets/png/B13.png","assets/png/B14.png","assets/png/B15.png","assets/png/C01.png","assets/png/C02.png","assets/png/C03.png","assets/png/C04.png","assets/png/C05.png","assets/png/C06.png","assets/png/C07.png","assets/png/C08.png","assets/png/C10.png","assets/png/C11.png","assets/png/C13.png","assets/png/C14.png","assets/png/C15.png","assets/png/C16.png","assets/png/D01.png","assets/png/D03.png","assets/png/D04.png","assets/png/D07.png","assets/png/D08.png","assets/png/D09.png","assets/png/D10.png","assets/png/D11.png","assets/png/D12.png","assets/png/D13.png","assets/png/D14.png","assets/png/D15.png","assets/png/D16.png","assets/png/D17.png","assets/png/D18.png","assets/png/D19.png","assets/png/D20.png","assets/png/D21.png","assets/png/D22.png","assets/png/D23.png","assets/png/D25.png","assets/png/D26.png","assets/png/D27.png","assets/png/D28.png","assets/png/D29.png","assets/png/E00.png","assets/png/E01.png","assets/png/E02.png","assets/png/E03.png","assets/png/E04.png","assets/png/E05.png","assets/png/E06.png","assets/png/E07.png","assets/png/E08.png","assets/png/E09.png","assets/png/E10.png","poses/0body.png","poses/2body.png","poses/3body.png","poses/4body.png","poses/5body.png","apple.png","192.png","512.png","night-E10.svg","night-C07.svg","night-D27.svg","manifest.webmanifest","ink.woff","pencil.woff2"].slice()
  await Promise.all([0,1,2].map(async()=>{while(files.length){const f=files.shift();try{await remember(c,new URL(f,root).href)}catch{}}}))
 })())
}
