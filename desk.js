// MASCO nominal widths. Rail counts are independent of the desk width.
export const widths=[575,1085,1595,2105]
export const deskHeight=d=>d.top+(d.upper?Math.ceil(d.upper*44.45+55):0)
export const deskTotal=d=>d.bays*(d.upper+d.lower)
export function sections(d){
 return ['upper','lower'].flatMap(t=>d[t]?Array.from({length:d.bays},(_,i)=>({
  key:t+(i+1),label:(t==='upper'?'상부':'하부')+' '+(i+1),tier:t,index:i,units:d[t],inner:d[t+'Depth']
 })):[])
}
// Reuse the existing single-rail editor, without ever concatenating adjacent rails.
export function rail(r,key=r.desk?.active){
 if(!r.desk)return r
 const section=sections(r.desk).find(s=>s.key===key)
 return {...section,width:510,height:Math.ceil(section.units*44.45+55),depth:r.depth,
  finish:r.finish,person:r.person,stature:r.stature,items:r.desk.slots[key]}
}
export function withItems(r,items){
 const d=r.desk
 return {...r,desk:{...d,slots:{...d.slots,[d.active]:items}}}
}
export function resizeDesk(r,changes){
 const d={...r.desk,...changes}
 if(!Number.isInteger(d.bays)||d.bays<1||d.bays>4)return {error:'1~4베이를 선택하세요.'}
 if(![d.upper,d.lower].every(n=>Number.isInteger(n)&&n>=0&&n<=20)||!deskTotal(d))return {error:'상부와 하부 중 한 곳 이상에 1~20U를 지정하세요.'}
 const next=sections(d)
 const removed=sections(r.desk).find(s=>!next.some(n=>n.key===s.key)&&d.slots[s.key]?.length)
 if(removed)return {error:removed.label+'에 장비 또는 지정 빈 공간이 있습니다. 먼저 해당 구역을 비워 주세요.'}
 d.slots=Object.fromEntries(next.map(s=>[s.key,d.slots[s.key]||[]]))
 if(!next.some(s=>s.key===d.active))d.active=next[0].key
 return {next:{...r,desk:d,width:changes.bays?widths[d.bays-1]:r.width,height:deskHeight(d),units:deskTotal(d)}}
}
export function newDesk({person=true,stature=175}={},bays=2){
 const desk={slots:{},bays:1,upper:4,lower:10,upperDepth:300,lowerDepth:500,top:730}
 return resizeDesk({desk,depth:900,person,stature,finish:'black',items:[]},{bays}).next
}
export function checkDesk(r,check){
 const d=r.desk
 const valid=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b
 if(!d||!valid(d.bays,1,4)||!valid(d.upper,0,20)||!valid(d.lower,0,20)||!deskTotal(d)||r.units!==deskTotal(d))return '데스크 베이 수와 상·하부 U를 확인하세요.'
 const minWidth=510*d.bays+32,minTop=Math.max(600,Math.ceil(d.lower*44.45+105))
 if(!valid(r.width,minWidth,3500))return '이 데스크의 폭은 '+minWidth+'~3,500 mm로 입력하세요.'
 if(!valid(r.depth,450,2000))return '데스크 깊이는 450~2,000 mm로 입력하세요.'
 if(!valid(d.top,minTop,1250)||r.height!==deskHeight(d))return '하부 프레임을 고려해 상판 높이를 '+minTop+'~1,250 mm로 입력하세요.'
 if(!valid(d.upperDepth,100,2000)||!valid(d.lowerDepth,100,2000))return '실장 깊이는 100~2,000 mm로 입력하세요.'
 if(d.upper&&d.upperDepth>r.depth-180)return '상부 실장 깊이는 상판 여유를 고려해 '+(r.depth-180)+' mm 이하로 입력하세요.'
 if(d.lower&&d.lowerDepth>r.depth-80)return '하부 실장 깊이는 '+(r.depth-80)+' mm 이하로 입력하세요.'
 const list=sections(d)
 if(!Array.isArray(r.items)||r.items.length||!d.slots||!list.some(s=>s.key===d.active)||Object.keys(d.slots).length!==list.length)return '데스크 실장 구역을 확인하세요.'
 for(const s of list){
  const error=check(rail(r,s.key))
  if(error)return s.label+' · '+error
 }
 return ''
}
