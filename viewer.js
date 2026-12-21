const byId=id=>document.getElementById(id)
const car=byId('car'),spin=byId('spin'),light=byId('light')
let frame=0,paint=0,night=0,timer,drag,version=0
const paints=[['竞速黄','#ffbd12'],['珍珠白','#efeee9'],['熔岩红','#c8252e'],['深海蓝','#164576'],['曜石黑','#18191d']]
const url=i=>'frames/'+night+paint+'-'+i+'.webp'
let pending=false
function show(i){
 pending=true
 frame=(i%24+24)%24
 const ticket=++version, img=new Image()
 img.onload=()=>{
  if(ticket!==version)return
  pending=false
  car.src=img.src
  byId('angle').textContent='↔ 拖动旋转 · '+frame*15+'°'
 }
 img.onerror=()=>{if(ticket===version){pending=false;auto(false);byId('angle').textContent='加载失败，请重新选择视角'}}
 img.src=url(frame)
}
function preload(){
 for(let i=0;i<24;i++){
  const img=new Image()
  img.fetchPriority='low'
  img.src=url(i)
 }
}
function auto(on){
 clearInterval(timer)
 timer=on?setInterval(()=>{if(!pending&&!document.hidden)show(frame+1)},230):null
 spin.textContent=on?'暂停旋转':'自动旋转'
 spin.setAttribute('aria-pressed',String(on))
}
paints.forEach(([name,color],i)=>{
 const b=document.createElement('button')
 b.title=name
 b.setAttribute('aria-label',name)
 b.setAttribute('aria-pressed',String(i===0))
 b.style.setProperty('--paint',color)
 b.onclick=()=>{
  paint=i
  byId('nameplate').textContent=name
  for(const item of byId('paints').children)item.setAttribute('aria-pressed',String(b===item))
  show(frame);preload()
 }
 byId('paints').append(b)
})
light.onclick=()=>{
 night=1-night
 light.textContent=night?'☀ 日景':'☾ 夜景'
 light.setAttribute('aria-pressed',String(!!night))
 show(frame);preload()
}
spin.onclick=()=>auto(!timer)
function step(n){auto(false);show(frame+n)}
byId('prev').onclick=()=>step(-1)
byId('next').onclick=()=>step(1)
car.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
}
car.onpointerdown=e=>{
 auto(false);car.setPointerCapture(e.pointerId)
 drag=[e.clientX,frame]
}
car.onpointermove=e=>{
 if(drag){
  const i=drag[1]+Math.round((e.clientX-drag[0])*24/car.clientWidth)
  if((i%24+24)%24!==frame)show(i)
 }
}
car.onlostpointercapture=()=>drag=null
preload()
