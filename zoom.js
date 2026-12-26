const limit=(v,low,high)=>Math.max(low,Math.min(high,v))
export const fitScale=(w,h,ww=w,wh=h)=>Math.min(1,w/Math.max(1,ww),h/Math.max(1,wh))
const axis=(value,extent,visible)=>extent<=visible?(extent-visible)/2:limit(value,0,extent-visible)
export function clampCamera(cam,w,h,ww=w,wh=h){
 const z=limit(cam.z,fitScale(w,h,ww,wh),8)
 return {z,x:axis(cam.x,ww,w/z),y:axis(cam.y,wh,h/z)}
}
// x and y are the top left corner in world coordinates.
export function focus(cam,width,height,scale,from,to=from,worldW=width,worldH=height){
 const z=limit(scale,fitScale(width,height,worldW,worldH),8)
 return clampCamera({z,x:cam.x+from.x/cam.z-to.x/z,y:cam.y+from.y/cam.z-to.y/z},width,height,worldW,worldH)
}
export const fitCamera=(w,h,ww=w,wh=h)=>clampCamera({x:0,y:0,z:fitScale(w,h,ww,wh)},w,h,ww,wh)
const center=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2})
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export function mountZoom($,actions){
 const svg=$('view'),points=new Map(),scroll=$('rackScrollRange')
 let cam={x:0,y:0,z:1},tap=null,last=null,multi=false,fitMode=true
 const size=()=>[svg.clientWidth,svg.clientHeight]
 const world=()=>{const s=actions.world?.();const [w,h]=size();return [s?.width||w,s?.height||h]}
 const pos=e=>{const rect=svg.getBoundingClientRect();return {x:e.clientX-rect.left,y:e.clientY-rect.top}}
 function update(){
  const [w,h]=size(),[ww,wh]=world()
  if(!w||!h)return
  cam=fitMode?fitCamera(w,h,ww,wh):clampCamera(cam,w,h,ww,wh)
  const minimum=fitScale(w,h,ww,wh),maxX=Math.max(0,ww-w/cam.z)
  svg.setAttribute('viewBox',[cam.x,cam.y,w/cam.z,h/cam.z].join(' '))
  svg.classList.toggle('panning',maxX>.5||wh>h/cam.z+.5)
  $('zoomLevel').textContent=Math.round(cam.z*100)+'%'
  $('shrink').disabled=cam.z<=minimum+.0001
  $('grow').disabled=cam.z>=8-.0001
  $('rackScroll').hidden=maxX<=.5
  scroll.max=maxX;scroll.value=Math.max(0,cam.x);scroll.setAttribute('aria-valuetext',Math.round(maxX?cam.x/maxX*100:0)+'%')
  const touch=matchMedia('(pointer:coarse)').matches
  $('guide').textContent=actions.is3d()?(touch?'드래그 회전 · 두 손가락 확대/이동':'드래그 회전 · Shift+드래그 이동 · 휠 확대/축소'):(touch?'드래그 이동 · 두 손가락 확대/축소':'드래그 이동 · 휠 확대/축소')
 }
 function move(z,from,to){
  const [w,h]=size(),[ww,wh]=world()
  if(!w||!h)return
  cam=focus(cam,w,h,z,from,to,ww,wh)
  fitMode=cam.z<=fitScale(w,h,ww,wh)+.0001
  update()
 }
 function reset(fit=true){
  fitMode=fit;cam={x:0,y:0,z:1};points.clear();tap=null;multi=false;update()
 }
 function resize(){
  const [w,h]=size()
  if(last&&(last[0]!==w||last[1]!==h)&&fitMode)cam={x:0,y:0,z:1}
  last=[w,h];update()
 }
 function step(factor){move(cam.z*factor,{x:svg.clientWidth/2,y:svg.clientHeight/2})}
 function reveal(index,normal=false){
  const b=actions.world?.()?.bounds?.[index], [w,h]=size(), [ww,wh]=world()
  if(!b||!w||!h)return
  if(normal){fitMode=false;cam={...cam,z:1}}
  if(!fitMode){
   const vw=w/cam.z
   if(b.left<cam.x+12||b.right>cam.x+vw-12)cam.x=b.cx-vw/2
   cam=clampCamera(cam,w,h,ww,wh)
  }
  update()
 }
 $('shrink').onclick=()=>step(1/1.5)
 $('grow').onclick=()=>step(1.5)
 scroll.oninput=()=>{fitMode=false;cam.x=Number(scroll.value);update()}
 svg.addEventListener('wheel',e=>{
  const [w,h]=size(),[ww,wh]=world()
  const scale=e.deltaMode===1?16:e.deltaMode===2?h:1,delta=e.deltaY*scale,dx=e.deltaX*scale
  if(Math.abs(dx)>Math.abs(delta)&&ww>w/cam.z+.5){e.preventDefault();fitMode=false;cam.x+=dx/cam.z;update();return}
  if(!delta||(cam.z<=fitScale(w,h,ww,wh)+.0001&&delta>0))return
  e.preventDefault();move(cam.z*Math.exp(-limit(delta,-180,180)*.0026),pos(e))
 },{passive:false})
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0||points.size>=2)return
  const p=pos(e),rack=e.target.closest('[data-rack]')?.dataset.rack
  points.set(e.pointerId,p);svg.setPointerCapture(e.pointerId)
  if(points.size===2){multi=true;tap=null}
  else{multi=false;tap={...p,rack,zone:e.target.closest('[data-zone]')?.dataset.zone}}
 })
 svg.addEventListener('pointermove',e=>{
  const before=points.get(e.pointerId);if(!before)return
  const p=pos(e)
  if(points.size===2){
   const other=Array.from(points.entries()).find(([id])=>id!==e.pointerId)[1]
   const a=Math.max(8,dist(before,other)),b=Math.max(8,dist(p,other))
   move(cam.z*b/a,center(before,other),center(p,other))
  }else{
   if(tap&&dist(tap,p)<5)return
   tap=null
   const [w,h]=size(),[ww,wh]=world()
   if(!multi&&actions.is3d()&&!e.shiftKey)actions.rotate((p.x-before.x)*.55,(p.y-before.y)*.55)
   else if(ww>w/cam.z+.5||wh>h/cam.z+.5)move(cam.z,before,p)
   else if(!multi&&e.pointerType==='touch'&&!actions.is3d()){window.scrollBy(0,before.y-p.y);points.set(e.pointerId,pos(e));return}
  }
  points.set(e.pointerId,p)
 })
 function end(e){
  if(!points.delete(e.pointerId))return
  const click=e.type==='pointerup'&&tap&&dist(tap,pos(e))<6&&!multi,rack=tap?.rack,zone=tap?.zone
  tap=null;if(!points.size)multi=false
  if(click&&rack!=null)actions.pick(Number(rack),zone)
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,end)
 return {reset,resize,update,reveal}
}
