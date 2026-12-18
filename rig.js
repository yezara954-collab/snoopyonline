function makeRig(canvas){
 const c=canvas.getContext('2d'),assets={},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 canvas.width=canvas.height=512
 let bend=0,speed=0,target=0,held=false,lastTick=0;let frame=0,ear='',start=-1000,tracks=[],raf=0,on=false,action=[],clock=0,blinkAt=0
 const starter=document.getElementById('starter')
 function load(i){
  const key=i+'body'
  if(assets[key])return
  const p=assets[key]=new Image()
  p.onload=wake
  if(i)p.fetchPriority='low'
  p.src=window.poseData?.[key]||'fast/poses/'+key+'.webp'
 }
 function prepare(){for(const i of [2,3,4,5])load(i)}
 if(starter){assets['0body']=starter;starter.onload=wake}
 else load(0)
 function wake(){if(on&&!raf)raf=requestAnimationFrame(render)}

 function pose(i,angle){
  const p=assets[(i===1?0:i)+'body']
  if(!p?.naturalWidth)return
  const w=p.naturalWidth,h=p.naturalHeight,k=Math.min(424/h,478/w)
  c.save();c.translate((512-w*k)/2,481-h*k);c.scale(k,k)
  c.drawImage(p,0,0)
  if(i===1){
   // Compress only the ink of the eyes. Retain the surrounding paper.
   c.drawImage(p,59,83,41,6,59,59,41,25)
   for(let x=60;x<100;x++){
    let y=72+Math.pow(((x<80?68:91)-x)/5.8,2)*1.9
    c.drawImage(p,x,61,1,21,x,y,1.1,4)
   }
  }
  if(angle&&i<2){
   const left=ear==='left'
   // Deform only the hanging lobe, with the ear root anchored.
   const x0=left?0:122,base=left?25:134
   for(let y=116;y<166;y++){
    let u=Math.min(1,(y-116)/44)
    let edge=left?Math.min(29,8+(y-116)*.52):Math.max(122,151-(y-116)*.75)
    let sx=left?0:Math.ceil(edge),sw=left?Math.floor(edge):161-sx
    let dx=(left?-1:1)*angle*23*u*u,dy=-Math.abs(angle)*7*u*u
    c.clearRect(sx,y,sw,1.12)
    c.drawImage(p,sx,y,sw,1,sx+dx,y+dy,sw,1.35)
   }
  }
  c.restore()
 }
 function render(t){
  raf=0;if(!on)return
  while(action.length&&t-clock>=action[0][0])frame=action.shift()[1]
  c.clearRect(0,0,512,512)
  let dt=Math.min(.032,Math.max(.006,(t-lastTick)/1000));lastTick=t
  speed+=((target-bend)*225-speed*(held?23:12))*dt
  bend+=speed*dt
  if(!held&&Math.abs(bend)+Math.abs(speed)<.009)bend=speed=0
  let angle=bend*(reduce?.2:1)
  let i=frame===0&&t<blinkAt?1:frame
  if(!assets[i+'body']?.naturalWidth&&i>1)i=1
  pose(i,angle)
  if(starter&&starter.naturalWidth&&!starter.hidden)starter.hidden=true
  tracks=tracks.filter(q=>t-q.t<1500)
  if(i<2&&tracks.length){
   c.save();c.lineCap='round'
   for(const q of tracks){
    const age=(t-q.t)/1500
    if(age<0)continue
    const dir=q.angle+(1.57-q.angle)*age*.48,dx=Math.cos(dir),dy=Math.sin(dir)
    for(let k=-4;k<=4;k++){
     let x=q.x-dy*k*6,y=q.y+dx*k*6
     if(!((y>326&&y<440&&Math.abs(x-253)<Math.min(56,19+(y-326)*.67))||(y>84&&y<137&&Math.abs(x-253)<45)||(y>174&&y<236&&Math.abs(x-253)>43&&Math.abs(x-253)<88)))continue
     let size=(14+6*Math.sin(k*2.4))*(1-age*.5)
     c.strokeStyle='rgba(126,91,61,'+(.53*(1-age))+')';c.lineWidth=2.1
     c.beginPath();c.moveTo(x-dx*5,y-dy*5);c.quadraticCurveTo(x+dx*size*.4+dy*3,y+dy*size*.4-dx*3,x+dx*size,y+dy*size);c.stroke()
    }
   }c.restore()
  }
  if(held||bend||speed||tracks.length||action.length||t<blinkAt)wake()
 }
 function reset(){action=[];tracks=[];start=-1000;blinkAt=0;frame=0;ear='';held=false;bend=target=speed=0}
 return {
  prepare,
  front(closed=false){if(!on||frame>1)reset();on=true;canvas.hidden=false;frame=closed?1:0;action=[];wake()},
  hide(){if(starter)starter.hidden=true;reset();on=false;canvas.hidden=true;cancelAnimationFrame(raf);raf=0},
  flick(side){reset();ear=side;speed=16;blinkAt=performance.now()+300;wake()},
  hold(side){reset();held=true;ear=side;target=.48;blinkAt=performance.now()+380;wake()},
  pull(dx,dy){if(!held)return;target=Math.max(-.26,Math.min(1.3,.38+((ear==='left'?-dx:dx)-dy*.65)/65));wake()},
  release(){if(!held)return;held=false;target=0;speed+=bend<.2?10:2;wake()},
  blink(){if(on&&!frame&&!action.length){blinkAt=performance.now()+170;wake()}},
  roll(){prepare();reset();clock=performance.now();action=reduce?[[0,4],[1100,5],[1750,0]]:[[0,1],[145,2],[330,3],[510,4],[920,3],[1110,5],[1660,0]];wake()},
  comb(x,y,dx,dy,offset=0){tracks.push({x,y,angle:Math.atan2(dy,dx),t:performance.now()+offset});if(tracks.length>48)tracks.shift();wake()},
  singleStroke(){for(let i=0;i<13;i++)this.comb(249+Math.sin(i/4)*10,321+i*9,2,9,i*26)},
  point(e){let b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*512/b.width,(e.clientY-b.top)*512/b.height]},
  hit(x,y){if(y>205&&y<316&&(x<187||x>321)&&x>117&&x<396)return x<187?'left':'right'
   if(y>65&&y<=306&&x>135&&x<370)return 'head'
   if(y>306&&y<483&&x>137&&x<372)return 'belly';return ''}
 }
}
