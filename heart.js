'use strict';
const lifeKinds=['first','finally','choose','role','again','together']
const relationTags=['friend','crush','couple','break']
const softTags=['quiet','miss','unfair','pressure','overtime','friend','couple','break','change','wait']
const profession=/(师|医生|大夫|医师|专家|民警|警察|辅警|消防员|公务员|事业编|职员|员工|程序员|研究员|运动员|乘务员|飞行员|乘警|护士|护工|记者|编辑|作家|画家|音乐家|歌手|演员|主播|运营|策划|经理|导演|助理|主管|班主任|负责人|店长|老板|书记|实习生|法官|检察官|军人|军官|会计|文员|销售|翻译|司机|店员|博主|志愿者|社工|保安|骑手|快递员|导游|客服|工人|木匠|自由职业者|摄影|设计|前端|后端|开发|教授|研究生|大学生|妈妈|爸爸)(了|啦|了呀|了呢|了啊|咯|喽|哦|呀|啊|呢)?$/
const badNews=/没(有)?(能|被|能被)?(进|考|上岸|过|通过|拿到|录|入|成功|找到|被选|收到|等到|要我)|落榜|落选|被刷|刷下|淘汰|挂了|挂科|差了?([一二两三四五六七八九十半几\d.]+)分|只差|失利|名落孙山|失败|考砸|收到好人卡|拒信|拒了|被拒|无缘|未(通过|录取|入围|上岸)|白考|没戏|没成|名单.{0,7}(没有我|没我|找不到我)|谢谢参与|陪跑|没达线|没到线|没及格|进不了|不及格|不合格|遗憾地通知|另谋高就|被鸽|毁约/
const hardEnding=/不及格|被分手|吵架|抑郁|受伤|扛不动|辞退|丢了工作|绝望|死了|死去|去医院|查出|离开人世|失望|进医院|生病|分手|失恋|离婚|去世|病危|被辞退|开除|被裁|失业|被甩|被抛弃|霸凌|确诊|住院|流产|家暴|出轨|背叛|被欺负|被骂|被打|哭|崩溃|失去|生病|过世|拒绝了我|伤害|被孤立|绝交|离开了我|被拉黑|车祸|撑不住|熬不住|扛不住|受不了|不想活/
function someoneElse(s){
 return /^(今天|昨天|刚刚|听说|恭喜|原来|刚才|我听说|我祝|其实|刚知道|我听|我知道|我的?|我家)*(他|她|你|别人|同事|室友|同学|朋友|好朋友|闺蜜|同桌|男朋友|女朋友|前任|姐姐|妹妹|哥哥|弟弟|表哥|表姐|妈妈|爸爸|孩子|别人|发小|对象)/.test(s)&&!/(而我|但我|我却|我也|我才|跟我|和我|我自己|让我|我跟|我和)/.test(s)
}
function achievement(input){
 if(danger(input))return ''
 const all=normalize(input)
 let mark='',other=false,hyp=false
 for(const part of input.toLowerCase().normalize('NFKC').split(/[，,。；;！!\n]|但是|可是|然而|不过/)){
  const s=normalize(part);if(!s)continue
  if(/(我|咱们)(和|跟).{1,14}(和好|在一起|结婚|复合|领证|订婚)/.test(s)&&!/希望|但愿|想跟|想和|没有|不能|没能|还没|不想|无法|想要|打算|计划|如果|要是|吗|[？?]/.test(part)){mark='together';continue}
  if(/我希望|我要是|如果我|我想当|我想做|以后想|我想成为|我打算当|我还想当|我想考|想去考|我想通过|我能当|我想要当/.test(s)&&!s.includes('决定')){hyp=true;continue}
  if(someoneElse(s)){other=true;continue}
  if(/^(而|但)?我/.test(s))other=false
  if(other)continue
  if(/如果|要是|假如|假设|做梦|梦见|希望|祝我|等我|想象|万一|假装|还没决定|并没有决定|没想好|还不确定|犹豫|还在考虑|想成为|打算当|想当|想考|要考上|能不能|梦想|愿望|比如|例如|要不要|决定不了|吗|么办|[?？]/.test(part)&&!s.includes('没想到我')){hyp=true;continue}
  if(hyp&&!/我(现在|终于|已经|真的)/.test(s))continue
  if(/不是|不再是|没能|差点|差一点|差那么一点|没当|没成为|没决定|并未|还没|没拿到|没通过|没找到|没收到|未能|没有|没考|没被|没上|没进|没成功|说不定|不可能/.test(s)||badNews.test(s)){if(badNews.test(s))mark='';continue}
  if(/(决定|终于|选择)(了)?(离开|放下|结束|分开|辞职|离职|分手|离婚|告别|断联|重新开始|走出|搬离|不再联系)/.test(s)){mark='again';continue}
  if(/喜极而泣|开心得哭|感动哭/.test(s))continue
  if(hardEnding.test(s)){mark='';continue}
  if(/决定|下定决心|我选择了|我打定主意/.test(s)){
   if(!/决定(了)?(今天|晚上|中午|去)?(吃|喝|睡|看剧|点外卖|买菜|休息一下|洗澡|穿|玩游戏)|决定了?$|决定不了|决定权|决定性/.test(s)&&s.length>=5)mark='choose'
   continue
  }
  if(/明年|明天|下次|有一天|我想要|将来|一定要|能考上|能当上|会成为|快要|马上就要|即将|等到(?!了?.{0,9}(录取|offer|通知书|结果|电话))|想做一名|不想当|考上以后|考上后|考上之前|很难考上|才能考上|终于要|不敢|以前|曾经/.test(s))continue
  if(/我们(终于|正式|又)?(在一起|和好|结婚|订婚|领证|复合|登记|牵手)|(我|今天|终于|^)(结婚|订婚|领证|求婚成功|表白成功|脱单|结了婚)|双方父母见面|(和|跟).{1,10}(和好了|在一起了|结婚了|成为朋友了)|gotmarried/.test(s)){mark='together';continue}
  if(/(我当|刚当|当上|当了|成为|成了|正式成|做了|做上了|转行做|开始当|开始做|如今是|现在是|已经是|正式是|终于是|是一名|是个|是一位|担任|入职当|就职于|被录用为)/.test(s)&&profession.test(s)&&!/当了.{1,6}年|干了.{1,6}年|想|要当|说我是/.test(s)||/(正式|顺利|终于|今天|我|刚|^)(入职|转正|升职|晋升|上班第一天|第一天上班|报到上班)|(拿到|收获|收到|拿下|接到|签了|签下|获得|找到|找着).{0,18}(录用通知|聘书|offer|工作|实习机会|实习$|实习了|岗位|入职通知)|被.{0,12}(聘用|录用)|igotthejob/.test(s)&&!/面试机会|找到了?工作(的)?(方法|技巧|方向)|找到了?实习面试|入职前|转正答辩|想入职/.test(s)){mark='role';continue}
  if(/考上|考进|我考过.{1,12}(证|试|考)了|教资拿到手|过了教资|被.{0,6}大学录取|拿下编制|考取|考过啦|考过了|考到.{0,6}证|(拿下|拿到了?|通过了?|过了).{0,18}(编制|教资|资格证|证书|驾照|法考|四级|六级|考试|笔试|面试|复试|雅思|托福|录取通知书)|(教资|资格证|笔试|考试|面试|考核|公考|国考|考研|考编|考公|中考|高考|四级|六级|驾照|法考|复试|初试|科目[一二三四]|雅思|托福).{0,12}(过了|通过|合格了|上岸|成功了|进面|过线|超.{0,4}线)|上岸了|被.{0,15}录取|录取了|拿到毕业证|毕业了|毕业啦|进面了|进复试了|拟录取|拟聘用|涨薪了|加薪了|升了职|晋升了|我做到了|成功了|获奖|夺冠|得奖了|拿了第一|入围了|拿到证了|终于过了|igraduated/.test(s)&&!/想|考上班|考上限|要毕业|快毕业|考上.*概率|进面分数|拟录取名单.{0,5}公布/.test(s)){mark='finally';continue}
  if(/第一次被(?:骂|拒|领导|人|罚)|第一次没|第一次不|第一次犯错|第一次挂|第一次挨|第一次生|第一次出错|终于熬不住|终于懂|终于还是|决定不了|终于明白|我终于知道|我终于想起|我终于看清|我终于等到下雪|我终于累|终于失|终于下雨/.test(s))continue
  if(/第(一|1)次|头一回|人生首个|人生第一/.test(s)&&!/第一次(听说|看到|见到你|见你|来这里|聊天|发现|知道|登录|使用|感觉|觉得|吃饭|下雨|看见)|第一次$/.test(s)){mark='first';continue}
  if(/终于.{1,24}/.test(s)&&!/终于(懂了|知道了|明白|下雨|下雪|天亮|周末|放假|下班|回家|到家|吃|睡|等到公交|有人|可以休息|可以睡|有空|发现|来例假)|我终于不|终于要|终于能不能/.test(s))mark='finally'
 }
 if(/不开心|高兴不起来|后悔|害怕|很累|很难过|想哭|很迷茫|很焦虑|笑不出来|不高兴|但.{0,6}(难受|担心|不安|怕|没过|不快乐)|却.{0,5}(怕|不安|失落|难受)/.test(all))return mark?'again':''
 return mark
}
function lifeTopic(input,prior='',mark=achievement(input)){
 const s=normalize(input)
 if(['role','finally','together'].includes(mark))return 'win'
 if(/分手|离婚|失恋|前任|感情结束|分开了|断联|出轨|被甩|结束.{0,6}关系|不爱我了|挽回|复合失败/.test(s))return 'break'
 if(/男朋友|女朋友|对象|老公|老婆|丈夫|妻子|恋爱|爱情|感情|情侣|爱人|伴侣|异地恋|暧昧|冷战|冷暴力|男友|女友|婚姻|他不回|她不回|在一起.{0,8}年|不理我了/.test(s))return 'couple'
 if(/暗恋|喜欢的人|心上人|偷偷喜欢|表白|告白|喜欢[他她]|单恋|crush/.test(s))return 'crush'
 if(/友谊|友情|闺蜜|好朋友|好兄弟|朋友.{0,8}(疏远|不|吵|冷|远|走散|绝交|忽略|背叛|落下|变了|淡了)|和朋友|跟朋友|三个人的|被孤立|被排挤|绝交|没人等我|走在最后|只有我没被|他们都有伴/.test(s))return 'friend'
 if(badNews.test(s)&&!someoneElse(s))return 'miss'
 if(/办公室的灯|最后一个走|下班了还|电脑还亮着|打车回家又|凌晨还在|加班|通宵|996|007|调休|还在公司|末班车|工位.{0,7}(只剩|最后)|办公室.{0,8}(剩我|灯|没人)|下班.{0,7}(回消息|开会|工作)|凌晨.{0,6}(改|表|稿|工作)|无偿劳动|晚饭又凉|夜班/.test(s))return 'overtime'
 if(/背锅|甩锅|抢功|排挤|职场霸凌|打压|职场pua|被骂|被训|被批|被冤枉|被针对|拖欠|欠薪|抢了.{0,3}功|功劳|穿小鞋|画饼|阴阳怪气|领导.{0,6}(骂|吼|羞辱)|锅.{0,4}我背/.test(s))return 'unfair'
 if(/被裁|失业|裁员|辞退|离职|辞职|离开.{0,5}公司|跳槽|转行|换工作|被开除|裸辞|解雇|优化掉|被优化|丢了工作|合同到期|被劝退|试用期没过/.test(s))return 'change'
 if(/等.{0,9}(结果|通知|成绩|邮件|电话|消息|答复|回音|放榜|offer|录取)|查分|出分|等分|没(有)?回音|已读不回|石沉大海|杳无音信|显示已读|一直刷新|邮箱.{0,6}(空|刷新|安静)|感谢.{0,7}(投递|关注|应聘)|回去等|等不到回复|放榜|还没出|还没回|公示期/.test(s))return 'wait'
 if(/教资|教师资格|教招|教师编|考编当老师|试讲|说课|教师招聘|教师岗/.test(s))return 'teach'
 if(/考公|考编|国考|省考|公考|行测|申论|事业编|事业单位|公务员|选调|体制内|编制|公基|三支一扶|职测|岗位竞争|报录比|招录|遴选|军队文职|进面/.test(s))return 'civil'
 if(/考研|研究生|读研|考博|研招|调剂|二战|三战|复试|初试|背政治|肖四|自习室|研友|保研|硕士|论文|答辩|读博/.test(s))return 'grad'
 if(/高考|中考|模考|一模|二模|三模|高三|初三|百日誓师|复读|分数线|填志愿|志愿填报|月考|重点高中|普高|联考|艺考/.test(s))return 'school'
 if(/考试|备考|考场|考证|刷题|驾考|法考|期末|四六级|四级|六级|雅思|托福|专升本|笔试|准考证|真题|卷子|题库|注会|考前|明天考|背不完|看不进书|错题|考得|考完|考不上|分数|成绩|exam/.test(s))return 'exam'
 if(/面试|群面|一面|二面|终面|面谈|面经|面试官|自我介绍|interview/.test(s))return 'interview'
 if(/实习|试用期|新员工|带教|入职第一|第一天上班|新人报到|转正|internship/.test(s))return 'intern'
 if(/找工作|求职|就业|找班上|面了好几家|校招|毕业即失业|简历|秋招|春招|校招|社招|投递|海投|招聘|应聘|待业|boss直聘|offer|没工作|还在投|找不到工作|招人|面邀|失业金|找不到班|投了.{0,7}份|resume|jobhunt/.test(s))return 'seek'
 if(/职场|上班|工作|工位|老板|领导|同事|客户|绩效|考核|工资|薪水|薪资|降薪|kpi|开会|汇报|项目|改稿|改了.{0,5}版|甲方|乙方|需求|打工|周报|述职|打卡|钉钉|周日晚上|明天又是周一|通勤|打工人|请假|内耗|晋升|过劳|背指标|销售额|主管|经理|上司|任务太多/.test(s))return 'pressure'
 if(/算了吧|没事我习惯了|我很好不用|眼睛有点酸|不敢打开手机|好多话不知道跟谁说|不知道和谁说|我的世界好安静|像被按了静音|突然就不想|我没关系|我不重要|没人会注意|没人在意|连叹气|没有盼头|早上不想睁眼|不想让家里知道|和家里报喜不报忧|假装自己过得很好|总有人比我好|大家都在往前|我还在原地|突然很想回家|算了没事|还好吧|也就那样|我没事的|都挺好|好像没事|习惯了|不说了|不用管我|不想麻烦|不想说话|没人问|今天也撑|熬过去|连哭|眼睛进沙|枕头.{0,3}湿|鼻子一酸|不想醒|不想出门|起不来床|闹钟响了.{0,5}次|关机|没有颜色|没电了|假装|笑着说|装作|强颜|笑不出来|今天也没|不想动|只是有点|突然好安静|我好像消失了/.test(s))return 'quiet'
 if(prior&&prior!=='win'&&/^(还|又|一直|对|嗯|可是|他说|她说|然后|后来|已经|是的|就是|那|真的|但是|也没|我怕|明天|等了|快要|差点|不知道|有点|没消息)/.test(s)&&s.length<26)return prior
 return ''
}
function readMoment(input,context='',previousTag=''){
 let scene=meaning(input,context)||'ordinary',mark=achievement(input),tag=lifeTopic(input,previousTag,mark)
 const positive=['joy','relief','flutter','sunlit','rainLight','snowJoy','smallWin','dayWin'].includes(scene)
 const norm=normalize(input)
 if(!mark&&/考上|录取|offer|过了|当了|拿到|取得/.test(norm)&&/能不能|如果|要是|希望|想要|没有|没能|还没|要不要|吗|差点|想考|能考上/.test(norm)&&scene==='joy')scene='listen'
 if(!mark&&someoneElse(norm)&&!/(而我|但我|我却|只有我|我也)/.test(norm)&&!relationTags.includes(tag)){scene='gentle';tag=''}
 if(!mark&&/(还没|没有|没能|未能|差一点|差点|如果|但愿|要是|我想|我希望|梦想|准备|没考上|没收到)/.test(norm)&&scene==='joy'&&!/开心|幸福|好高兴/.test(norm))scene=badNews.test(norm)?'setback':'listen'
 if(!mark&&/(我想当|我想成为|我希望成为|决定不了)/.test(norm)&&!tag)scene='listen'
 if(mark==='first'||mark==='choose'){if(!tag&&(!comforting.has(scene)||scene==='lonely'&&!/没人|孤独|寂寞|孤单/.test(norm)))scene='listen'}
 if(!mark&&['friend','couple'].includes(tag)&&!/吵|疏远|冷|没|不|分|难过|心痛|矛盾|争|委屈|累|气|走散|淡|被|变|疙瘩|误会|闹|泪|三个人|最后|排挤|背叛|疏离|忽略|好久|失望/.test(norm)) {if(/送|好甜|拥抱|开心|约会|一起去|一起看|幸福|好棒|陪我|主动|快乐/.test(norm))scene='joy';tag=''}
 if(mark==='again'){scene=comforting.has(scene)?scene:'gentle';if(!['change','break','couple'].includes(tag))tag=''}
 else if(tag==='win')scene='joy'
 else if(positive&&scene!=='listen'&&!badNews.test(normalize(input))&&!/假装|强颜|笑不出来/.test(input))tag=''
 else if(softTags.includes(tag)&&!comforting.has(scene))scene=({unfair:'anger',miss:'setback',friend:'lonely',break:'loss',overtime:'tired',quiet:'heavy'})[tag]||'gentle'
 const soft=softTags.includes(tag)||comforting.has(scene)||scene==='gentle'
 const events=gentleEvents(input,scene).filter(k=>k==='birthday'||holidays.includes(k)||(!mark&&!soft&&['big','move'].includes(k)))
 return {tag,scene,soft,mark,events}
}
const responseLast={}
function chooseLine(key,list){
 if(!list.length)return
 const v=nextFrom(key,list,responseLast[key]);responseLast[key]=v;return v
}
function topicLine(tag,channel){
 return tag&&chooseLine(channel+tag,lines.filter(l=>l.scene===channel+'Life'&&l.topic===tag))
}
let currentTag='',skyTag=''
function stripLine(channel,tag){
 const all=lines.filter(l=>l.scene===channel+'Strip')
 const key=channel+'-strips'
 if(!bags.get(key)?.length)bags.set(key,all.slice())
 const deck=bags.get(key)
 let candidates=deck.filter(l=>l.topic===tag&&l!==responseLast[key])
 const l=pick(candidates.length?candidates:deck,responseLast[key])
 deck.splice(deck.indexOf(l),1);responseLast[key]=l;return l
}
function showQuote(channel,tag){
 if(mode==='safe')return
 const l=stripLine(channel,tag)
 present({...l,note:'《花生漫画》选句 · '+l.source.split(' · ').at(-1)})
}
let joinCount=0
function companion(input,tag,scene){
 if(!relationTags.includes(tag))return null
 const positive=['joy','relief','flutter'].includes(scene)
 if(!positive&&!['friend','crush','couple','break'].includes(lifeTopic(input,'','')))return null
 const picks=lines.filter(l=>l.scene==='charlieMail'&&(positive?l.tone==='joy':tag==='couple'&&!/吵|冷|闹|等|不|矛盾|委屈|难过|没/.test(input)?!l.tone:l.tone==='life_'+tag))
 const letter=chooseLine('charlieChat'+tag+positive,picks)
 if(!letter)return null
 return {en:letter.en,zh:letter.zh}
}
function milestoneVoice(info){
 if(!info.mark||info.tag==='win'||info.soft)return
 const v=chooseLine('opening'+info.mark,lines.filter(l=>l.scene==='lifeCard'&&l.topic===info.mark))
 return v&&{zh:v.caption,en:v.captionEn}
}
function conversationLine(info,channel){
 return milestoneVoice(info)||topicLine(info.tag,channel)||reply(info.scene)||reply('gentle')
}

function drawCard(kind,mail){
 const history=mail.filter(m=>m.card===kind)
 const set=lines.filter(l=>l.scene==='keepsake'&&l.topic===kind)
 if(!set.length)return
 const seen=new Set(history.slice(0,history.length%set.length).map(m=>m.id))
 const chosen=pick(set.filter(l=>!seen.has(l.id)).map(l=>l.id),history[0]?.id)
 return {card:kind,id:chosen,new:true,time:Date.now()}
}
const emblems=[
 'M2 24Q15 18 27 24M14 20Q14 4 27 4Q26 14 14 14Q1 14 2 7Q13 5 14 17',
 'M14 2L18 10L28 12L21 18L22 27L14 22L5 26L7 17L1 10L11 10Z',
 'M3 12L27 3L19 26L13 16L3 12M13 16L27 3M13 16L12 23L16 20',
 'M1 11L15 3L29 10L15 17L1 11M6 14V21Q14 27 24 21V14M28 11V22',
 'M3 26L21 8M7 21Q1 2 27 3Q29 25 7 21M14 15L13 10M14 15L21 15',
 'M15 26Q-7 11 5 5Q11 2 15 11Q19 1 25 6Q35 13 15 26Z'
]
const marks=[
 'M1 16Q14 2 28 16Q17 31 1 16M16 9V3M8 11L4 5M23 11L27 5',
 'M6 22Q-2 13 8 10Q15 -4 22 10Q33 12 25 21Z',
 'M3 23L7 14L22 1L29 7L13 23L2 26L3 23M7 14L13 23M20 4L25 10',
 'M1 6Q9 4 15 9Q19 4 29 6L28 23Q20 21 15 26Q10 22 1 23ZM15 9V25',
 'M3 6H27V24H3ZM3 6L15 17L27 6M3 24L11 15M27 24L19 15',
 'M4 24Q12 3 20 15Q27 23 27 7M21 6L28 5L28 12',
 'M1 7L16 3L24 16L10 20ZM1 7L24 16M16 3L10 20Q4 29 20 27',
 'M15 4V18Q3 14 4 22Q8 29 15 21M15 4L26 2L26 15Q16 12 19 20Q25 24 26 15',
 'M4 11Q9 5 14 12Q20 4 24 9L25 23Q21 20 14 25Q8 20 3 24ZM14 12V23',
 'M14 1Q22 1 19 9Q30 5 27 15Q24 19 19 17Q24 27 14 27Q6 28 10 18Q0 21 2 12Q4 6 10 10Q6 2 14 1M12 14Q14 10 17 14Q15 19 12 14',
 'M1 25L9 8L15 19L20 4L29 25ZM9 9L9 1L16 3L10 6',
 'M5 5H25L23 25H6ZM9 1V8M21 1V8M6 11H24M10 18L14 21L20 14',
 'M5 23Q2 12 16 4Q27 1 26 14Q24 24 10 22Q3 20 5 23M10 9Q18 12 20 19M9 14L15 9M13 19L20 13',
 'M2 8H23Q24 25 13 25Q3 24 2 8M23 10Q32 8 27 16L22 18M9 6Q6 2 10 1M16 6L18 1',
 'M3 26V12L14 2L27 12V25ZM12 25V15H20V25',
 'M2 24Q11 17 7 7Q10 2 14 5L22 14Q34 18 24 23Z',
 'M4 14Q1 5 11 7Q15 0 22 6Q30 11 24 18Q18 22 5 18ZM9 22L6 27M18 22L15 27',
 'M5 25Q2 8 15 3Q24 1 27 12Q28 21 15 25Q2 24 5 25M15 8L16 15L22 16',
 'M14 4Q2 3 5 16Q10 24 16 18Q26 10 20 6Q17 3 14 4M15 20Q10 27 20 29',
 'M2 23Q15 2 28 23M6 23Q15 9 24 23M10 23Q15 16 20 23'
]
function drawPortrait(l){
 const n=l.variant,k=lifeKinds.indexOf(l.topic),flip=n%2
 const left=(n+k)%3,right=3+(Math.floor(n/2)+k)%6
 const glyph=(d,x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+' 15 15)"><path d="'+d+'"/></g>'
 const line=['M8 109Q152 102 314 110','M20 108Q100 116 302 107','M7 105Q150 115 313 102','M15 109L304 106'][n%4]
 return '<div class="portraitPair"><img alt="查理" style="left:'+(flip?54:13)+'%;transform:rotate('+(n%5-2)*4+'deg) scaleX('+(flip?-1:1)+')" src="'+guest('face'+left)+'"><img alt="史努比" style="left:'+(flip?13:54)+'%;transform:rotate('+(2-n%5)*3+'deg) scaleX('+([3,4,7].includes(right)?flip?1:-1:flip?-1:1)+')" src="'+guest('face'+right)+'"><svg viewBox="0 0 320 120" aria-hidden="true"><path d="'+line+'" stroke-dasharray="'+(n%3===0?'5 4':'400')+'"/>'+glyph(marks[n],flip?283:6,35+n%6*5,n-10)+'<g stroke="#b42e29">'+glyph(emblems[k],144,3+n%4*3,n%2?8:-9)+'</g></svg></div>'
}
function renderKeepsake(m,l){
 const paper=$('letter')
 inkNote(paper,l,'keepsake',true)
 const head=document.createElement('div')
 head.className='topDrawing'
 head.innerHTML=drawPortrait(l)
 const words=document.createElement('div');words.className='dedication';words.textContent=l.caption
 const en=document.createElement('div');en.className='english';en.textContent=l.captionEn
 head.append(words,en);paper.prepend(head)
}
function finishPose(kind){
 const frame=$('gesture')
 const ticket=++spriteTicket;frame.hidden=true
 const file=kind==='dance'?'bounce':kind==='scratch'?'scratch':'wave'
 frame.className=kind
 frame.innerHTML=''
 const add=(id,cls)=>{let a=new Image();a.src=guest(id);a.alt='';a.className=cls;frame.append(a);return a}
 const base=add(file,'gestureBody')
 base.onload=()=>{
  if(ticket!==spriteTicket||mode!=='finish')return
  rig.hide();dog.hidden=true;current='gesture';frame.hidden=false
 }
 base.onerror=()=>{if(ticket===spriteTicket&&mode==='finish'){frame.hidden=true;face()}}
 base.alt=({dance:'史努比跳舞',wave:'史努比轻轻挥爪',scratch:'史努比好奇地挠耳朵'})[kind]
 if(kind==='dance'){
  for(let [j,id] of ['spin','skip','bounce','spin','skip','bounce'].entries())delay('step'+j,240+j*245,()=>{base.src=guest(id)})
 }else add(file,'gesturePaw')
}
function closeGesture(){
 $('gesture').hidden=true;$('gesture').replaceChildren()
}
function finishAnswer(info,preference,blue){
 const happy=!blue&&['joy','flutter','sunlit','rainLight','snowJoy','dayWin','smallWin'].includes(info.scene)
 const pose=happy?'dance':info.soft||blue||preference==='hug'?'wave':'scratch'
 finishPose(pose)
 const line=(!blue&&milestoneVoice(info))||topicLine(info.tag,'listen')||reply(blue?'sad':info.scene==='ordinary'?preference==='joke'?'joke':'finish':info.scene)||reply('finish')
 present(line)
 if(happy||preference==='hug')hearts()
}
function renderChat(){
 const log=$('messages')
 // Retain the previous turns, including expanded translations.
 const [text,line,person]=chatLog.at(-1)
 const turn=document.createElement('div')
 turn.style.display='contents'
 {
  const mine=document.createElement('p'),dogReply=document.createElement('p')
  mine.className='mine';dogReply.className='dogLine';mine.textContent=text;dogReply.textContent=line.zh;dogReply.title=line.en
  turn.append(mine,dogReply)
  if(person){
   const c=document.createElement('div');c.className='charlieChat'
   const pic=new Image();pic.src=guest(line.en==='Zzz…'?'ink':joinCount%2?'pair':'duo');pic.alt=line.en==='Zzz…'?'查理':'查理和史努比'
   const label=document.createElement('b');label.textContent='查理'
   const msg=document.createElement('span');msg.textContent=person.zh
   const more=document.createElement('details');const summary=document.createElement('summary');summary.textContent='English';more.append(summary,document.createTextNode(person.en))
   c.append(pic,label,msg,more);turn.append(c)
  }
 }
 log.append(turn)
 while(log.childElementCount>chatLog.length)log.firstElementChild.remove()
 log.scrollTop=log.scrollHeight
}

function sleepingTime(date=new Date()){return date.getHours()<6}
function nightAnswer(input,info){
 const {tag,scene,mark,events}=info,s=normalize(input)
 let key='ordinary'
 if(events.includes('birthday')||tag==='win'||['joy','flutter','sunlit','snowJoy','rainLight','relief','smallWin','dayWin'].includes(scene))key='happy'
 else if(scene==='lostPath'||mark==='choose'||mark==='first'||/不知道怎么办|没有方向|不知道该怎么办/.test(s))key='lost'
 else if(tag==='friend')key='friend'
 else if(tag==='crush'||tag==='couple'||scene==='secret')key='love'
 else if(['sad','loss','empty','heavy','blame','setback','lonely','longRain','snowQuiet'].includes(scene)||['miss','quiet','break'].includes(tag))key='sad'
 else if(['seek','intern','interview','wait'].includes(tag))key='job'
 else if(['pressure','unfair','change','overtime'].includes(tag)||scene==='tired'||scene==='anger')key='work'
 else if(['exam','civil','school','grad','teach'].includes(tag))key='exam'
 else if(/晚安|睡不着|失眠|做梦|睡觉|goodnight|cantsleep/.test(s))key='sleep'
 else if(['fear','anxious','rain','hug','gentle','nightThoughts'].includes(scene))key='lost'
 let list=lines.filter(l=>l.scene==='nightCharlie'&&l.topic===key)
 return chooseLine('midnight-'+key,list)
}
function wantsMap(text){
 const raw=text.split(/但是|可是|不过|现在|其实|如今|然而|但(?!愿)|却|\bbut\b|\bnow\b/i).map(normalize).filter(Boolean).at(-1)||''
 if(!raw||danger(text)||detachedFeeling(raw)||resolvedFeeling(raw.replace(/(?:还没|没有|没能|未能|没)找到方向/g,"没有方向")))return false
 if(/^(朋友|他|她|同学|我朋友|我的朋友|如果|假如|听说)|想通了|(?<!不)知道该?怎么办了|不再迷茫|明白该怎么|(?<!没)(?<!没有)(?<!未能)(?<!没能)找到方向|别迷茫|终于知道|不迷茫|已经有方向|迷茫过|打算怎么办/.test(raw.replace(/不知道该怎么办了/g,'迷茫')))return false
 if(/晚饭|吃什么|公交|地铁|手机|密码|电脑|软件|程序|网页|游戏|迷宫|这道题|导航|地图|车站|数学题|验证码|按键/.test(raw)&&!/人生|未来|迷茫/.test(raw))return false
 return lostWords(raw)||/(?:没|没有|未能|没能)找到方向|不知道.{0,7}(该怎么办|怎么办|如何是好|何去何从|往哪儿走|该干嘛|该怎么做|该怎么选|能做什么)|我该怎么办|我能怎么办|下一步.{0,6}怎么走|不知道该往哪里|不知道.{0,5}方向|不知.{0,3}怎么办|我找不到路了|一片迷雾|我该往哪|不知道自己想干什么|我看不到路|idontknowwhattodo|whatshouldido/.test(raw)
}
