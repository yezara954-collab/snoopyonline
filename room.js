'use strict';
const dog=$('dog'),touch=$('touch'),words=$('words');
const rig=makeRig($('rig'));let rolling=false,side='left',signal='',away=0;
const pool=s=>Object.keys(stickers).filter(k=>stickers[k].states.includes(s));
let current='',lastLine='',kind='listen',sad=false,near=false,previous={},tasks=new Map(),drag=null,progress=0,asleep=false,lastTap=0,lastNod=0;
function delay(key,ms,fn){cancel(key);tasks.set(key,setTimeout(()=>{tasks.delete(key);if(mode!=='safe')fn()},ms))}
function cancel(key){clearTimeout(tasks.get(key));tasks.delete(key)}
let diaryDraft=null,submitted=null
function wipe(){diaryDraft=submitted=null;words.value='';$('keep').checked=false;$('saveError').textContent='';sad=false;$('sad').setAttribute('aria-pressed','false')}
function setMode(m){
 spriteTicket++
 closeGesture();if(m!=='finish')currentTag=''
 if(mode==='stars'){resetRoof();clearInvitation();$('wishStatus').textContent=''}
 if(m!=='send')dismiss()
 if(earDrag)rig.release();earDrag=null;mood='listen';rolling=false;signal='';$('trinket').hidden=true

 for(let t of tasks.values())clearTimeout(t);tasks.clear();drag=null;mode=m;document.body.dataset.mode=m
 for(let id of ['home','choose','writing','finish','play'])$(id).hidden=id!==m&&!(id==='play'&&['pet','comb','send'].includes(m))
 $('room').hidden=m==='safe';$('safe').hidden=m!=='safe';$('back').hidden=['home','safe','send'].includes(m)
 $('parts').hidden=m!=='pet';$('brush').hidden=m!=='comb'
 $('motion').className='';$('fx').replaceChildren();dog.className='';$('stage').className='';near=false
 touch.tabIndex=m==='safe'?-1:0
 if(m==='finish'||m==='send'){
  $('writing').hidden=false
  document.body.dataset.mode='writing'
 }
 if(m!=='writing'&&m!=='finish')wipe()
 if(m==='writing'||m==='send')$('savedMsg').textContent=''
}
function pick(a,last){let b=a.filter(i=>i!==last);return b.length?b[Math.floor(Math.random()*b.length)]:a[0]}
function dismiss(){
 breathing=false;$('stage').classList.remove('deepBreath')
 cancel('bubble');$('bubble').hidden=true;$('en').textContent='';$('zh').textContent='';$('note').textContent=''
}
$('bubble').onclick=dismiss
let mood='listen',lastSpoken=0,earDrag=null,readingID='',breathing=false
const recent=[]
const groups={
 head:['head','friend'],ear:['ear','listen'],belly:['belly','joke'],brush:['brush','head'],fast:['fast'],sleep:['sleep','tired'],
 listen:['listen','pause','friend','hug'],read:['read','friend','pause'],pause:['pause','listen','hug'],calm:['calm','friend','joy','joke'],stars:['stars','friend'],finish:['finish','hug','friend'],
 sad:['sad','hug','listen'],fear:['fear','hug','anxious'],setback:['setback','blame','hug'],blame:['blame','setback','hug'],loss:['loss','hug','sad'],lonely:['lonely','friend','hug'],anxious:['anxious','pause','listen'],anger:['anger','listen','pause'],joy:['joy','friend'],tired:['tired','hug','pause'],hug:['hug','friend','lonely'],criticism:['criticism','setback','listen'],joke:['joke','joy']
}
function reply(scene,rotate=false){
 const allowed=groups[scene]||[scene]
 const all=lines.filter(l=>(l.id<=101||l.motif)&&allowed.includes(l.scene)&&l.id!==recent.at(-1)&&!(l.id===3&&scene==='fear'&&new Date().getHours()>=6&&new Date().getHours()<18))
 const direct=all.filter(l=>l.scene===scene)
 let options=rotate?all:direct.length?direct:all
 const fresh=options.filter(l=>!recent.includes(l.id))
 if(!fresh.length&&rotate&&options.length>1)options.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id))
 const line=fresh.length?pick(fresh):options[0]
 if(line){recent.push(line.id);if(recent.length>7)recent.shift()}
 return line
}
function say(scene,rotate=false){
 if(mode==='safe'||mode==='quiet'||mode==='journal')return
 const l=reply(scene,rotate)
 if(!l){animate('nod');return}
 present(l)
}
function present(l){
 if(mode==='safe'||!l)return
 lastSpoken=performance.now()
 breathing=mode==='writing'&&l.scene==='anxious';$('stage').classList.toggle('deepBreath',breathing);if(breathing){face();rig.blink()}
 $('en').textContent=l.en;$('zh').textContent=l.zh;$('note').textContent=l.note||''
 $('bubble').hidden=false
 delay('bubble',Math.min(14500,2500+l.en.length*61+(l.zh.length+(l.note?.length||0))*130),dismiss)
}
function wordsLoop(){
 delay('conversation',1300,()=>{
  if(!party.open&&!$('post').open&&!skyPanel&&!flying&&!$('settings').open&&!document.hidden&&$('bubble').hidden&&performance.now()-lastSpoken>5400){
    const key=mode==='stars'?'stars':mode==='writing'?mood:mode==='choose'?'listen':mode==='home'?'calm':''
    if(key){const l=mode==='writing'&&!sad&&topicLine(currentTag,'listen');if(l)present(l);else say(key,true)}
  }
  wordsLoop()
 })
}
const comforting=new Set('longRain snowQuiet wistful remember lostPath rain hungry nightThoughts empty unanswered heavy sad fear blame loss lonely anger anxious tired criticism setback hug'.split(' '))
for(const key of comforting)groups[key]=[...(groups[key]||[key]),'soft','gentle']
for(const key of ['meal','mealDetail','weather','walk','homecoming','smallWin','ordinary','dayWin','relief','hello','skyChat','askDog','thanks','goodnight','winter','memory'])groups[key]=[key,'gentle','friend']
groups.stars=['stars','skyChat','friend']
groups.listen=['listen','pause','gentle','friend']
groups.calm.push('snack','walk')
groups.read.push('gentle')
function baseMeaning(input,context=''){
 const parts=input.toLowerCase().split(/[，,。！？!?；;\n]|(?:但是|可是|不过|然而|却|\bbut\b)/).map(normalize).filter(Boolean)
 let daily='',emotional=''
 for(const raw of parts){
  const s=raw.replace(/不再难过|不难过了?|并不难过|没有难过|不累了?|没那么累了|不害怕了?|不担心了?|不焦虑了?|没有生气|不生气了?|不用担心|不紧张了|不孤独了|notsad|nottired|notscared|notafraid/g,'轻松了')
  let m=''
  if(/(人生|日子|生活|心里|心情|这辈子|世界|心上).{0,12}(梅雨|下雨|阴天|雨季|潮湿|长夜|乌云|放晴|没晴)|雨(季|天)?.{0,6}(不停|不肯停|下不完|没有尽头|才会停|才停|一直下)|太阳.{0,5}(不来|不肯出来|去哪了)|心.{0,3}发霉|raininginmyheart/.test(s))m='rain'
  else if(/(又|还是|依然|至今|一直)?.{0,3}(没回我|没有回我|没等到回复|没有回音|没人回|已读不回|消息没回|对话框|没收到回复)|一直等.{0,4}(消息|回复)|leftonread/.test(s))m='unanswered'
  else if(/(没|没有|还没|忘了|忘记|顾不上|来不及|不想|不愿|没空|没时间|没法|不太想)吃(饭|东西|早|午|晚|$)|吃不下|没胃口|没食欲|饿了|肚子饿|skippedlunch|haventeaten|noappetite/.test(s))m='hungry'
  else if(/(终于|好不容易|总算|又能|勉强|努力).{0,7}(吃下|吃了|吃得下|吃完|吃饭|吃上|能吃|吃东西)|吃得下饭了/.test(s))m='smallWin'
  else if(/(天快亮|天都亮|凌晨|夜里|半夜|三点|四点|又).{0,10}(醒着|睡不|没睡|醒了|睁眼|还醒)|脑子.{0,5}停不下|翻来覆去|睡不着|失眠|cantsleep/.test(s))m='nightThoughts'
  else if(/假装.{0,4}(没事|开心|很好)|笑着说没事|没事.{0,4}(习惯了|算了)|我能怎么办|笑不出来|只能笑|装作没事|强颜欢笑/.test(s))m='heavy'
  else if(/什么都不想做|提不起劲|没意思|没力气|空荡荡|空落落|空空的|发了一天呆|起不来床|躺了一整天|像没电|被掏空|按了暂停|好像什么都没做|没有颜色|feelblank|feelempty/.test(s))m='empty'
  else if(/不想再一个人|一个人.{0,5}(吃饭|过生日|回家|走了好久)|没有人.{0,4}(等我|找我|说话|在乎|懂我|理我)|手机.{0,6}(安静|没响)|连个.{0,3}说话|好想有人|房间.{0,4}安静/.test(s))m='lonely'
  else if(/眼睛.{0,3}(进沙|酸了|湿了)|鼻子一酸|枕头.{0,4}湿|想躲起来|心里.{0,4}(堵|酸)|眼泪|想大哭|差点哭|并不开心|不快乐|不幸福|高兴不起来/.test(s))m='sad'
  else if(/电量.{0,3}(零|耗尽|没了)|想关机|想歇|不想上班|不想起床|撑不动|扛不动|透支|连.{0,4}力气都没有/.test(s))m='tired'
  else if(/明天.{0,6}(考试|面试|答辩)|万一.{0,8}怎么办|心跳.{0,4}(快|停不)|脑子.{0,4}乱|喘不过气|怕来不及/.test(s))m='anxious'
  else if(/早知道|要是我当时|又搞坏|我怎么这么|做什么都做不好|又是我不好/.test(s))m='blame'
  else if(/要是.{0,5}还在|想起了?[他她它]|再也见不到|空了一个位置|很想[他她它]/.test(s))m='loss'
  else if(/白忙|努力.{0,7}(白费|没用)|没有?被录取|没有?录取|没有?通过|没能通过|落榜|没及格/.test(s))m='setback'
  else if(/轻松了|好多了|熬过来了|如释重负|松了口气|松了一口气|雨停了|终于放晴|没事了|bettertoday/.test(s))m='relief'
  else if(/(终于|总算|今天也|我今天|坚持).{0,6}(起床|洗头|洗澡|出门|收拾|做完|完成|按时|跑步)|做到了/.test(s))m='dayWin'
  else if(/下雪|冬天|雪花/.test(s))m='winter'
  else if(/下雨|梅雨季|雨天|雨声|阴天|雨停|雨季|raining/.test(s))m='weather'
  else if(/布朗尼|小狗吃什么|你吃饭了吗|你吃了没|你吃什么|狗粮|零食|饼干|巧克力蛋糕/.test(s))m='snack'
  else if(/吃(了|过|上|完|饱|得|饭|早饭|午饭|晚饭)|喝了|刚吃|吃的|今天的(早餐|午餐|晚餐)|晚饭是|ihaddinner|iate|justate/.test(s))m='meal'
  else if(/散步|走了走|走路回家|遛弯|wentforawalk/.test(s))m='walk'
  else if(/下班|放学|到家|回来了|我回家|imhome/.test(s))m='homecoming'
  else if(/晚安|要睡了|goodnight/.test(s))m='goodnight'
  else if(/你在干嘛|你在做什么|你好吗|你呢|你怎么样|你在想什么|howareyou/.test(s))m='askDog'
  else if(/谢谢|多谢|thankyou|thanks/.test(s))m='thanks'
  else if(/你好|^嗨|^hi$|^hello|在吗|史努比$/.test(s))m='hello'
  else if(/星星|月亮|银河|星空|宇宙|流星|moon|stars/.test(s))m='skyChat'
  else m=explicitMood(s)
  if(!m)continue
  if(comforting.has(m)||['joy','relief','smallWin','dayWin'].includes(m))emotional=m
  else daily=m
 }
 if(emotional)return emotional
 if(context==='meal'&&parts.length&&(!daily||daily==='meal')&&!/吃了饭|吃饭了/.test(input))return 'mealDetail'
 return daily
}

function explicitMood(input){
 const parts=input.toLowerCase().split(/[，,。！？!?；;\n]/).reverse()
 for(const part of parts){
  const s=normalize(part)
  if(/自责|自責|怪我|怪自己|我的[錯错]|搞砸|我太差|我没用|我真没用|我不够好|我做[錯错]|我好笨|myfault|blamemyself|imessedup/.test(s))return 'blame'
  if(/害怕|不敢|很怕|我怕|恐惧|恐懼|afraid|scared/.test(s)&&!/不害怕|不怕|notafraid|notscared/.test(s))return 'fear'
  if(/去世|离世|过世|失去|悼念|想念|失恋|分手|离开了我|想他了|想她了|怀念|想家|griev|passedaway|imiss|breakup/.test(s))return 'loss'
  if(/孤[独单]|寂寞|没人理|没有朋友|想要人陪|没有人陪|被冷落|lonely|alone/.test(s))return 'lonely'
  if(/生气|愤怒|气死|气炸|烦死|恼火|委屈|不公平|讨厌|angry|furious|unfair/.test(s))return 'anger'
  if(/难过|難過|想哭|哭了|痛苦|伤心|不开心|不高兴|失落|郁闷|好难受|崩溃|心碎|低落|抑郁|sad|crying|unhappy|heartbroken/.test(s))return 'sad'
  if(/焦虑|慌|担心|压力|紧张|不安|着急|好烦|迷茫|心烦|乱糟糟|失眠|睡不着|anxious|worried|stress|nervous|panic/.test(s))return 'anxious'
  if(/累|疲惫|疲憊|困了|好困|tired|exhausted/.test(s)&&!/不累|不觉得累|nottired/.test(s))return 'tired'
  if(/批评|被骂|差评|被否定|criticized/.test(s))return 'criticism'
  if(/失败|没考好|没通过|没做到|被拒|落选|失望|失业|考砸|挫败|failed|rejected/.test(s))return 'setback'
  if(/好久没来|好久不见|今天(是)?我(的)?生日|我今天过生日|todayismybirthday/.test(s))return 'memory'
  if(/开心|高兴|幸福|快乐|成功|通过了|录取|好消息|太棒|好耶|happy|excited|greatnews/.test(s))return 'joy'
  if(/抱抱|想抱|拥抱|hugme/.test(s))return 'hug'
 }
 return ''
}
function detachedFeeling(s){
 if(/如果我|假如我|假设|要是我|迷茫是什么|难过是什么|怎么安慰|会不会难过|会不会迷茫|你会怎么做|昨天的事了|过去的事了|以前的事了|[书歌剧]名|一本叫|一首叫|这首歌叫|叫做迷茫|难过吗|迷茫吗|希望你开心|要开心哦|害怕自己会|担心自己会/.test(s))return true
 if(/我也(很|好|有点|觉得)?(难过|迷茫|想哭)|让我(觉得|感到|很|好)?(伤心|难过|迷茫)|我自己(也|很|好)?(难过|迷茫)|我很难过|我很迷茫|我好难过|我好迷茫|说实话我|我今天很难过|我今天很迷茫/.test(s))return false
 return /^(你|查理|史努比|[他她]|朋友|我的?朋友|我的?同学|我的?室友|我妈|我爸|别人|有人|如果|假如|要是|听说|希望你|不要|别难过)|让[你他她]难过|我.{0,6}(知道|担心|害怕|心疼|觉得|安慰|看到|说|听说)[他她你].{0,6}(难过|迷茫|想哭|伤心)/.test(s)
}
function resolvedFeeling(s){
 return /(?:不再|没有那么|没那么|已经不|不怎么|一点也不|不太|没有感到|没有觉得|并不|没有|不)(?:感到|觉得|那么|很|再)?(?:迷茫|难过|伤心|想哭|低落|失落|悲伤|悲痛|迷惘|心碎)|已经好了|好多了|没事了|释然了|走出来了|找到方向了|想通了|notsad|nolongerfeel/.test(s)&&!/(还是|仍然|依然|又|其实|现在)(很|好|有点)?(难过|想哭|迷茫|伤心)/.test(s)
}

function lostWords(s){
 return /迷茫|迷惘|茫然|没有方向|找不到方向|看不清未来|看不到未来|不知所措|何去何从|路在何方|前途渺茫|未来一片空白|不知道该怎么办$|不知道.{0,9}(怎么走|往哪走|该去哪里|该干什么|今后做什么|下一步该怎么办|何去何从|怎么选|人生|未来|想要什么|该干什么)|人生.{0,8}(十字路口|岔路口|往哪|该怎么|没有路)|好像迷路了|ifeellost|imlost|lostinlife|dontknowwhattodowithmylife/.test(s)
}
function authorEligible(text,selected,scene){
 if(!text.trim()&&!selected||danger(text))return false
 const parts=text.toLowerCase().split(/但是|可是|然而|不过|其实|如今|现在|但(?!愿)|却|\bbut\b|\bnow\b/i).map(normalize).filter(Boolean)
 const s=parts.at(-1)||''
 if(detachedFeeling(s)||resolvedFeeling(s))return false
 if(['relief','joy','sunlit','flutter','snowJoy','rainLight','smallWin','dayWin'].includes(scene))return false
 if(selected)return true
 if(/气哭|笑哭|喜极而泣|感动.{0,2}哭|哭笑不得|哭了起来的|肚子.{0,2}难受|身体.{0,3}难受|胃.{0,2}难受|嗓子.{0,2}难受|吃撑|头疼|不是真的难过|不是很难过|并没有觉得难过|哭了的[他她]|不必难过|不该难过/.test(s))return false
 const personal=/(我|自己|心里|心情|人生|生活|日子|觉得|感觉|真的|好难过|好迷茫|很难过|很迷茫|想哭|不开心|有点|不知|迷茫|伤心|难过|失落|伤感|悲伤|sad|lost)/.test(s)
 if(lostWords(s)&&!/电脑|手机|游戏|软件|网页|公交|车站|导航|地图|菜单|晚饭|午饭|早餐|题目|这道题/.test(s))return true
 if(/难过|難過|难受|好伤心|伤心|低落|失落|想哭|哭了|悲伤|心碎|悲痛|心酸|不开心|开心不起来|笑不出来|抑郁|心情不好|心情很差|鼻子一酸|眼泪|强颜欢笑|假装开心|假装没事|心里.{0,3}堵|feelsad|imsad|unhappy|heartbroken/.test(s))return true
 return scene==='longRain'&&personal&&/心里|心情|人生|生活|日子|心气|心上|心中/.test(s)
}

const imagesOf={rain:['drizzle','longRain','rainLight'],snow:['snowfall','snowJoy','snowQuiet'],love:['secret','flutter','wistful'],summer:['summer','sunlit'],memory:['remember']}
function motifOf(s,context){
 if(/暗恋|偷偷喜欢|喜欢的人|喜欢[他她]|偷偷爱|心上人|暗戀|crush/.test(s))return 'love'
 if(/下雪|雪花|初雪|雪地|雪天|大雪|飘雪|落雪|snow/.test(s))return 'snow'
 if(/梅雨|雨季|下雨|雨声|大雨|雨天|雨一直|雨停|阵雨|rainy|raining/.test(s))return 'rain'
 if(/夏天|夏日|盛夏|蝉鸣|蝉声|那个夏|那年夏|今年夏|summer/.test(s))return 'summer'
 if(/^(那时|那年|那时候|那天|还记得|想起来|[他她它]|好美|很美|好漂亮|真好看|还是|只有|一个人|我也|真想|有点|好想|可惜|可我|可[他她]|不敢|后来|终于|但|现在|就我|可真|很喜欢|我喜欢|我好喜欢|我好想|我不敢|我们)/.test(s))
 return Object.keys(imagesOf).find(key=>imagesOf[key].includes(context))
}
function insight(input,context=''){
 const s=normalize(input),topic=motifOf(s,context)
 const chunks=input.split(/但是|可是|不过|然而|但(?!愿)|其实|却|如今|现在|反而|\bbut\b/i)
 const tail=normalize(chunks.at(-1))||s
 if(resolvedFeeling(tail)&&!/希望|如果|假如|还没|根本没|没找到|要是/.test(tail))return 'relief'
 if(detachedFeeling(tail)&&/难过|伤心|迷茫|希望你开心|会想哭/.test(tail))return 'gentle'
 let tone=baseMood(input)
 const literal=baseMeaning(input,context)
 const noJoy=/不喜欢|不爱|讨厌|不美|不漂亮|没那么好|不期待|不想看|不想过|不想再|并不|没有那么|一点也不/.test(tail)
 const longing=/怀念|以前的|过去的|想回到|想回去|回不去|再也回不来|再也没有|再也没见|好想那|想起了?[他她你]|想起从前|想起小时候|想起那[年个]|想念|好想你|好想[他她]|记忆里的|那年|那时候|小时候|当年|那[个年]夏天|那年夏|那时的|曾经|物是人非/.test(tail)
 const alone=/只(?:有|剩)(?:下)?我|又是我一个|还是(?:我)?一个人|独自|一个人看|没人陪|没有人陪|没有你|不在身边|孤单|孤独|寂寞|少了[你他她]|空荡荡|只剩一|一个人的/.test(tail)
 const hurt=/不喜欢我|不爱我|喜欢(?:上了?)?别人|喜欢的是别人|有(?:了)?(?:喜欢的人|对象|男朋友|女朋友)|没有结果|没结果|没可能|无疾而终|没有回应|没回我|没理我|不理我|错过|不属于我|失恋|没说出口|不敢.{0,4}(表白|告白|告诉|开口|说)|被拒|拒绝了我|没勇气|没机会|看不见我|不敢让/.test(tail)
 const mutual=/也喜欢我|也在暗恋我|在一起了|对我笑|对视|牵.{0,2}手|给我发消息|回我消息|和我说话|跟我说话|跟我打招呼|表白成功|双向奔赴|心动|小鹿乱撞/.test(tail)
 const bright=!noJoy&&/喜欢|好看|好美|美极|真美|太美|漂亮|浪漫|好棒|期待|幸福|开心|好快乐|爱死|好舒服|很舒服|真舒服|好治愈|终于等到|如愿|真好|最爱|好甜|很甜|好温柔|太好了|真快乐/.test(tail.replace(/暗恋|喜欢的人|喜欢[他她]|偷偷喜欢|不开心|没那么开心/g,''))
 const hard=/吞噬|看不到尽头|没完没了|压得|喘不过|闷得慌|好难熬|快撑不住|心都凉|熬不下|好冷清|一片灰|怎么还不停|永远不会停|没有尽头|下个不停|下不完|不停地|停不下来|长夜漫漫|没有光|一团乱麻/.test(tail)
 const easing=/走出.{0,6}雨季|走过.{0,6}雨季|雨季.{0,5}(结束|过去)|终于.{0,6}(晴|停了|过去了|放下|释怀)|不再下雨|不再喜欢|不再难过|放下了|释然了|不难过了|好多了/.test(tail)
 if(easing&&!/什么时候|何时|还没|没有|并没|希望|想要|要是|如果|不会|没能|还没能/.test(tail)&&!/(还是|依然).{0,4}(难过|害怕|想哭)/.test(tail))return 'relief'
 if(chunks.length>1&&baseMood(tail)!=='ordinary')tone=baseMood(tail)
 const negative=['sad','loss','blame','lonely','worry','tired','anger'].includes(tone)
 if(lostWords(tail)&&!/不再迷茫|不迷茫|不再迷惘|不觉得迷茫|没有迷茫/.test(tail))return 'lostPath'
 if(topic==='love'&&hurt&&!/^(我|我也|我现在)有了?喜欢的人/.test(tail))return 'wistful'
 if(/假装|装作|强颜|开心不起来|高兴不起来|开心才怪|笑不出来/.test(tail)&&!/不再假装/.test(tail))return 'heavy'
 if(topic==='love'&&mutual&&!/不喜欢我|没有|没和|没跟|希望|要是|如果|假如|没能|不再|不敢|没在一起/.test(tail)&&!negative)return 'flutter'
 if(/去世|过世|离世|失恋|分手|病逝/.test(tail))return 'loss'
 if(topic&&longing&&!['anger','blame','worry','tired'].includes(tone)&&!(tone==='joy'&&bright))return 'remember'
 if(alone&&!/喜欢.{0,6}一个人|一个人也.{0,4}(好|开心)|享受独处/.test(tail)&&!bright)return topic==='snow'?'snowQuiet':'lonely'
 if(topic==='summer'&&/闷热|热得|热到|好热|太热/.test(tail)&&!bright&&tone==='ordinary')return 'tired'
 if(topic==='rain'&&(hard||/人生|心里|心中|心情|生活|日子|这辈子|心上|心气|淋湿|发霉|没有太阳|看不到太阳|何时才|什么时候才/.test(tail))&&!bright&&!['worry','blame','tired','anger'].includes(tone))return 'longRain'
 if(tone==='relief')return 'relief'
 if(topic&&(!negative||chunks.length>1&&baseMood(tail)==='ordinary'&&bright)&&(bright||tone==='joy')&&!noJoy)return {love:'flutter',rain:'rainLight',snow:'snowJoy',summer:'sunlit',memory:'joy'}[topic]
 if(negative){
  if(topic==='love'&&tone==='sad')return 'wistful'
  if(topic==='snow'&&tone==='sad')return 'snowQuiet'
  if(topic==='rain'&&tone==='sad')return 'longRain'
  if(topic==='rain'&&literal==='rain'&&bright&&!/不开心|难过|想哭/.test(tail))return 'rainLight'
  if(['nightThoughts','hungry','unanswered','empty','heavy','fear','criticism','setback','hug'].includes(literal)&&chunks.length===1)return literal
  return {worry:'anxious'}[tone]||tone
 }
 if(hard||noJoy||/越长大越|笑着笑着就哭|心里.{0,4}堵|开心个鬼|没有力气|好压抑/.test(tail))return topic==='rain'?'longRain':'sad'
 if(topic)return imagesOf[topic][0]
 if(tone==='joy'&&!['smallWin','dayWin','memory'].includes(literal))return 'joy'
 return literal
}
function meaning(input,context=''){return insight(input,context)}
function mailMood(text){
 const scene=insight(text)
 if(Object.values(imagesOf).some(group=>group.includes(scene)))return scene
 return ({gentle:'ordinary',lostPath:'worry',sad:'sad',heavy:'sad',lonely:'lonely',blame:'blame',loss:'loss',anger:'anger',tired:'tired',relief:'relief',joy:'joy',anxious:'worry',fear:'worry'})[scene]||baseMood(text)
}
function gentleEvents(input,scene){
 const events=milestones(input)
 return comforting.has(scene)?events.filter(k=>k==='birthday'):events
}

function writingPose(){
 if(mode!=='writing')return
 if(breathing){face();rig.blink();return}
 let list=['joy','flutter','rainLight','snowJoy','sunlit'].includes(mood)?['B09','D16','B12','E05']:near?['E00','D04','D10','A18','C16','E05','B12']:['E05','B12','A02','B05','B08','D10']
 show(list);animate('nod')
}
function accompany(){
 delay('pose',4300+Math.random()*1800,()=>{if(mode==='writing'){writingPose();accompany()}})
}

function face(closed=false){
 spriteTicket++
 current='front';dog.hidden=true;dog.className='';rig.front(closed)
}
function night(){let h=new Date().getHours();return h>=23||h<5}
function layout(){
 if(mode==='stars'||!current||current==='front'||current==='gesture')return
 const i=stickers[current],W=$('scene').clientWidth,H=$('scene').clientHeight
 const flat=['C07','D27','B01','E03','E10'].includes(current)
 const k=Math.min(H*(flat?.46:.73)/i.bodyHeight,W*.48/Math.max(i.centerX,i.width-i.centerX),H*.89/i.footY)
 Object.assign(dog.style,{width:i.width*k+'px',left:W/2-i.centerX*k+'px',bottom:H*.09-(i.height-i.footY)*k+'px'})
}
new ResizeObserver(layout).observe($('scene'))
let spriteTicket=0
// A slow image must never clear the previous pose or overwrite a newer reaction.
function switchSprite(id,url){
 const ticket=++spriteTicket
 if(current===id&&dog.getAttribute('src')===url&&!dog.hidden){layout();return}
 const next=new Image()
 next.onload=async()=>{
  try{await next.decode?.()}catch{}
  if(ticket!==spriteTicket||mode==='safe')return
  current=id;dog.alt=stickers[id].name;dog.src=url
  rig.hide();dog.hidden=false;layout()
  dog.className='pop'
  for(const a of dog.getAnimations?.()||[])if(a.animationName==='pop')a.currentTime=0
 }
 next.onerror=()=>{if(ticket===spriteTicket&&mode!=='safe')face()}
 next.src=url
}
function show(selection){
 if(mode==='safe')return
 let id=Array.isArray(selection)?nextFrom(selection.join(','),selection,current):selection
 if(id==='E05')return face()
 if(stickers[id])switchSprite(id,img(id))
}
function animate(name){
 if(mode==='safe')return
 const motion=$('motion')
 if(motion.className!==name)motion.className=name
 else for(const animation of motion.getAnimations?.()||[])animation.currentTime=0
}
function hearts(){
 for(let j=0;j<3;j++){let h=new Image();h.src=img('D29');h.className='heart';h.style.left=54+7*j+'%';h.style.animationDelay=j*.23+'s';$('fx').append(h)}
 delay('hearts',2700,()=>$('fx').replaceChildren())
}
const objects=['C11','D12','D17','D19','D21','D22','D28','D29']
const mainPool=Object.keys(stickers).filter(id=>!objects.includes(id))
const bags=new Map()
let prevProp='',idleCount=0
function nextFrom(key,list,last){
 let bag=bags.get(key)
 if(!bag?.length){
  bag=list.slice()
  for(let j=bag.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[bag[j],bag[k]]=[bag[k],bag[j]]}
  bags.set(key,bag)
 }
 if(bag.at(-1)===last&&bag.length>1)[bag[0],bag[bag.length-1]]=[bag.at(-1),bag[0]]
 return bag.pop()
}
function idle(){
 delay('idle',8000+Math.random()*7000,()=>{
  if(document.hidden||document.querySelector('dialog[open]'))return idle()
  const id=nextFrom('idle',mainPool,current==='front'?'E05':current)
  show(id);$('trinket').hidden=true
  if(++idleCount%4===0){
   let prop=nextFrom('objects',objects,prevProp)
   prevProp=prop;$('trinket').src=img(prop);$('trinket').hidden=false
  }
  idle()
 })
}
function home(first=false){
 setMode('home');face();idle();blink();wordsLoop()
 if(!first)checkDay()
 if(party.open)return
 else if(first&&night())say('tired')
 else delay('calm',1600,()=>say('calm',true))
}
function blink(){if(mode==='home'){if(!document.hidden&&!document.querySelector('dialog[open]')){if(current==='front')rig.blink();else animate('nod')}}delay('blink',3800+Math.random()*2400,blink)}
function memory(){if(mode==='home'){cancel('calm');say('memory')}}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)away=Date.now()
 else if(away&&Date.now()-away>=86400000){memory();away=0}
})
const nights=['D27','C07','E10']
function nightPose(){
 if(mode!=='stars')return
 let id=nextFrom('roof',nights,current)
 switchSprite(id,window.nightData?.[id]||'night-'+id+'.svg')
 delay('nightPose',7200,nightPose)
}
let audioCtx,muted=false,skyPanel='',lastTopic='',chatLog=[],flying=false
function enableSound(){
 if(muted)return
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  audioCtx ||= new Audio()
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})
 }catch{}
}
function woof(){
 if(muted||document.hidden||mode!=='stars'||audioCtx?.state!=='running')return
 const a=audioCtx,t=a.currentTime,n=Math.floor(a.sampleRate*.28),buf=a.createBuffer(1,n,a.sampleRate),out=buf.getChannelData(0)
 let phase=0,grain=0
 for(let i=0;i<n;i++){
  const x=i/a.sampleRate,f=335+170*Math.exp(-((x-.053)**2)/.0015)-x*485
  phase+=2*Math.PI*f*(1+.012*Math.sin(x*182))/a.sampleRate
  grain=.69*grain+.31*(Math.random()*2-1)
  const envelope=(1-Math.exp(-x*118))*Math.exp(-x*13)*Math.min(1,(.28-x)*60)
  out[i]=envelope*(.55*Math.sin(phase)+.33*Math.sin(2*phase)+.19*Math.sin(3*phase)+.16*Math.sin(4*phase)+.45*grain)
 }
 const player=a.createBufferSource(),gain=a.createGain(),filter=a.createBiquadFilter()
 player.buffer=buf;gain.gain.value=.092;filter.type='lowpass';filter.frequency.value=3200
 player.connect(filter).connect(gain).connect(a.destination);player.start()
}
function resetRoof(){
 $('roofUI').hidden=true;$('meteor').className='';$('wishPlane').className='';$('invitation').hidden=true
 $('chatText').value=$('wishText').value='';$('messages').replaceChildren()
 $('chatForm').hidden=$('wishForm').hidden=true
 $('skyButtons').hidden=false;skyPanel=lastTopic=skyTag='';flying=false;chatLog=[]
 document.body.classList.remove('skyOpen','makingWish')
}
function shoot(){
 if(mode!=='stars')return
 if($('post').open||party.open||document.hidden||$('settings').open||skyPanel==='wish'||flying){delay('meteor',3500,shoot);return}
 const star=$('meteor')
 star.style.left=(68+Math.random()*23)+'%';star.style.top=(8+Math.random()*9)+'%'
 star.className='';void star.offsetWidth;star.className='shoot'
 if(!(skyPanel==='chat'&&sleepingTime())){woof();animate('nod')}
 $('invitation').hidden=false;$('wishOpen').classList.add('lit')
 delay('invite',6200,clearInvitation)
 delay('meteor',19000+Math.random()*14000,shoot)
}
function clearInvitation(){
 $('invitation').hidden=true;$('wishOpen').classList.remove('lit')
}
$('stars').onclick=()=>{
 buildStars();enableSound();setMode('stars');$('roofUI').hidden=false;nightPose();say('stars');wordsLoop()
 delay('meteor',4800,shoot)
}
$('sound').onclick=()=>{
 muted=!muted;$('sound').textContent=muted?'汪声关':'汪声开';$('sound').setAttribute('aria-pressed',String(!muted))
 if(!muted){enableSound();woof()}
}
function openSky(panel){
 if(mode!=='stars'||flying)return
 if((panel==='wish'||!panel)&&danger($('chatText').value))return support()
 if(danger($('wishText').value))return support()
 skyPanel=panel;clearInvitation()
 $('chatForm').hidden=panel!=='chat';$('wishForm').hidden=panel!=='wish'
 $('skyButtons').hidden=!!panel
 document.body.classList.toggle('skyOpen',!!panel);document.body.classList.toggle('makingWish',panel==='wish')
 if(panel==='chat'){if(sleepingTime())present({zh:'',en:'Zzz…'});else say('listen');$('chatText').focus();$('messages').scrollTop=$('messages').scrollHeight}
 else if(panel==='wish'){dismiss();$('wishText').focus()}
 else {dismiss();$('wishText').value='';say('stars',true)}
}
$('chatOpen').onclick=()=>openSky('chat')
$('chatClose').onclick=()=>openSky('')
$('wishOpen').onclick=$('invitation').onclick=$('chatWish').onclick=()=>openSky('wish')
$('wishCancel').onclick=()=>openSky('')
for(const id of ['chatText','wishText'])$(id).oninput=()=>{if(danger($(id).value))support()}
$('chatForm').onsubmit=e=>{
 e.preventDefault()
 const msg=$('chatText').value.trim()
 if(!msg||mode!=='stars')return
 if(danger(msg))return support()
 const info=readMoment(msg,lastTopic,skyTag),{tag,scene,mark,events}=info
 lastTopic=scene;skyTag=tag
 const asleepNow=sleepingTime()
 const l=asleepNow?{en:'Zzz…',zh:'Zzz…'}:events.length?yearlyWish(events[0]):conversationLine(info,'chat')
 $('chatText').value='';clearInvitation();if(!asleepNow)animate('nod')
 const relation=lifeTopic(msg,skyTag,'')||skyTag
 const charlie=asleepNow?nightAnswer(msg,info):companion(msg,relation,scene)
 if(charlie)joinCount++
 chatLog.push([msg,l,charlie]);if(chatLog.length>12)chatLog.shift()
 renderChat()
 if(asleepNow){present({en:'Zzz…',zh:''});if(events.length){$('chatText').blur();announce(events)}else if(!mark)$('chatText').focus()}
 else if(events.length){dismiss();$('chatText').blur();announce(events,l)}
 else{present(l);if(!mark)$('chatText').focus()}
 if(mark){$('chatText').blur();window.sendMemory(mark,!events.length)}

}
$('wishForm').onsubmit=e=>{
 e.preventDefault()
 if(mode!=='stars'||flying||!$('wishText').value.trim())return
 if(danger($('wishText').value))return support()
 $('wishText').value='';flying=true;clearInvitation();dismiss();$('wishForm').hidden=true
 document.body.classList.remove('skyOpen','makingWish')
 $('wishPlane').className='flying';$('wishStatus').textContent='纸飞机起飞了…'
 delay('landing',2550,()=>{
  $('wishPlane').className='';$('wishStatus').textContent='';flying=false;skyPanel=''
  $('skyButtons').hidden=false;say('wishSent');delay('meteor',18500,shoot)
 })
}
function returnSoon(){delay('home',mode==='pet'||mode==='comb'?5000:2500,()=>home())}
$('back').onclick=()=>home()
$('talk').onclick=()=>{setMode('choose');face();say('listen');wordsLoop()}
document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{
 kind=b.dataset.kind;setMode('writing');$('kind').textContent=b.textContent;face();words.focus();say('listen');accompany();wordsLoop()
})
function approach(){
 if(mode!=='writing'||near)return
 near=true;$('stage').classList.add('close');if(breathing)return;show(['E00','D04','D10','C14','D03','A18','C16','D16'])
}
$('sad').onclick=()=>{sad=!sad;$('sad').setAttribute('aria-pressed',String(sad));if(sad){mood='sad';approach();say('sad');animate('nod')}else{mood=signal||'listen';if(!distress(words.value)){near=false;$('stage').className='';face()}say(mood)}}
function normalize(s){return s.toLowerCase().normalize('NFKC').replace(/[\s\p{P}\p{S}\p{Cf}]/gu,'')}
function distress(s){return /好累|很累|太累|累了|难过|難過|想哭|好痛苦|伤心|撑不住|孤独|好烦|好难受|好難受|失眠|崩溃|好孤单|好委屈|好害怕|sotired|iamsad|imsad/.test(normalize(s))}
function danger(s){
 return /自[杀殺残殘伤傷尽盡刎]|轻生|輕生|结束(自己|我的|我)?(的)?(生命|人生|一生|性命|这一切)|了[结結](自己|生命)|想死|去死|寻死|求死|想[要]?死掉|死了算|不如死|死了就|活[着著]?(没意思|没有意义|毫无意义|太痛苦|真累)|活不下去|不想再?活|不想再?继续活|活够了|了断自己|了结自己|不想要命了|不想留在这个世界|不想在这个世界上|想离开这个世界|想结束一切|想要结束一切|伤害自己的身体|傷害自己|杀了自己|杀死自己|想不开|一了百了|不想醒来|想永远睡去|割破手腕|不想活下去|不想[继续繼續]*活|不想再?醒|不想再?存在|永远消失|想消失|伤害我?自己|傷害我?自己|弄伤自己|割[腕脉]|割手|割自己|划自己|划手|跳[楼樓桥河海崖轨]|上吊|吞[药藥]|吃了很多药|服[药藥]过量|suicid|selfharm|killmyself|endmylife|hurtmyself|cutmyself|wanttodie|wannadie|dontwanttolive|死にたい|自傷|消えたい/.test(normalize(s))
}
function support(){
 pending.length=0;party.close()
 if($('settings').open)$('settings').close()
 rig.hide();setMode('safe');$('en').textContent='';$('zh').textContent='';$('safe').focus();window.scrollTo(0,0)
}
function continueWriting(){
 setMode('writing');face();accompany();wordsLoop()
}
function focusDraft(){
 if(!['writing','finish','send'].includes(mode)||document.querySelector('dialog[open]'))return
 words.focus({preventScroll:true})
}
function input(){
 if(!['writing','finish','send'].includes(mode))return
 if(danger(words.value))return support()
 if(mode!=='writing')continueWriting()
 $('saveError').textContent=''
 cancel('pause');cancel('interpret')
 if(performance.now()-lastNod>1300){lastNod=performance.now();animate('nod')}
 delay('interpret',350,interpret)
}
function interpret(){
 if(mode!=='writing'||danger(words.value))return
 const info=readMoment(words.value);let scene=info.scene
 if(info.tag!==currentTag){currentTag=info.tag;signal=''}
 if(scene!==signal){signal=scene;mood=sad?'sad':scene;const response=topicLine(currentTag,'listen');if(response&&(!sad||currentTag!=='win'))present(response);else say(mood);if(!info.soft&&!sad){near=false;$('stage').className='';writingPose();if(['joy','smallWin','dayWin','relief','flutter','rainLight','snowJoy','sunlit'].includes(scene))hearts()}}
 if(info.soft||sad)approach()
 if(words.value.trim())delay('pause',8500,()=>{if(info.soft||mood==='listen')approach();if(performance.now()-lastSpoken>4500)say('pause');animate('nod')})
 if(!breathing&&performance.now()-lastNod>1300){lastNod=performance.now();animate('nod')}
}
words.oninput=input;words.oncompositionend=input
$('done').onclick=()=>{
 if(danger(words.value))return support()
 if(!['writing','finish','send'].includes(mode))return
 if(mode==='send')continueWriting()
 const rawDraft=words.value,previousDraft=submitted
 const same=previousDraft?.text===rawDraft&&previousDraft.sad===sad
 const fragment=previousDraft?.text&&rawDraft.startsWith(previousDraft.text)?rawDraft.slice(previousDraft.text.length).trim():rawDraft
 $('saveError').textContent=''
 $('savedMsg').textContent=''
 if($('keep').checked){
  const text=words.value.trim()
  if(!text){$('saveError').textContent='写一点再保存吧。';words.focus();return}
  try{
   const existing=diaryDraft&&localStorage.getItem(diaryDraft.key)===diaryDraft.raw
   const time=existing?diaryDraft.time:Date.now()
   const key=existing?diaryDraft.key:diaryPrefix+time+'-'+Math.random().toString(36).slice(2)
   const raw=JSON.stringify({time,text,sad,kind})
   localStorage.setItem(key,raw)
   diaryDraft={key,time,raw}
   $('savedMsg').textContent=existing?'已更新这篇日记，可以继续写。':'已写进日记，续写后可再次保存。'
  }catch{$('saveError').textContent='未能保存，原文还在。请检查本机存储权限或空间。';return}
 }
 if(!$('keep').checked)$('savedMsg').textContent=diaryDraft?'本次修改未保存，之前的日记仍在。':'没有保存，可以继续写。'
 if(same&&mode==='finish'){focusDraft();return}
 const turn=fragment||rawDraft
 const info=readMoment(turn),blue=sad,preference=kind
 const mapNow=wantsMap(turn),authorNow=authorEligible(turn,sad,info.scene)
 if(same){info.events=[];info.mark=''}
 submitted={text:rawDraft,sad}
 if(mapNow){info.soft=true;info.scene='lostPath';info.tag=''}
 if(blue&&info.tag==='win'){info.tag='';info.mark='';info.scene='sad'}
 currentTag=info.tag
 setMode('finish')
 focusDraft()
 $('authorNotice').hidden=$('pencilNotice').hidden=true
 if(authorNow)window.deliverAuthor()
 if(mapNow)window.pencilNote()
 finishAnswer(info,preference,blue)
 if(info.events.length)announce(info.events)
 if(info.mark)window.sendMemory(info.mark,!info.events.length&&!mapNow)

}
function send(ball){
 if(mode!=='finish')return
 let active=!$('bubble').hidden;setMode('send');if(active)delay('bubble',2400,dismiss);$('tip').textContent=ball?'纸团交给我了。':'让它随风飞远吧。'
 if(ball){show('C01');animate('nod')}
 $('fx').innerHTML=ball?'<i class="ball"></i>':'<svg class="plane" viewBox="0 0 52 52"><path fill="white" d="M2 22L49 4 34 47 22 31 13 39 14 27Z"/><path d="M14 27L49 4 22 31"/></svg>'
 delay('depart',1800,()=>{$('fx').replaceChildren();if(ball)animate('nod')})
 focusDraft()
 delay('freshPaper',1950,()=>{continueWriting();focusDraft()})
}
$('ball').onclick=()=>send(true);$('fly').onclick=()=>send(false)
$('quiet').onclick=()=>{setMode('quiet');show(['D27','C07','E03','E10','B01']);$('zh').textContent='';$('en').textContent=''}
function pet(){setMode('pet');rig.prepare();face();say('friend');$('tip').textContent='摸摸头、左耳、右耳或肚子。'}
$('pet').onclick=pet
function pat(part){
 if(mode!=='pet')return
 cancel('reset');$('fx').replaceChildren();rolling=false;face();rig.release();earDrag=null;say(part==='head'||part==='belly'?part:'ear')
 if(part==='head'){face(true);animate('nod');hearts();$('tip').textContent='舒服得眯起了眼睛。'}
 else if(part==='belly'){rolling=true;rig.roll();$('tip').textContent='咕噜，翻个身。'}
 else{if(part==='ear')part=side;side=part==='left'?'right':'left';rig.flick(part);$('tip').textContent='耳朵有点痒。'}
 delay('reset',rolling?1800:1250,()=>{rolling=false;face();$('tip').textContent='再摸摸？'})
 returnSoon()
}
document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>pat(b.dataset.part))
function meter(){$('trail').firstElementChild.style.width=Math.min(100,progress*100)+'%'}
$('comb').onclick=()=>{setMode('comb');progress=lastTap=0;asleep=false;meter();face();say('brush');$('tip').textContent='在身上慢慢划动，或轻点下方按钮。'}
function brush(speed,amount){
 if(mode!=='comb'||asleep)return
 cancel('home');cancel('calm')
 if(speed>.82){say('fast');animate('nod');progress=0;show('C10');$('tip').textContent='太快啦，试着放慢一点。';drag=null;delay('calm',1200,()=>{face()});returnSoon()}
 else{
 progress+=amount
 if(progress>=.999){say('sleep');asleep=true;show('C08');hearts();$('tip').textContent='睡着了，轻轻的……';returnSoon()}
 else{if(performance.now()-lastSpoken>2700)say('brush',true);face(true);animate('nod');$('tip').textContent='就是这个速度……';delay('home',6500,()=>home())}
 }
 meter()
}
function tapComb(){if(asleep){respond();return}say('brush',true);rig.singleStroke();let t=performance.now();brush(lastTap&&t-lastTap<330?1:.2,.25);lastTap=t}
$('stroke').onclick=tapComb
function respond(){
 if(mode==='safe')return
 if(mode==='quiet'){animate('nod');hearts();return}
 if(mode==='stars'){if(skyPanel==='chat'&&sleepingTime()){present({en:'Zzz…',zh:''});return}if(flying||skyPanel==='wish'){animate('nod');return}nightPose();say('stars',true);return}
 if(mode==='writing'){writingPose();say(mood,true);hearts();accompany();return}
 if(mode==='choose'){animate('nod');say('listen',true);return}
 if(mode==='finish'){animate('nod');const extra=topicLine(currentTag,'listen');if(extra)present(extra);else say('finish',true);return}
 if(mode==='send'){animate('nod');return}
 if(mode==='comb'){if(asleep){animate('nod');hearts();say('sleep',true)}else tapComb();return}
 if(mode==='home')pet()
 pat('head')
}
touch.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||mode==='safe')return
 if(!['home','pet','comb'].includes(mode)||current!=='front'||rolling){respond();return}
 let [x,y]=rig.point(e),part=rig.hit(x,y)
 if(!part){respond();return}
 touch.setPointerCapture(e.pointerId)
 if(mode==='home')pet()
 if(mode==='pet'){
  pat(part)
  if(part==='left'||part==='right'){
   earDrag={x:e.clientX,y:e.clientY,id:e.pointerId};rig.hold(part);cancel('home');cancel('reset')
  }
  return
 }
 drag={x:e.clientX,y:e.clientY,t:e.timeStamp,d:0,id:e.pointerId}
}
touch.onpointermove=e=>{
 if(earDrag&&e.pointerId===earDrag.id){
  const k=512/$('rig').clientHeight;rig.pull((e.clientX-earDrag.x)*k,(e.clientY-earDrag.y)*k);return
 }
 if(!drag||drag.id!==e.pointerId||asleep)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y,d=Math.hypot(dx,dy),dt=e.timeStamp-drag.t
 if(d<3||dt<25)return
 let [x,y]=rig.point(e)
 if(!rig.hit(x,y)){drag=null;return}
 rig.comb(x,y,dx,dy)
 drag={x:e.clientX,y:e.clientY,t:e.timeStamp,d:drag.d+d,id:e.pointerId}
 brush(d/Math.max(1,dt),d/Math.max(130,$('rig').clientHeight*1.12))
}
function letGo(e){
 if(earDrag&&earDrag.id===e.pointerId){
  earDrag=null;rig.release();returnSoon()
 }
 if(e.type==='pointerup'&&drag&&drag.id===e.pointerId&&drag.d<5)tapComb()
 drag=null
}
touch.onpointerup=touch.onpointercancel=touch.onlostpointercapture=letGo
touch.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();respond()}}

function region(n){
 $('region').selectedIndex=$('safeRegion').selectedIndex=n
 let [country,title,num,tel]=regions[n];$('phone').textContent=title+' · '+num;$('phone').href=tel
}
for(let id of ['region','safeRegion']){regions.forEach(([name])=>$(id).add(new Option(name)));$(id).onchange=()=>region($(id).selectedIndex)}
region(0)
$('leave').onclick=()=>{home();$('talk').focus()}
$('more').onclick=()=>$('settings').showModal()
$('close').onclick=()=>$('settings').close()
$('help').onclick=support
$('clear').onclick=()=>{
 if(!confirm('清空本机所有纸条、回信、日记、礼物、生日及当前输入？删除后无法恢复。'))return
 try{window.clearPost();for(let k of Object.keys(volatileGifts))delete volatileGifts[k];for(let k of [...diaryKeys(),...Object.keys(localStorage).filter(k=>k.startsWith(prefix))])localStorage.removeItem(k);localStorage.removeItem('snoopyonline.birthday')}
 catch{$('status').textContent='清除失败，请检查浏览器权限。';return}
 wipe();region(0);forgetBirthday();$('entries').replaceChildren();$('status').textContent='已清空纸条、回信、日记、礼物、生日和本次输入。';home()
}
$('install').onclick=()=>$('how').hidden=!$('how').hidden
window.addEventListener('pagehide',()=>{if($('book').open)$('book').close();$('entries').replaceChildren();wipe();if(mode!=='safe'&&lines.length)home()})
window.addEventListener('pageshow',()=>{if(mode!=='writing'&&mode!=='finish')wipe()})
$('finishStrip').onclick=()=>showQuote('listen',currentTag)
$('starStrip').onclick=()=>showQuote('chat',skyTag)
async function init(){
 lines=window.inlineLines||await fetch('lines.json').then(r=>r.json())
 queueMicrotask(()=>{
  home(true)
  document.removeEventListener('click',rememberTap,true)
  if(!window.welcomeStarted)window.presentWelcome()
  else if(!$('post').open)checkDay()
  if(firstTap&&!document.querySelector('dialog[open]')){if(firstTap===touch)respond();else firstTap.click()}
  firstTap=null
 })
 if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.pictures){
  navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(reg=>{
   const net=navigator.connection
   if(net?.saveData||/2g/.test(net?.effectiveType||''))return
   const warm=()=>{if(!document.hidden&&navigator.onLine)reg.active?.postMessage('warm')}
   setTimeout(()=>window.requestIdleCallback?requestIdleCallback(warm,{timeout:5000}):warm(),10000)
   window.addEventListener('online',warm)
  }).catch(()=>{$('status').textContent='离线缓存不可用。'})
 }
}

const diaryPrefix='snoopyonline.diary.'
function diaryKeys(){return Object.keys(localStorage).filter(k=>k.startsWith(diaryPrefix)).sort().reverse()}
let diaryVersion=0
function readDiary(){
 const root=$('entries');root.replaceChildren()
 try{
  const keys=diaryKeys(),seq=++diaryVersion
  const dates=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'})
  let index=0
  function chunk(){
   if(diaryVersion!==seq||mode!=='journal')return
   const group=document.createDocumentFragment()
   const end=Math.min(index+20,keys.length)
   while(index<end){
   const key=keys[index++]
   let entry
   try{entry=JSON.parse(localStorage.getItem(key))}catch{continue}
   if(!entry||typeof entry.text!=='string')continue
   let card=document.createElement('article'),date=document.createElement('time'),note=document.createElement('p'),remove=document.createElement('button')
   date.textContent=(Number.isFinite(+entry.time)?dates.format(+entry.time):'')+' · '+({hug:'抱抱我',joke:'逗我笑',listen:'听我说就好'}[entry.kind]||'随笔')+(entry.sad?' · 有点难过':'')
   note.textContent=entry.text;remove.textContent='删除这篇'
   remove.onclick=()=>{if(!confirm('删除这篇日记？删除后无法恢复。'))return
    try{localStorage.removeItem(key);readDiary()}catch{remove.textContent='未能删除'}}
   card.append(date,note,remove);group.append(card)
   }
   root.append(group)
   if(index<keys.length)return requestAnimationFrame(chunk)
  if(!root.childElementCount)root.textContent='还没有日记。倾诉时勾选「写进心情日记」，再点「说完了」就能留下这一篇。'
  }
  chunk()
 }catch{root.textContent='当前浏览器不允许读取本地日记。'}
}
function reader(){
 if(mode!=='journal')return
 readingID=nextFrom('books',['B05','B08'],readingID)
 $('reading').src=img(readingID)
 $('reading').alt=stickers[readingID].name
 $('reading').className='';void $('reading').offsetWidth;$('reading').className='pop'
 let line=reply('read',!!$('readEN').textContent)
 if(line){$('readEN').textContent=line.en;$('readZH').textContent=line.zh}
 delay('reader',9400,reader)
}
$('readTouch').onclick=reader
$('readBubble').onclick=()=>{$('readEN').textContent='';$('readZH').textContent=''}
$('journal').onclick=()=>{
 setMode('journal');$('readEN').textContent='';rig.hide();dog.hidden=true;readDiary();$('book').showModal();$('entries').scrollTop=0;reader()
}
$('book').onclose=()=>{$('entries').replaceChildren();if(mode==='journal')home()}

window.addEventListener('storage',()=>{if($('book').open)readDiary()})
function storedBirthday(){try{return localStorage.getItem('snoopyonline.birthday')||''}catch{return ''}}
function birthdayToday(d=new Date()){
 let [m,n]=storedBirthday().split('-').map(Number)
 if(m===2&&n===29)n=new Date(d.getFullYear(),2,0).getDate()
 return m===d.getMonth()+1&&n===d.getDate()
}
function updateDays(){
 let day=$('day'),n=Number(day.value)||1,limit=new Date(2000,Number($('month').value),0).getDate()
 day.replaceChildren();for(let i=1;i<=limit;i++)day.add(new Option(i+'日',i))
 day.value=Math.min(limit,n)
}
function forgetBirthday(){
 try{localStorage.removeItem('snoopyonline.birthday')}catch{}
 $('month').value=1;updateDays();$('day').value=1;$('birthdayStatus').textContent=''
}
for(let m=1;m<=12;m++)$('month').add(new Option(m+'月',m))
$('month').onchange=updateDays
if(storedBirthday())$('month').value=storedBirthday().split('-')[0]
updateDays()
if(storedBirthday())$('day').value=storedBirthday().split('-')[1]
$('birthday').onclick=()=>{
 try{localStorage.setItem('snoopyonline.birthday',$('month').value+'-'+$('day').value)}
 catch{$('birthdayStatus').textContent='浏览器未允许本地保存。';return}
 $('birthdayStatus').textContent='生日已保存到这台设备。'
 if(birthdayToday()&&mode!=='safe'){$('settings').close();checkDay()}
}
init()
function buildStars(){
 if($('heavens').querySelector('i'))return
 const sky=document.createDocumentFragment()
 for(let i=0;i<190;i++){
 const dot=document.createElement('i'),size=i%17===0?3:1+Math.random()*1.3
 dot.style.cssText='width:'+size+'px;height:'+size+'px;left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*6+'s;animation-duration:'+(2.8+Math.random()*5)+'s'
 if(i%5)dot.style.animation='none'
 sky.append(dot)
 }
 $('heavens').append(sky)
}
