import {sections,rail,checkDesk} from './desk.js'
export const example=()=>({units:24,width:600,height:1200,depth:800,inner:700,finish:'black',person:true,stature:175,
 items:[['무선 수신기',23,1,'rx',280],['오디오 DSP',22,1,'',320],['네트워크 스위치',20,1,'switch',240],['HDMI MATRIX',16,2,'',350],['파워 앰프 A',5,2,'amp',450],['파워 앰프 B',2,2,'amp',450]].map(([name,start,u,type,d])=>({name,start,u,type,d,w:482.6,h:u*44.45-1,maker:'',model:''}))})
export const isSpace=e=>e?.kind==='space'
export const deviceCount=r=>r.desk?sections(r.desk).reduce((n,s)=>n+deviceCount(rail(r,s.key)),0):r.items.filter(e=>!isSpace(e)).length
const between=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max
const integer=(v,min,max)=>Number.isInteger(v)&&between(v,min,max)
// Nominal wheel sizes and example mounting heights, in mm. See about.html.
export const casterPresets=[
 {inches:2,diameter:50,lift:73,model:'StarTech RKCASTER2'},
 {inches:3,diameter:76.2,lift:95.25,model:'Hammond RRLDCASTER'},
 {inches:4,diameter:101.6,lift:127,model:'Seismic Audio 4″'}
]
export const casterSpec=inches=>casterPresets.find(p=>p.inches===inches)
export const wheelDiameter=inches=>casterSpec(inches)?.diameter??+(inches*25.4).toFixed(2)
export const casterLift=r=>r.caster?.enabled?r.caster.lift:0
export const overallHeight=r=>+(r.height+casterLift(r)).toFixed(3)
export function check(r){
 if(r.caster!==undefined){
  const a=r.caster
  if(!a||typeof a.enabled!=='boolean'||!between(a.inches,1,8))return '바퀴 지름은 1~8인치로 입력하세요.'
  if(!between(a.lift,1,400))return '바퀴로 늘어나는 높이를 1~400 mm로 입력하세요.'
 }
 if(r.desk!==undefined)return checkDesk(r,check)
 if(!integer(r.units,1,60))return '랙 용량은 1~60U로 입력하세요.'
 if(!between(r.width,483,1500)||!between(r.depth,120,2000)||!between(r.inner,1,r.depth))return '랙 폭은 483~1,500mm, 깊이는 120~2,000mm이며 실장 깊이는 외형 깊이 이하여야 합니다.'
 if(!between(r.height,Math.ceil(44.45*r.units+45),3500))return '프레임 공간을 포함해 높이를 '+Math.ceil(44.45*r.units+45)+'~3,500mm로 입력하세요.'
 if(!integer(r.stature,130,210)||typeof r.person!=='boolean'||!['black','silver'].includes(r.finish)||!Array.isArray(r.items)||r.items.length>60)return '설정값을 확인하세요.'
 const taken=new Set()
 for(const e of r.items){
 if(!e||!integer(e.u,1,r.units)||!integer(e.start,1,r.units-e.u+1))return '랙 범위를 벗어납니다. 위치 또는 랙 용량을 조정하세요.'
 if(!isSpace(e)){
 if(![e.name,e.maker,e.model,e.type].every(s=>typeof s==='string'&&s.length<=60)||!e.name.trim())return '장비명을 입력하세요.'
 if(!between(e.w,1,483)||!between(e.h,1,e.u*44.45+.001))return '19인치 전면 폭(최대 483mm)과 사용 U에 맞는 높이를 확인하세요.'
 if(!between(e.d,1,r.inner))return '장비 깊이가 실장 가능 깊이 범위를 벗어납니다.'
 if(e.color!=null&&(typeof e.color!=='string'||!/^#[\da-f]{6}$/i.test(e.color)))return '장비 색상을 확인하세요.'
 if(e.photo!=null&&(typeof e.photo!=='string'||e.photo.length>260000||!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(e.photo)))return '장비 전면 사진을 확인하세요.'
 if(e.pic!=null&&(typeof e.pic!=='string'||!/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/.test(e.pic)||e.pic.length>1500000))return '도면 이미지가 올바르지 않습니다.'
 }
 for(let j=e.start;j<e.start+e.u;j++){
 if(taken.has(j))return j+'U에 다른 장비 또는 지정 빈 공간이 있습니다.'
 taken.add(j)
 }
 }
 return ''
}
export function stats(r,skip=-1,min=1){
 if(r.desk){
  const total={used:0,reserved:0,occupied:0,available:0,max:0}
  for(const s of sections(r.desk)){
   const a=stats(rail(r,s.key))
   for(const k of ['used','reserved','occupied','available'])total[k]+=a[k]
   total.max=Math.max(total.max,a.max)
  }
  return total
 }
 const slots=new Array(r.units).fill(0)
 r.items.forEach((e,i)=>{if(i!==skip)slots.fill(isSpace(e)?2:1,e.start-1,e.start-1+e.u)})
 let run=0,max=0,first=0,used=0,reserved=0
 slots.forEach((v,i)=>{run=v?0:run+1;max=Math.max(run,max);if(!first&&run>=min)first=i+2-min;if(v===1)used++;if(v===2)reserved++})
 return {max,first,used,reserved,occupied:used+reserved,available:r.units-used-reserved}
}
export const topDown=items=>items.map((e,i)=>({e,i})).sort((a,b)=>b.e.start-a.e.start)
// Every U occurs exactly once: a device, an explicitly reserved space, or an unassigned gap.
export function segments(r){
 const rows=[]
 let high=r.units
 for(const {e,i} of topDown(r.items)){
  const top=e.start+e.u-1
  if(top<high)rows.push({low:top+1,high})
  rows.push({low:e.start,high:top,e,i})
  high=e.start-1
 }
 if(high)rows.push({low:1,high})
 return rows
}
export function moveDevice(r,index,step){
 if(step!==-1&&step!==1)return r
 const order=segments(r),pos=order.findIndex(entry=>entry.i===index)
 if(pos<0||!order[pos+step])return r
 const upper=order[Math.min(pos,pos+step)],lower=order[Math.max(pos,pos+step)]
 const items=r.items.slice()
 if(upper.e)items[upper.i]={...upper.e,start:lower.low}
 if(lower.e)items[lower.i]={...lower.e,start:upper.high-(lower.high-lower.low)}
 return {...r,items}
}
// Insert/resize a reserved space. Only items at/above the requested boundary can shift up;
// preserve their order and keep all unaffected positions. Never split a device or exceed the rack.
export function planSpace(r,index,low,u){
 const failure=error=>({error})
 if(!integer(u,1,r.units)||!integer(low,1,r.units-u+1))return failure('빈 공간이 랙 범위를 벗어납니다.')
 if(index>=0&&!isSpace(r.items[index]))return failure('지정 빈 공간을 선택하세요.')
 const items=r.items.slice(),sorted=items.map((e,i)=>({e,i})).filter(({i})=>i!==index).sort((a,b)=>a.e.start-b.e.start)
 if(sorted.some(({e})=>e.start<low&&e.start+e.u>low))return failure('장비 또는 지정 빈 공간 중간에는 삽입할 수 없습니다. 시작 U를 조정하세요.')
 let cursor=low+u,moved=0
 for(const {e,i} of sorted){
  if(e.start<low)continue
  if(e.start>=cursor)break
  items[i]={...e,start:cursor};cursor+=e.u;moved++
  if(cursor-1>r.units)return failure('위쪽 공간이 부족합니다. 빈 공간 크기 또는 시작 U를 조정하세요.')
 }
 items[index<0?items.length:index]={kind:'space',name:'빈 공간',start:low,u}
 const next={...r,items},error=check(next)
 return error?failure(error):{next,moved,error:''}
}
