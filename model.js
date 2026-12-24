export const example=()=>({units:24,width:600,height:1200,depth:800,inner:700,finish:'black',person:true,stature:175,
 items:[['무선 수신기',23,1,'rx',280],['오디오 DSP',22,1,'',320],['네트워크 스위치',20,1,'switch',240],['HDMI MATRIX',16,2,'',350],['파워 앰프 A',5,2,'amp',450],['파워 앰프 B',2,2,'amp',450]].map(([name,start,u,type,d])=>({name,start,u,type,d,w:482.6,h:u*44.45-1,maker:'',model:''}))})
const between=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max
const integer=(v,min,max)=>Number.isInteger(v)&&between(v,min,max)
export function check(r){
 if(!integer(r.units,1,60))return '랙 용량은 1~60U로 입력하세요.'
 if(!between(r.width,483,1500)||!between(r.depth,120,2000)||!between(r.inner,1,r.depth))return '랙 폭은 483~1,500mm, 깊이는 120~2,000mm이며 실장 깊이는 외형 깊이 이하여야 합니다.'
 if(!between(r.height,Math.ceil(44.45*r.units+45),3500))return '프레임 공간을 포함해 높이를 '+Math.ceil(44.45*r.units+45)+'~3,500mm로 입력하세요.'
 if(!integer(r.stature,130,210)||typeof r.person!=='boolean'||!['black','silver'].includes(r.finish)||!Array.isArray(r.items)||r.items.length>60)return '설정값을 확인하세요.'
 const taken=new Set()
 for(const e of r.items){
 if(!e||![e.name,e.maker,e.model,e.type].every(s=>typeof s==='string'&&s.length<=60)||!e.name.trim())return '장비명을 입력하세요.'
 if(!integer(e.u,1,r.units)||!integer(e.start,1,r.units-e.u+1))return '랙 범위를 벗어납니다. 장비 위치 또는 랙 용량을 조정하세요.'
 if(!between(e.w,1,483)||!between(e.h,1,e.u*44.45+.001))return '19인치 전면 폭(최대 483mm)과 사용 U에 맞는 높이를 확인하세요.'
 if(!between(e.d,1,r.inner))return '장비 깊이가 실장 가능 깊이 범위를 벗어납니다.'
 if(e.color!=null&&(typeof e.color!=='string'||!/^#[\da-f]{6}$/i.test(e.color)))return '장비 색상을 확인하세요.'
 if(e.photo!=null&&(typeof e.photo!=='string'||e.photo.length>260000||!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(e.photo)))return '장비 전면 사진을 확인하세요.'
 if(e.pic!=null&&(typeof e.pic!=='string'||!/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/.test(e.pic)||e.pic.length>1500000))return '도면 이미지가 올바르지 않습니다.'
 for(let j=e.start;j<e.start+e.u;j++){
 if(taken.has(j))return j+'U에 다른 장비가 있습니다.'
 taken.add(j)
 }
 }
 return ''
}
export function stats(r,skip=-1,min=1){
 const slots=new Array(r.units).fill(0)
 r.items.forEach((e,i)=>{if(i!==skip)slots.fill(1,e.start-1,e.start-1+e.u)})
 let run=0,max=0,first=0
 slots.forEach((v,i)=>{run=v?0:run+1;max=Math.max(run,max);if(!first&&run>=min)first=i+2-min})
 return {max,first,used:slots.reduce((a,b)=>a+b,0)}
}

export const topDown=items=>items.map((e,i)=>({e,i})).sort((a,b)=>b.e.start-a.e.start)
export function moveDevice(r,index,step){
 if(step!==-1&&step!==1)return r
 const order=topDown(r.items)
 const pos=order.findIndex(entry=>entry.i===index)
 if(pos<0||!order[pos+step])return r
 const {e:upper,i:a}=order[Math.min(pos,pos+step)]
 const {e:lower,i:b}=order[Math.max(pos,pos+step)]
 // Keep the outer boundaries and the number of empty U between the two devices.
 const items=r.items.slice()
 items[a]={...upper,start:lower.start}
 items[b]={...lower,start:upper.start+upper.u-lower.u}
 return {...r,items}
}
