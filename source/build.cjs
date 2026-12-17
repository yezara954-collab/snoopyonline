const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
const testing=false
const source=read('source/page.html')
const lab=""
const banner=""
const labStyle=""
const isolate=s=>s
const lines=read('lines.json').replaceAll('<','\\u003c')
const extra='window.inlineLines='+lines+';window.poseData={"0body":"data:image/png;base64,'+fs.readFileSync('poses/0body.png').toString('base64')+'"};'
const js=extra+['stickers','region','rig','party','heart','room','post'].map(n=>read(n+'.js')).join('\n;\n')+'\n;'+lab
new Function(js)
const html=source.replace('<h2>房间里的小事</h2>','<h2>房间里的小事</h2>'+banner).replace('<link rel="stylesheet" href="room.css">',()=>'<style>'+read('room.css')+labStyle+'</style>').replace(/<script src=.*<\/script>/,()=>'<script>'+isolate(js)+'</script>')

fs.writeFileSync('index.html',html)
const files=['guests','assets/png','poses'].flatMap(dir=>fs.readdirSync(dir).filter(f=>f.endsWith('png')).map(f=>dir+'/'+f)).concat(['apple.png','192.png','512.png','night-E10.svg','night-C07.svg','night-D27.svg','manifest.webmanifest','ink.woff','pencil.woff2'])
fs.writeFileSync('sw.js',read('source/worker.js').replace('FILES',JSON.stringify(files)).replace('33p-',testing?'33lab-':'33p-'))
