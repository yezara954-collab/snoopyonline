'use strict';
function inkNote(box,line,theme,letter=false){
 box.replaceChildren()
 let seed=line.id*997
 const jitter=()=>((seed=seed*16807%2147483647)/2147483647)
 box.className='paper '+theme
 function write(txt,cls){
  const row=document.createElement('span')
  row.className=cls;row.setAttribute('aria-label',txt)
  const tokens=cls==='english'?txt.split(/(\s+)/):txt.match(/[“‘《（「]*[^“‘《（「][，。！、？…：；”’》）」]*|./gu)||[]
  tokens.forEach((t,i)=>{
   if(!t.trim()||/^[，。！、？…]/.test(t)){row.append(t);return}
   const ch=document.createElement('span')
   ch.textContent=t
   ch.style.transform='translateY('+(jitter()*2.3-1.15)+'px) rotate('+(jitter()*6-3)+'deg)'
   if(line.scene==='pencilMail'||(line.scene==='friendsMail'&&cls.includes('beagle'))){
    ch.style.transform='translateY('+(jitter()*4.4-2.2)+'px) rotate('+(jitter()*13-6.5)+'deg) scale('+(0.91+jitter()*.18)+')'
    ch.style.color=jitter()>.5?'#312f2b':'#41403c'
   }
   row.append(ch)
  })
  box.append(row)
 }
 const author=line.scene==='authorLetter'||line.scene==='welcomeMail',pencil=line.scene==='pencilMail'
 if(line.scene==='friendsMail'){
  let dog=false
  for(const part of line.zh.split('\n').filter(Boolean)){
   if(part==='嗨。')dog=true
   if(part.startsWith('附言'))dog=false
   write(part,'chinese'+(dog?' beagle':''))
  }
 }else if(author||pencil){
  const body=line.scene==='welcomeMail'?line.zh.replace(/下面轮到我来说！|我的黑暗时光！|身影。/g,t=>t+'\n'):pencil?line.zh:line.zh.replace(/心气了。|裸考考研。|怎么走，/g,t=>t+'\n')
  body.split('\n').filter(Boolean).forEach(part=>write(part,'chinese'))
 }else{
 if(letter)write('亲爱的朋友，','salute')
 write(line.zh,'chinese')
 if(letter)write('Dear friend,','english')
 write(line.en,'english')
 }
 const sign=document.createElement('span')
 sign.className='signed'
 sign.innerHTML='<span>Charlie Brown <em>查理·布朗</em></span><svg role="img" aria-label="史努比的爪印" viewBox="0 0 64 62"><ellipse cx="10" cy="26" rx="6" ry="9" transform="rotate(-25 10 26)"/><ellipse cx="24" cy="14" rx="7" ry="10"/><ellipse cx="41" cy="14" rx="7" ry="10" transform="rotate(13 41 14)"/><ellipse cx="55" cy="27" rx="6" ry="9" transform="rotate(24 55 27)"/><path d="M16 38Q31 12 47 37C62 54 48 61 37 56Q32 54 25 57C11 61 4 51 16 38Z"/><path d="M17 46l4 -4m5 -9l2 -2m11 18h2m-16 -38v4m16 24h2m-16 13h3" stroke="#fff9eb" stroke-width="1.6"/></svg>'
 if(author)sign.firstElementChild.innerHTML=line.scene==='welcomeMail'?'<em>作者</em>':'<em>作者 · 写于22岁</em>'
 if(line.scene==='friendsMail')sign.firstElementChild.innerHTML='<em>查理·布朗 和 史努比</em>'
 if(pencil)sign.firstElementChild.innerHTML='<em>你的朋友，史努比</em>'
 box.append(sign)
}
function baseMood(text){
 const map={joy:'joy',dayWin:'joy',smallWin:'joy',relief:'relief',fear:'worry',anxious:'worry',nightThoughts:'worry',loss:'loss',unanswered:'lonely',lonely:'lonely',anger:'anger',criticism:'blame',setback:'blame',blame:'blame',tired:'tired',hungry:'tired',rain:'sad',empty:'sad',sad:'sad',hug:'sad',heavy:'sad'}
 let mood='',afterTurn=false
 const parts=text.toLowerCase().normalize('NFKC').split(/(但是|可是|然而|不过|但(?!愿)|却|现在|其实|反而|\bbut\b|\bnow\b)|[，,。！!?？；;\n]/)
 for(const part of parts){
  if(!part)continue
  if(/^(但是|可是|然而|不过|但|却|现在|其实|反而|but|now)$/.test(part)){afterTurn=true;continue}
  let s=normalize(part)
  if(!s)continue
  s=s.replace(/不再不开心|没有不开心|没什么不开心|不开心过去了|不再生气|不再害怕|不再孤单|不再焦虑|不再难过|不难过了|没那么难过了|不害怕了|不生气了|不孤单了|不焦虑了|不累了|没那么累了|不那么累了|不紧张了|不担心了|没那么害怕了|没那么焦虑了|好多了|好些了|放下了|松了?一?口气|轻松多了|终于安心|如释重负|feelbetter|nolongersad|notsadanymore|relieved/g,'释然')
  .replace(/别担心我|不想让你担心|不要为我担心|不必担心|不用担心|不是我的错|不怪我|不怪自己|不开心的事都过去了|祝你.{0,4}(开心|快乐)|希望你.{0,3}开心|happybirthday/g,'')
  if(!s)continue
  let k=''
  if(/开心不起来|一点都高兴不起来|一点也高兴不起来|一点都笑不出来|不想假装|没什么好开心|难以开心|开心个鬼|开心个屁|哪儿开心|开心才怪|开心什么|高兴不起来|不(?:算|是|大|很|太|怎么|那么|是很|是特别)?(开心|高兴|幸福|快乐)|一点也?不快乐|没(?:有|多|那么|有多|有很|有那么|觉得)?(开心|高兴)|假装.{0,4}(没事|开心|快乐)|装作开心|强颜欢笑|笑不出来|不想笑|心情.{0,3}(不好|糟|差)|不太好|低潮|糟透|糟糕|丧死|好丧|很丧|好难熬|一团糟|心情糟透了|好糟|不舒服|心里难受|不顺|心里堵|郁郁|心情一般般|nothappy|notveryhappy|unhappy|pretend.*happy|feeldown/.test(s))k='sad'
  else if(/没(?:有)?(?:能)?(?:成功|通过|拿到|收到offer|考上|找到工作|被录取)|失败|考砸|没用的?人|我(?:真|好|太|怎么这么|觉得自己|感觉自己)?没用|一事无成|觉得自己很差|不够优秀|我好失败|没有价值|我真是个废物|好差劲|我太笨|我好废|我真差|搞砸|很后悔|都怪|自责|自卑|一无是处|恨自己|imafailure|myfault/.test(s))k='blame'
  else if(/喜极而泣|开心.{0,4}哭|高兴.{0,4}哭|感动哭|激动.{0,3}哭|笑哭|tearsofjoy/.test(s))k='joy'
  else if(/想念|想家|想爸妈|想奶奶|想爷爷|想妈妈|想爸爸|好想[他她它]|好想我的|分手|去世|离世|过世|失恋|失去.{0,4}(朋友|亲人|爱人|小狗|小猫)|imiss|passedaway/.test(s))k='loss'
  else if(/委屈|气人|气坏|火大|气得|气到|好气|好烦躁|烦透了|气哭|气愤|气疯|被欺负|好憋屈|冤枉|pissedoff/.test(s))k='anger'
  else if(/孤零零|没人懂|没人陪|没人关心|没人喜欢|没人爱|不被需要|落单|被忽略|没人听|没人说话|没人理|一个人过|就剩我|feelalone/.test(s))k='lonely'
  else if(/焦虑|压力|担忧|忐忑|睡不着|失眠|心慌|有点怕|好怕|恐慌|很慌|怎么办|好迷茫|害怕|紧张|担心|不安|anxious|scared|worried|nervous/.test(s)&&!/不担心|不紧张|不害怕|不焦虑|notscared|notworried/.test(s))k='worry'
  else if(/伤心|难过|失落|悲伤|悲痛|想大哭|哭了|想哭|伤透|破防|好难受|心痛|好痛苦|崩溃|低落|抑郁|心酸|鼻子一酸|伤感|想抱抱|depressed|heartbroken/.test(s)&&!/不难过|不伤心/.test(s))k='sad'
  else if(/累坏|好累|累了|很累|太累|累死|身心俱疲|疲惫|疲倦|精疲力尽|筋疲力尽|好困|好倦|电量不足|没电了|不想动|累趴|累瘫|累成狗|累得|心累|疲劳|好想躺下|没力气|好想休息|撑不住|burntout|exhausted/.test(s)&&!/不累|不太累/.test(s))k='tired'
  else if(s.includes('释然'))k='relief'
  else if(/希望.{0,6}(开心|成功|快乐)|想要?开心|要是.{0,8}就好了|开心吗|开心一点就好|想成功|希望.{0,5}考上/.test(s))continue
  else if(/开心|高兴|好幸福|幸福感|太棒|好快乐|超快乐|好消息|好耶|好幸运|太幸运|太激动|好激动|好棒|美滋滋|特别幸运|心花怒放|心情好极了|好雀跃|好兴奋|心情.{0,4}(不错|真好|很好|超好|特别好|好极了)|真好呀|好满足|太爽|太好了|好惊喜|好甜|喜悦|好美好|被夸|拿到.{0,4}offer|收到.{0,4}offer|成功了|中奖|满分|好喜欢|sohappy|excited|thrilled|greatnews/.test(s))k='joy'
  else{
   const m=baseMeaning(s)
   k=map[m]||''
   if(!k&&milestones(s).some(x=>x!=='big'&&x!=='birthday'))k='joy'
  }
  if(!k)continue
  if(afterTurn||!mood||['joy','relief'].includes(mood)||k!=='joy')mood=k
  afterTurn=false
 }
 return mood||'ordinary'
}
function nextMail(text,db){
 const life=readMoment(text);const tone=life.tag?'life_'+life.tag:life.mark==='again'?'sad':life.scene==='gentle'?'ordinary':mailMood(text)
 const all=lines.filter(l=>l.scene==='charlieMail'&&(l.tone||'ordinary')===tone).map(l=>l.id)
 const decks={...db.decks}
 const rest=(decks[tone]||(tone==='ordinary'?db.deck:[])||[]).filter(n=>all.includes(n))
 const deck=rest.length?rest:all
 const last={...db.lastByTone}
 const id=pick(deck,last[tone]||db.lastID)
 decks[tone]=deck.filter(n=>n!==id)
 last[tone]=id
 return {id,decks,lastByTone:last}
}

function initPost(){
 const pad=$('post'),key='snoopyonline.post.v1'
 let draft='',raw=null
 let db={notes:[],mail:[],deck:[],lastID:null},lastSlip,wait,unavailable=false
 function reloadPost(){
  try{raw=localStorage.getItem(key);db=raw?JSON.parse(raw):{notes:[],mail:[],deck:[],lastID:null};unavailable=false}
  catch{unavailable=true}
 }
 reloadPost()
 window.addEventListener('storage',e=>{if(!pad.open&&(e.key===key||e.key===null)){reloadPost();badge()}})
 function persist(next){
  try{if(unavailable)throw Error();if(raw!==localStorage.getItem(key)){if($('postError'))$('postError').textContent='另一页更新了纸条或信件。请复制这次输入，关闭后重新打开。';return false}
   const value=JSON.stringify(next);localStorage.setItem(key,value);raw=value;db=next;badge();return true}
  catch{if(!$('postError'))return false;$('postError').textContent='本机无法保存，请检查存储权限和空间。';return false}
 }
 const badge=()=>$('mailBtn').classList.toggle('unread',db.mail.some(m=>m.new))
 badge()
 window.clearPost=()=>{lastSlip=null;raw=null;localStorage.removeItem(key);db={notes:[],mail:[],deck:[],lastID:null};badge()}
 function close(){draft='';clearTimeout(wait);pad.close();pad.replaceChildren();reloadPost();badge();if(!document.hidden&&mode==='home')queueMicrotask(checkDay)}
 pad.oncancel=e=>{e.preventDefault();close()}
 window.addEventListener('pagehide',close)
 const btn=(id,t)=>'<button id="'+id+'">'+t+'</button>'
 const picture=(id,cls='portrait')=>'<img class="'+cls+'" src="'+(id==='C01'?guest('letter'):id==='C16'?guest('read'):img(id))+'" alt="">'
 function page(title,kicker,html){
  clearTimeout(wait);if(mode)dismiss()
  pad.innerHTML='<button aria-label="关闭" id="shutPost">×</button><div class="kicker">'+kicker+'</div><h2 id="postTitle">'+title+'</h2>'+html+'<div id="postError" role="status"></div>'
  $('shutPost').onclick=close
  if(!pad.open)pad.showModal()
  pad.scrollTop=0
  if(unavailable)$('postError').textContent='请允许浏览器在本机储存信件和纸条。'
 }
 function form(isMail){
  const label=isMail?'写给查理':'今天的小好事'
  return '<form id="postForm"><textarea required spellcheck="false" autocomplete="off" aria-label="'+label+'" rows="'+(isMail?5:3)+'" maxlength="'+(isMail?3500:300)+'" placeholder="'+(isMail?'亲爱的查理，':'比如，回家的路上闻到了桂花香……')+'"></textarea><small>'+(isMail?'查理会读读你的心情。回信留在本机，来信原文不保存、不上传。':'纸条只保存在这台设备上。')+'</small><div class="postRow"><button class="primary">'+(isMail?'寄给查理':'放进罐子')+'</button></div></form>'
 }
 function listen(fn){
  const f=$('postForm'),input=f.querySelector('textarea')
  function unsafe(){if(danger(input.value)){close();support();return true}}
  input.oninput=()=>{if(!unsafe())input.setCustomValidity('')}
  f.onsubmit=e=>{e.preventDefault();if(unsafe())return
   const v=input.value.trim()
   if(!v){input.setCustomValidity('写几个字再寄出吧。');input.reportValidity();return}
   fn(v)
  }
 }
 let dateFormat
 const date=t=>(dateFormat??=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',year:'numeric'})).format(t)
 // Special mail stores only the edition id and read flag, never the user's words.
 function special(scene){
  const line=lines.find(l=>l.scene===scene)
  if(!line||mode==='safe')return
  reloadPost()
  let m=db.mail.find(x=>x.special===scene)
  if(!m){
   m={id:line.id,special:scene,time:Date.now(),new:true}
   if(scene==='welcomeMail')m.cover=Math.random()<.5?'plane':'pink'
   if(!persist({...db,mail:[m,...db.mail]}))m.temp=true
  }
  return m
 }
 function openPersonal(m,sheet=1,other=null){
  if(mode==='safe')return
  const l=lines.find(x=>x.id===m.id&&x.scene===m.special);if(!l)return
  const dogMail=l.scene==='pencilMail',friends=l.scene==='friendsMail'
  if(dogMail&&sheet===1&&!navigator.connection?.saveData){
    const preview=new Image();preview.fetchPriority='low';preview.src=guest('lamplight')
  }
  if(m.new&&!m.temp){
   const seen={...m,new:false}
   if(persist({...db,mail:db.mail.map(x=>x.id===m.id?seen:x)}))m=seen
  }
  const end=btn('fileAway',other?'拆开另一封信 →':m.temp?'合上信':'收好这封信')
  page(dogMail?(sheet===1?'给不知道怎么办的你':'我的画本'):friends?'嗨，很高兴你来了':'初次见面',
     dogMail?'Snoopy  ·  '+sheet+' / 2':friends?'查理与史努比的来信':'一封来自作者的信',
     (dogMail?'<div class="foldTabs"><button id="frontSheet" aria-pressed="'+(sheet===1)+'">① 信纸</button><button id="backSheet" aria-pressed="'+(sheet===2)+'">② 铅笔画</button></div>':'')+
     '<article id="letter"></article><div class="postRow">'+(dogMail?btn('flipSheet',sheet===1?'翻到第二页 →':'← 再读一遍'):'')+end+'</div>')
  if(sheet===1)inkNote($('letter'),l,dogMail?'dogSheet':friends?'welcomeSheet friendsSheet':'authorPaper welcomeSheet')
  else{
    const map=new Image()
    map.width=1122;map.height=1402;map.src=guest('lamplight');map.alt='路灯下，一串鞋印和小狗的爪印并排走着。爪印绕去闻了花，又追上了鞋印。长凳上有只小黄鸟。'
    $('letter').className='mapSheet'
    $('letter').append(map)
    const caption=document.createElement('div')
    caption.textContent='我又追上你了。'
    $('letter').append(caption)
    const captions=['sketchPortrait','sketchPaw','sketchBall']
    const names=['画歪了耳朵的查理','花丛里不小心按上的爪印','查理挥棒，棒球从身后弹走了']
    captions.forEach((scene,i)=>{
     const fig=document.createElement('figure'),frame=document.createElement('div'),drawing=new Image()
     frame.className='sketchFrame'
     drawing.loading='lazy';drawing.decoding='async';drawing.alt=names[i];drawing.src=guest('sketchbook')
     drawing.style.transform='translateX(-'+(i*100/3)+'%)'
     frame.append(drawing)
     const note=document.createElement('figcaption')
     note.textContent=lines.find(x=>x.scene===scene).zh
     fig.append(frame,note);$('letter').append(fig)
    })
  }
  if(dogMail){
   $('frontSheet').onclick=()=>openPersonal(m,1)
   $('backSheet').onclick=()=>openPersonal(m,2)
   $('flipSheet').onclick=()=>openPersonal(m,sheet===1?2:1)
  }
  $('fileAway').onclick=other?()=>envelope(other):close
  pad.scrollTop=0
 }
 function cover(m){
  if(m.special==='friendsMail')return 'blue'
  if(m.special==='pencilMail')return 'nap'
  if(!['plane','pink'].includes(m.cover)){
   m.cover=Math.random()<.5?'plane':'pink'
   if(!m.temp&&!m.temporary)persist({...db,mail:db.mail.map(x=>x.id===m.id?{...x,cover:m.cover}:x)})
  }
  return m.cover
 }
 function art(m,large=false){
  const style=cover(m)
  const small=window.coverPreview||guest('envelopes')
  const image='<img src="'+small+'" draggable="false" alt="">'
  const face='<span class="print">'+image+'</span>'
  return '<span class="stationery '+style+'" aria-hidden="true">'+(large?
   '<span class="letterSlip">给你</span><span class="pocket">'+face+'</span><span class="lid">'+face+'</span>':face)+'</span>'
 }
 function envelope(m,other=null){
  if(mode==='safe')return
  const duo=m.special==='friendsMail',author=m.special==='welcomeMail'||m.author
  page(duo?'查理和史努比的信':author?'作者的信':'史努比给你的信',duo?'两位朋友，一封信':m.author?'写于22岁':author?'初次见面':'两张纸，一串脚印',
   '<button id="unseal" aria-label="'+(author?'点爱心拆信':'点爪印拆信')+'">'+art(m,true)+'</button><div class="postRow">'+btn('rip','拆开信封')+'</div>'+btn('readLater',m.temp?'合上':'稍后再读'))
  if(window.coverPreview){
   const unseal=$('unseal'),sheet=new Image()
   sheet.onload=()=>{if(unseal.isConnected)for(const image of unseal.querySelectorAll('img'))image.src=sheet.src}
   sheet.src=guest('envelopes')
  }
  $('readLater').onclick=close
  $('unseal').onclick=$('rip').onclick=()=>{
   $('unseal').disabled=$('rip').disabled=true
   $('unseal').classList.add('unsealed')
   wait=setTimeout(()=>{if(pad.open&&mode!=='safe'){if(m.author)read(m,true);else openPersonal(m,1,other)}},matchMedia('(prefers-reduced-motion: reduce)').matches?0:680)
  }
 }
 window.presentWelcome=(preview=false)=>{
   reloadPost()
   const first=!db.mail.some(x=>x.special==='welcomeMail')
   const second=!db.mail.some(x=>x.special==='friendsMail')
   if(!preview&&!first&&!second)return mode?checkDay():undefined
   const author=special('welcomeMail'),duo=special('friendsMail')
   if(!author||!duo)return
   if(!preview&&!first)return envelope(duo)
   page('有两封信给你','初次见面 · 请拆信',
    '<div class="firstMail"><button id="fromAuthor">'+art(author)+'作者</button><button id="fromFriends">'+art(duo)+'查理和史努比</button></div>'+btn('later','先放进小信箱'))
   $('fromAuthor').onclick=()=>envelope(author,duo)
   $('fromFriends').onclick=()=>envelope(duo,author)
   $('later').onclick=close
 }
 window.pencilNote=()=>{
   const m=special('pencilMail');if(!m)return
   const b=$('pencilNotice')
   b.hidden=false
   b.onclick=()=>{cancel('envelope');envelope(m)}
   delay('envelope',1750,()=>{if(mode==='finish'&&!pad.open&&!party.open)envelope(m)})
 }


 function inbox(){
  page('小信箱','Letters from Charlie',picture('C01')+'<div class="postRow">'+btn('compose','写一封信')+'</div><div id="recentMail"></div>')
  $('compose').className='primary';$('compose').onclick=compose
  if(!db.mail.length)$('recentMail').textContent='给查理寄封信吧。他会和史努比一起回信。'
  const cards=document.createDocumentFragment(),titles=new Map(lines.filter(l=>l.scene==='keepsake').map(l=>[l.id,l.title]))
  db.mail.forEach((m,i)=>{
   let b=document.createElement('button')
   b.innerHTML=picture(m.author?'D21':i%2?'D17':'D21','stamp')+'<span>'+(m.special==='friendsMail'?'初次见面 · 查理和史努比':m.special==='welcomeMail'?'初次见面 · 作者':m.special==='pencilMail'?'史努比的信和画':m.author?'作者的来信':m.card?'纪念卡 · '+titles.get(m.id):'查理的回信')+' '+(m.new?'· 未读':'')+'<small>'+date(m.time)+'</small></span><span>›</span>'
   b.onclick=()=>read(m);cards.append(b)
  })
  $('recentMail').append(cards)
 }
 function compose(){
  page('写给查理','Dear Charlie Brown,',picture('B04')+form(true)+btn('inbox','回到信箱'))
  $('inbox').onclick=inbox
  listen(text=>{
   const {id,decks,lastByTone}=nextMail(text,db)
   if(!id){$('postError').textContent='信纸还没准备好，请稍后再试。';return}
   const m={id,time:Date.now(),new:true}
   const mark=achievement(text),card=mark&&drawCard(mark,db.mail)
   if(!persist({...db,deck:[],decks,lastByTone,lastID:id,mail:[m,...(card?[card]:[]),...db.mail]}))return
   page('信寄出去啦','Special delivery',picture('C01','portrait delivering')+'<p>史努比正在送信……</p>')
   wait=setTimeout(()=>{if(mode!=='safe'&&pad.open)page('查理回信了','You’ve got mail',picture(['joy','relief'].includes(lines.find(l=>l.id===id)?.tone)?'D16':'C16')+btn('openMail','拆开回信')+(card?btn('pairedCard','另有一张纪念卡'):'')+btn('later','稍后再读'))
    else return
    if(card)$('pairedCard').onclick=()=>read(card)
    $('openMail').className='primary';$('openMail').onclick=()=>read(m);$('later').onclick=inbox
   },1450)
  })
 }
 window.sendMemory=(kind,open=true)=>{
  if(mode==='safe'||!lifeKinds.includes(kind))return
  reloadPost()
  const m=drawCard(kind,db.mail);if(!m)return
  if(!persist({...db,mail:[m,...db.mail]}))m.temp=true
  if(open&&!party.open){
   if(mode==='finish'){delay('memoryCard',2100,()=>{if(mode==='finish'&&!party.open&&!pad.open)read(m)})}
   else read(m)
  }
 }
 window.deliverAuthor=()=>{
  if(mode!=='finish')return
  reloadPost()
  if(db.authorDelivered||db.mail.some(m=>m.author))return
  const l=lines.find(x=>x.scene==='authorLetter')
  if(!l)return
  const m={id:l.id,author:true,cover:pick(["plane","pink"]),time:Date.now(),new:true}
  const saved=persist({...db,authorDelivered:true,mail:[m,...db.mail]})
  const b=$('authorNotice')
  b.hidden=false;b.textContent=saved?'✉  史努比还带来了一封作者的信':'✉  读一封作者的信（本机未保存）'
  b.onclick=()=>{if(mode!=='finish')return;b.hidden=true;read(saved?m:{...m,new:false,temporary:true})}
 }
 function read(m,opened=false){
  if(m.special||(m.author&&!opened))return envelope(m)

  if(m.card){
   const card=lines.find(l=>l.scene==='keepsake'&&l.id===m.id)
   if(!card)return
   if(m.new&&!m.temp){const seen={...m,new:false};if(persist({...db,mail:db.mail.map(x=>x===m?seen:x)}))m=seen}
   page(card.title,card.label,'<article id="letter"></article>'+btn('foldCard',m.temp?'合上卡片':'收进小信箱')+(m.temp?'<small>浏览器无法保存，离开后卡片会消失。</small>':''))
   renderKeepsake(m,card)
   $('foldCard').onclick=mode==='home'&&!m.temp?inbox:close
   return
  }
  const l=lines.find(l=>l.scene===(m.author?'authorLetter':'charlieMail')&&l.id===m.id);if(!l)return
  if(m.new){const next={...m,new:false};if(!persist({...db,mail:db.mail.map(x=>x===m?next:x)}))return;m=next}
  if(m.author){
   page('作者的来信','写于22岁','<article id="letter"></article>'+btn('foldAuthor','把信折好')+(m.temporary?'':btn('removePost','删除回信')))
   inkNote($('letter'),l,'authorPaper')
   $('foldAuthor').onclick=mode==='finish'?close:inbox
   if(!m.temporary)$('removePost').onclick=()=>{if(confirm('删除作者来信？删除后不会再自动寄送。')&&persist({...db,mail:db.mail.filter(x=>x!==m)}))inbox()}
   return
  }
  page('查理的回信',date(m.time),'<article id="letter"></article><div class="postRow">'+btn('inbox','回到信箱')+btn('replyTo','再写一封')+'</div>'+btn('removePost','删除回信'))
  inkNote($('letter'),l,'mailPaper',true)
  $('inbox').onclick=inbox;$('replyTo').onclick=compose
  $('removePost').onclick=()=>{if(confirm('删除这封回信？')&&persist({...db,mail:db.mail.filter(x=>x!==m)}))inbox()}
 }
 function jar(saved=false){
  const n=db.notes.length
  let slips=''
  for(let j=0;j<Math.min(n,18);j++)slips+='<i style="left:'+(16+j*23%48)+'%;bottom:'+(8+Math.floor(j/3)*7)+'%;rotate:'+(j*79%60-30)+'deg"></i>'
  page('好事罐子','Little joys','<div id="stillLife">'+picture('D10')+'<button aria-label="从罐子里抽一张" id="glass" '+(!n?'disabled':'')+'>'+slips+$('jarBtn').querySelector('svg').outerHTML+'</button></div><div role="status">'+(saved?'收好啦。':'')+(n?'罐子里有 '+n+' 张纸条':'第一张纸条，想写点什么？')+'</div>'+form(false))
  if(saved)draft=''
  $('postForm').querySelector('textarea').value=draft
  if(saved)$('glass').classList.add('savedSlip')
  if(n){
   $('postForm').querySelector('.postRow').insertAdjacentHTML('beforeend','<button type="button" id="draw">抽一张</button>')
   $('draw').onclick=$('glass').onclick=()=>{draft=$('postForm').querySelector('textarea').value;draw()}
  }
  listen(text=>{if(persist({...db,notes:[...db.notes,{text,time:Date.now()}]}))jar(true)})
 }
 function draw(){
  const s=lastSlip=pick(db.notes,lastSlip)
  page('那天的小好事',date(s.time),picture('B12')+'<article id="slip"></article><div class="postRow">'+btn('putBack','放回罐子')+(db.notes.length>1?btn('otherSlip','再抽一张'):'')+'</div>'+btn('removePost','删除纸条'))
  $('slip').textContent=s.text;$('putBack').onclick=()=>jar()
  if($('otherSlip'))$('otherSlip').onclick=draw
  $('removePost').onclick=()=>{if(confirm('从罐子里删除这张纸条？')&&persist({...db,notes:db.notes.filter(x=>x!==s)})){lastSlip=null;jar()}}
 }
 $('jarBtn').onclick=()=>jar();$('mailBtn').onclick=inbox
}
initPost()
