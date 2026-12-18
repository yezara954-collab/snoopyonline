const occasions={"birthday":["生日快乐","heart","D09"],"christmas":["圣诞快乐","ink","D25"],"newyear":["新年快乐","gold","star"],"spring":["春节快乐","ink","hug"],"valentine":["情人节快乐","heart","bloom"],"halloween":["万圣节快乐","gold","D26"],"grad":["毕业快乐","ink","peace"],"job":["恭喜找到工作","gold","star"],"wedding":["新婚快乐","heart","bloom"],"admit":["恭喜考上啦","ink","star"],"raise":["恭喜升职","gold","peace"],"engage":["订婚快乐","heart","star"],"move":["乔迁快乐","ink","hug"],"win":["你做到了","gold","peace"],"big":["今天很特别","ink","hug"],"card":["小小贺卡","heart","D28"],"disc":["飞盘","ink","hug"],"stick":["磨牙棒","ink","hug"],"food":["狗粮","ink","hug"]}
const partyNames=Object.fromEntries(Object.entries(occasions).map(([k,v])=>[k,v[0]]))
const holidays=Object.keys(occasions).slice(0,6), items=['card','disc','stick','food']
function calendar(d){
 const y=d.getFullYear(),md=(d.getMonth()+1)*100+d.getDate()
 const spring=[125,212,201,122,210,129,217,206,126,213,203,123,211,131,219,208,128,215,204,124,212,201,122,210,130,217,206,126,214,202,123][y-2020]
 let lunar=md===spring
 if(!spring)try{lunar=new Intl.DateTimeFormat('en-u-ca-chinese',{month:'numeric',day:'numeric'}).format(d)==='1/1'}catch{}
 return holidays.filter((_,i)=>[birthdayToday(d),md===1225,md===101,lunar,md===214,md===1031][i])
}
function milestones(input){
 const out=new Set()
 for(let s of input.toLowerCase().normalize('NFKC').replace(/\s/g,'').split(/[，,。！!；;\n]|但是|不过|终于(?=不)/)){
 if(/不是|没|无法|失败|分手|离婚|失去|去世|过世|坏事|坏消息|出事|不想|不敢|不能|不顺|取消|被迫|失业|分手|可惜|难过|遗憾|不开心|如果|要是|假如|希望|梦想|想要|打算|快毕业|快结婚|快找到|想结婚|想毕业|还差|差点|差一点|不要|并非|不打算|不一定|要毕业|要结婚|要订婚|要过生日|准备|马上|下个|明年|明天|昨天|去年|快要|就要|即将|还要|多久|什么时候|[吗麼?？]|朋友|同事|同学|同桌|爸|妈|哥哥|姐姐|妹妹|弟弟|孩子|别人|闺蜜|前任|他|她|你|notmybirthday|didnt/.test(s)&&!/^今天发生了什么大事(情)?[？?]?$/.test(s))continue
 const tests={
 birthday:/今天(?:正好|刚好|居然|竟然)?(?:就是|是)?我(?:的)?(?:\d+岁)?生日|我今天(?:过|是)?(?:\d+岁)?生日|今天(?:我)?过生日|^我(?:过)?生日(?:啦|了|哦|呀)?$|我的生日是今天|todayismybirthday|it['’]?smybirthday/,
 grad:/(?:^|今天|我|顺利|终于|正式|大学|高中|研究生|博士|本科|硕士)毕业(?:啦|了|咯|喽|$)|拿到(?:了)?毕业证|igraduated/,
 job:/(?:找到|找着|拿到|收到|拿下)(?:了)?(?:一份|第一份)?(?:新的|新|心仪的|理想的|满意的)?(?:工作|offer)|(?:正式|今天|我|^)(?:入职(?:了|啦|$)|上班第一天)|igotthejob/,
 wedding:/(?:^|我们|我|今天|终于|正式)(?:结婚|领证|登记结婚)(?:啦|了|咯|$)|gotmarried/,
 admit:/考上(?:了|啦|大学|研究生|$)|被.{0,12}录取了|收到.{0,8}录取通知书|上岸(?:了|啦|$)/,
 raise:/升职(?:了|啦|$)|晋升(?:了|啦|$)|升了职/,
 engage:/订婚(?:了|啦|$)|求婚成功/,
 move:/搬进.{0,4}新家|搬新家|乔迁|搬家了/,
 win:/获奖了|得奖了|拿了第一|夺冠|通过了考试|考试通过了|我做到了|我成功了|好消息$/,
 big:/大事(?:情)?|大日子|重要的(?:一天|日子|事情)|人生大事|特别的日子/}
 const keys=Object.keys(tests).filter(k=>tests[k].test(s))
 if(keys.length)keys.forEach(k=>out.add(k))
 }
 if(out.size>1)out.delete('big')
 return [...out]
}
const party=document.getElementById('party'),prefix='snoopyonline.gift.',pending=[],lastWish={},volatileGifts={}
let active=null,limited=false

function wishLine(k){
 const l=nextFrom('wish-'+k,lines.filter(x=>x.scene===k&&x.id>101),lastWish[k])
 lastWish[k]=l;return l
}
function fixedLine(g,key,slot,initial){
 const found=lines.find(l=>l.id===g[slot]&&l.scene===key)
 if(found)return found
 const chosen=initial?.scene===key?initial:wishLine(key)
 g[slot]=chosen.id;saveGift(g);return chosen
}
function yearlyWish(k){
 const g=getGift(k,new Date().getFullYear())
 return g.key?fixedLine(g,k,'wish'):wishLine(k)
}
function record(key){
 try{return volatileGifts[key]||JSON.parse(localStorage.getItem(key))}catch{return volatileGifts[key]}
}
function saveGift(g){
 if(!g.key)return
 try{localStorage.setItem(g.key,JSON.stringify(g))}catch{volatileGifts[g.key]=g;limited=true}
}
function getGift(type,year){
 if(!holidays.includes(type))return {type}
 const key=prefix+year+'.'+type
 return record(key)||{key,type,year,item:pick(items),opened:false}
}
function announce(list,first){
 if(!list.length||mode==='safe')return
 const y=new Date().getFullYear()
 list.forEach((type,i)=>pending.push({type,y,line:i?null:first}))
 advance()
}
function advance(){
 if(!pending.length||mode==='safe'||party.open)return
 const {type,y,line}=pending.shift()
 active=getGift(type,y)
 if(type==='birthday')active.greetedOn=localDay(new Date())
 saveGift(active);celebrate(line)
}
function localDay(d){return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function checkDay(){
 if(!mode||mode==='safe'||!lines.length||document.hidden||document.querySelector('dialog[open]'))return
 const d=new Date()
 const list=calendar(d).filter(k=>{
  const gift=record(prefix+d.getFullYear()+'.'+k)
  return k==='birthday'?gift?.greetedOn!==localDay(d):mode==='home'&&!gift
 })
 announce(list)
}
function watchMidnight(){
 const d=new Date()
 const next=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)
 setTimeout(()=>{checkDay();watchMidnight()},Math.max(100,next-d+50))
}
function renderParty(title,body,tag='Snoopy & Charlie Brown'){
 party.innerHTML='<button id="partyClose" aria-label="关闭惊喜">×</button><div class="byline">'+tag+'</div><h2 id="partyTitle">'+title+'</h2>'+body+(limited?'<small>本机存储不可用，刷新后礼物可能丢失。</small>':'')
 if(!party.open)party.showModal()
 party.scrollTop=0
 document.getElementById('partyClose').onclick=exitParty
}
function exitParty(){party.close();advance()}
party.oncancel=e=>{e.preventDefault();exitParty()}
function button(id,t){return '<button class="pbtn" id="'+id+'">'+t+'</button>'}
function message(l){
 const p=document.getElementById('greeting')
 if(!['disc','stick','food'].includes(l.scene)){inkNote(p,l,l.scene);p.hidden=false;p.onclick=null;return}
 p.replaceChildren(document.createTextNode(l.zh),document.createElement('small'))
 p.lastChild.textContent=l.en;clearTimeout(p.timer);p.hidden=false;p.onclick=()=>p.hidden=true;p.timer=setTimeout(()=>p.hidden=true,Math.max(9500,l.zh.length*300+l.en.length*55))
}
function burst(k){
 const box=document.getElementById('duet');if(!box)return
 const symbol=({christmas:'❄',spring:'✧',wedding:'♥',valentine:'♥',engage:'♥',halloween:'✦',big:'♡'})[k]||'★'
 for(let j=0;j<16;j++){
  const el=document.createElement('i');el.setAttribute("aria-hidden","true");el.textContent=j%3?symbol:'·'
  el.style.cssText='left:'+(4+Math.random()*90)+'%;color:'+['#d84638','#efb32b','#458373'][j%3]+';animation-delay:'+Math.random()*.8+'s;font-size:'+(11+Math.random()*10)+'px'
  box.append(el);el.onanimationend=()=>el.remove()
 }
}
function celebrate(line){
 const g=active,k=g.type,[title,c,d]=occasions[k],lit=k==='birthday'&&!g.blown
 const pose=lit?d:k==='birthday'?'gift':d
 const act=lit?'吹蜡烛':g.item?g.opened?'看看今年的礼物':'拆开礼物':'收好祝福'
 renderParty(title,'<div id="duet" class="'+pose+'"><img class="charlie" alt="查理" src="'+guest(c)+'"><button id="pup" aria-label="'+act+'"><img alt="史努比" src="'+(/^[A-Z]/.test(pose)?img(pose):guest(pose))+'">'+(lit?'<b></b>'.repeat(5):'')+'</button></div><button id="greeting" aria-live="polite"></button>'+button('act',act))
 message(fixedLine(g,k,'wish',line));burst(k)
 document.getElementById('pup').onclick=document.getElementById('act').onclick=()=>{
 if(lit){
  g.blown=true;saveGift(g);document.getElementById('duet').classList.add('puff');document.getElementById('act').disabled=document.getElementById('pup').disabled=true
  const p=document.getElementById('pup');setTimeout(()=>{if(p.isConnected&&party.open&&mode!=='safe')celebrate()},940)
 }else if(g.item){g.opened=true;saveGift(g);playGift()}
 else exitParty()
 }
}
function icon(id){
 const path={
 disc:'<ellipse cx="40" cy="30" rx="35" ry="12" fill="#ef5343"/><ellipse cx="40" cy="27" rx="29" ry="8" fill="#ffc24c"/><ellipse cx="40" cy="27" rx="22" ry="5" fill="#ff7657"/>',
 card:'<path fill="#fff9ef" d="M6 8h68v45H6z"/><path d="M6 9l34 26L74 9"/><path fill="#e44038" d="M40 40Q21 22 40 25Q59 22 40 40Z"/>',
 stick:'<path fill="#f0bc79" d="M17 21C1 9 0 33 9 33C0 51 20 54 22 40L58 34C76 46 79 26 69 25C78 8 55 7 54 17Z"/>',
 food:'<path fill="#ca9159" d="M11 30Q8 12 22 16Q27 4 39 13Q55 2 58 16Q70 12 69 31Z"/><path fill="#ef5442" d="M12 26H68L75 50Q42 56 5 50Z"/><path d="M20 33H60" stroke="white"/>',
 box:'<path fill="#ffd269" d="M11 20H69V55H11Z"/><path fill="#f04c42" d="M6 16H74V28H6ZM34 16H46V55H34ZM40 16C5 13 29 -12 40 16C51 -12 76 13 40 16Z"/>'}
 return '<svg viewBox="0 0 80 60" stroke="#272322" stroke-width="2.4" stroke-linejoin="round" fill="none" aria-hidden="true">'+path[id]+'</svg>'
}
function playGift(){
 const g=active,i=g.item,card=i==='card'
 renderParty(partyNames[i],'<div id="duet" class="toy '+i+'"><img alt="史努比" src="'+(card?img('D28'):guest('hug'))+'"><button id="object" aria-label="玩礼物">'+icon(i)+'</button></div><button id="greeting" aria-live="polite" '+(card?'':'hidden')+'></button>'+button('act',card?'重读贺卡':i==='disc'?'扔飞盘':i==='stick'?'喂磨牙棒':'喂狗粮')+button('backShelf','回收藏架'),g.year+' · '+partyNames[g.type]+' · 已收藏')
 const reminder=lines.find(l=>l.scene==='nextYear')
 const tag=document.createElement('div');tag.id='yearlyReminder';tag.textContent=reminder.zh;const translation=document.createElement('small');translation.textContent=reminder.en;tag.append(translation);document.getElementById('act').before(tag)
 burst(g.type)
 document.getElementById('backShelf').onclick=shelf
 const run=()=>{
 if(card){message(fixedLine(g,i,'giftLine'));burst('wedding');return}
 const box=document.getElementById('duet');box.classList.add('playing');document.getElementById('object').disabled=document.getElementById('act').disabled=true
 setTimeout(()=>{if(box.isConnected&&party.open&&mode!=='safe'){box.classList.remove('playing');document.getElementById('object').disabled=document.getElementById('act').disabled=false;message(fixedLine(g,i,'giftLine'));burst('wedding')}},1650)
 }
 document.getElementById('act').onclick=document.getElementById('object').onclick=run
 if(card)message(fixedLine(g,i,'giftLine'))
}
function shelf(){
 let keys=Object.keys(volatileGifts)
 try{keys.push(...Object.keys(localStorage).filter(k=>k.startsWith(prefix)))}catch{limited=true}
 const gifts=[...new Set(keys)].sort().reverse().map(record).filter(g=>g&&holidays.includes(g.type)&&items.includes(g.item)&&Number.isInteger(g.year))
 renderParty('收藏架',gifts.length?'<div class="parcels">'+gifts.map((g,i)=>'<button data-gift="'+i+'">'+icon(g.opened?g.item:'box')+'<strong>'+(g.opened?partyNames[g.item]:'待拆封')+'</strong><small>'+g.year+' · '+partyNames[g.type]+'</small></button>').join('')+'</div>':'<img class="emptyShelf" alt="" src="'+guest('star')+'"><p>先替你放一颗星星。<br>生日和节日的礼物，会慢慢摆满这里。</p>', 'Little treasures')
 party.querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>{active=gifts[b.dataset.gift];if(active.opened)playGift();else celebrate()})
}
document.getElementById('shelf').onclick=shelf
document.addEventListener('visibilitychange',checkDay)
setInterval(checkDay,30000)
watchMidnight()
window.addEventListener('pageshow',checkDay)
window.addEventListener('focus',checkDay)
window.addEventListener('storage',e=>{if(e.key==='snoopyonline.birthday')checkDay()})
document.addEventListener('close',()=>{checkDay();if(mode==='finish')focusDraft()},true)
