importScripts('stickers.js')
const cacheName='snoopyonline-room-v10-'+self.registration.scope
const files=['post.js','ink.woff','pencil.woff2','fonts.txt','party.js',...['ink','gold','heart','hug','peace','star','bloom'].map(k=>'guests/'+k+'.png'),'night-D27.svg','night-C07.svg','night-E10.svg','rig.js','snoopyonline-wallpaper.html',...['0body','2body','3body','4body','5body'].map(k=>'poses/'+k+'.png'),'./','index.html','room.css','room.js','region.js','stickers.js','lines.json','manifest.webmanifest','apple.png','192.png','512.png',...Object.keys(stickers).map(id=>'assets/png/'+id+'.png')]
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.delete('snoopyonline-room-v9').then(()=>self.clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cacheName).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}
