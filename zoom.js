const limit=(v,low,high)=>Math.max(low,Math.min(high,v))
// x and y are the top left corner in unscaled SVG coordinates.
export function focus(cam,width,height,scale,from,to=from){
 const z=limit(scale,1,8)
 return {z,x:limit(cam.x+from.x/cam.z-to.x/z,0,width-width/z),
           y:limit(cam.y+from.y/cam.z-to.y/z,0,height-height/z)}
}
const center=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2})
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const initial=()=>({x:0,y:0,z:1})
export function mountZoom($,actions){
 const svg=$('view'),points=new Map()
 let cam=initial(),tap=null,last=null,multi=false
 const size=()=>[svg.clientWidth,svg.clientHeight]
 const pos=e=>{
  const rect=svg.getBoundingClientRect()
  return {x:e.clientX-rect.left,y:e.clientY-rect.top}
 }
 function update(){
  const [w,h]=size()
  if(!w||!h)return
  svg.setAttribute('viewBox',[cam.x,cam.y,w/cam.z,h/cam.z].join(' '))
  svg.classList.toggle('panning',cam.z>1)
  $('zoomLevel').textContent=Math.round(cam.z*100)+'%'
  $('shrink').disabled=cam.z<=1
  $('grow').disabled=cam.z>=8
  const touch=matchMedia('(pointer:coarse)').matches
  $('guide').textContent=actions.is3d()?(cam.z>1?'드래그 회전 · Shift+드래그 이동':'상하좌우 드래그로 회전'):cam.z>1?'드래그로 이동':touch?'두 손가락으로 확대':'마우스 휠로 확대'
 }
 function move(z,from,to){
  cam=focus(cam,...size(),z,from,to)
  update()
 }
 function reset(){cam=initial();points.clear();tap=null;update()}
 function resize(){
  const [w,h]=size()
  if(last&&(last[0]!==w||last[1]!==h))reset()
  last=[w,h];update()
 }
 function step(factor){move(cam.z*factor,{x:svg.clientWidth/2,y:svg.clientHeight/2})}
 $('shrink').onclick=()=>step(1/1.5)
 $('grow').onclick=()=>step(1.5)
 svg.addEventListener('wheel',e=>{
  const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?svg.clientHeight:1)
  if(!delta || (cam.z===1 && delta>0))return
  e.preventDefault()
  move(cam.z*Math.exp(-limit(delta,-180,180)*.0026),pos(e))
 },{passive:false})
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0||points.size>=2)return
  const p=pos(e)
  points.set(e.pointerId,p)
  svg.setPointerCapture(e.pointerId)
  multi=points.size===2
  tap=multi?null:{...p,index:e.target.closest('[data-index]')?.dataset.index}
 })
 svg.addEventListener('pointermove',e=>{
  const before=points.get(e.pointerId)
  if(!before)return
  const p=pos(e)
  if(points.size===2){
   const other=Array.from(points.entries()).find(([id])=>id!==e.pointerId)[1]
   const a=Math.max(8,dist(before,other)),b=Math.max(8,dist(p,other))
   move(cam.z*b/a,center(before,other),center(p,other))
  }else{
   if(tap&&dist(tap,p)<5)return
   tap=null
   if(!multi&&actions.is3d()&&!e.shiftKey)actions.rotate((p.x-before.x)*.55,(p.y-before.y)*.55)
   else if(cam.z>1)move(cam.z,before,p)
   else if(!multi&&e.pointerType==='touch'){
    window.scrollBy(0,before.y-p.y)
    points.set(e.pointerId,pos(e));return
   }
  }
  points.set(e.pointerId,p)
 })
 function end(e){
  if(!points.delete(e.pointerId))return
  const click=e.type==='pointerup'&&tap&&dist(tap,pos(e))<6&&!multi&&!actions.is3d()
  const index=tap?.index
  tap=null
  if(!points.size)multi=false
  if(click&&index!=null)actions.pick(Number(index))
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,end)
 return {reset,resize,update}
}