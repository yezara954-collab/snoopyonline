const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),data=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64')
function images(dir){return Object.fromEntries(fs.readdirSync(dir).filter(f=>f.endsWith('.png')).map(f=>[f.slice(0,-4),data(dir+'/'+f)]))}
const poses=images('poses'),pictures=images('assets/png')
const rig='window.poseData='+JSON.stringify(poses)+';'+read('rig.js')
const template=read('source/wall.html').replace('<script src="stickers.js"></script>','')
let wall=template.replace('<script src="rig.js"></script>',()=>'<script>window.wallPics='+JSON.stringify(pictures)+';'+rig+'</script>')
fs.writeFileSync('snoopyonline-wallpaper.html',wall)
const vectors=Object.fromEntries(['D27','C07','E10'].map(id=>[id,'data:image/svg+xml;base64,'+fs.readFileSync('night-'+id+'.svg').toString('base64')]))
let script='window.guests='+JSON.stringify(images('guests'))+';window.nightData='+JSON.stringify(vectors)+';const pictures='+JSON.stringify(pictures)+';window.inlineLines='+read('lines.json')+';'+read('stickers.js')+';'+read('region.js')+';'+rig+';'+read('party.js')+';'+read('heart.js')+';'+read('room.js').replace("img=id=>'assets/png/'+id+'.png'","img=id=>pictures[id]").replace("if('serviceWorker' in navigator","if(!window.inlineLines&&'serviceWorker' in navigator")
script+=';'+read('post.js')
script+=';document.getElementById("export").href=URL.createObjectURL(new Blob(['+JSON.stringify(template).replaceAll('</script>','<\\/script>')+'.replace(\'<script src="rig.js"><\\/script>\',()=>\'<script>window.wallPics=\'+JSON.stringify(pictures)+\';window.poseData=\'+JSON.stringify(window.poseData)+\';\'+makeRig.toString()+\'<\\/script>\')],{type:"text/html"}))'
new Function(script)
let html=read('source/page.html').replace('<link rel="manifest" href="manifest.webmanifest">','').replaceAll('apple.png',data('apple.png')).replace('<link rel="stylesheet" href="room.css">',()=>'<style>'+read('room.css').replace('ink.woff','data:font/woff;base64,'+fs.readFileSync('ink.woff').toString('base64')).replace('pencil.woff2','data:font/woff2;base64,'+fs.readFileSync('pencil.woff2').toString('base64'))+'/*'+read('fonts.txt')+'*/'+'</style>').replace(/<script src=.*<\/script>/,()=>'<script>'+script+'</script>')
fs.writeFileSync('offline.html',html)
