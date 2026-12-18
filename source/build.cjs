const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
const testing=false
const source=read('source/page.html')
const lab=""
const banner=""
const labStyle=""
const isolate=s=>s
const data=file=>'data:image/webp;base64,'+fs.readFileSync(file).toString('base64')
const all=JSON.parse(read('lines.json'))
const welcome=all.filter(l=>['welcomeMail','friendsMail'].includes(l.scene))
const safe=v=>JSON.stringify(v).replaceAll('<','\\u003c')
// A real first frame followed by an independent, immediately usable mailbox.
// Keep the longer dialogue collection after these two rendering boundaries.
const first='<img id="starter" fetchpriority="high" width="161" height="271" alt="正面坐着的 Snoopy" src="'+data('fast/poses/0body.webp')+'">'
const opening='window.coverPreview='+safe(data('fast/mail.webp'))+';window.welcomeLines='+safe(welcome)+';'+read('boot.js')+';'+read('post.js')+';window.presentWelcome();window.welcomeStarted=true;'
const js='window.inlineLines='+safe(all)+';'+['stickers','region','rig','party','heart','room'].map(n=>read(n+'.js')).join('\n;\n')+'\n;'+lab
new Function(opening+';'+js)
const html=source.replace('<h2>房间里的小事</h2>','<h2>房间里的小事</h2>'+banner)
 .replace('<link rel="stylesheet" href="room.css">',()=>'<style>'+read('room.css')+labStyle+'</style>')
 .replace('<canvas hidden id="rig"',()=>first+'<canvas hidden id="rig"')
 .replace(/<script src=.*<\/script>/,()=>'<script>'+isolate(opening)+'</script>\n<script>'+isolate(js)+'</script>')

fs.writeFileSync('index.html',html)
const files=['intro.woff2','pencil.woff2','chars.woff2','fast/guests/envelopes.webp','apple.png','192.png','512.png','manifest.webmanifest','night-E10.svg','night-D27.svg','night-C07.svg',
 ...['fast/poses','fast/guests','fast/stickers'].flatMap(dir=>fs.readdirSync(dir).filter(f=>f.endsWith('.webp')).map(f=>dir+'/'+f))]
const hash=require("crypto").createHash("sha256").update(html)
for(const file of files)hash.update(fs.readFileSync(file))
const id=hash.digest("hex").slice(0,10)
fs.writeFileSync('sw.js',read('source/worker.js').replace('FILES',JSON.stringify([...new Set(files)])).replace('37p-',(testing?'37lab-':'37p-')+id+'-'))
