// Change the release number in both files for each new offline snapshot.
const scopeURL=self.registration.scope
const entryURL=new URL('index.html',scopeURL).href
const cacheID='snoopy-room-376-'+scopeURL
async function download(){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),45000)
 try{
  const response=await fetch(entryURL,{cache:'no-cache',signal:ctrl.signal})
  if(response.status!==200||response.redirected||!response.headers.get('content-type')?.includes('text/html'))throw Error('Invalid response')
  const html=await response.clone().text()
  if(!html.includes('<meta name="snoopy-release" content="3.7.6">')||!html.trimEnd().endsWith('<!-- snoopy-complete-376 -->'))throw Error('Incomplete or different build')
  return response
 }finally{clearTimeout(timeout)}
}
async function install(){
 const page=await download()
 const c=await caches.open(cacheID)
 await c.put(entryURL,page)
 await self.skipWaiting()
}
self.addEventListener('install',event=>event.waitUntil(install()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET'||r.mode!=='navigate'||!r.url.startsWith(scopeURL))return
 if(!['','index.html'].includes(r.url.slice(scopeURL.length).split('?')[0]))return
 event.respondWith((async()=>{
  try{
   const hit=await caches.match(entryURL,{cacheName:cacheID})
   if(hit)return hit
  }catch{}
  try{
   const response=await download()
   try{await (await caches.open(cacheID)).put(entryURL,response.clone())}catch{}
   return response
  }catch{
   try{const old=await caches.match(entryURL);if(old)return old}catch{}
   return fetch(r)
  }
 })())
})

self.addEventListener('message',event=>{
 if(event.data!=='room-version'||!event.ports[0])return
 event.waitUntil(caches.match(entryURL,{cacheName:cacheID}).then(page=>{
  event.ports[0].postMessage({version:'3.7.6',cached:!!page})
 }))
})
