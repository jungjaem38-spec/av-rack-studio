import {check,example,stats,isSpace} from './model.js'
const normal=s=>s.trim().normalize('NFKC').toLowerCase().replace(/\s+/g,' ')
export const templateKey=e=>JSON.stringify([e.name,e.maker,e.model].map(normal))
const collator=new Intl.Collator(['ko','en'],{numeric:true,sensitivity:'base',ignorePunctuation:false})
const group=s=>/^[\p{P}\p{S}]/u.test(s)?0:/^\d/.test(s)?1:/^[a-z]/i.test(s)?2:/^[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]/u.test(s)?3:4
export function compareTemplates(a,b){
 const x=normal(a.name),y=normal(b.name)
 return group(x)-group(y)||collator.compare(x,y)||collator.compare(a.maker,b.maker)||collator.compare(a.model,b.model)||templateKey(a).localeCompare(templateKey(b))
}
export function validateTemplate(device){
 const rack={...example(),units:60,height:3000,depth:2000,inner:2000,items:[{...device,start:1}]}
 return check(rack)
}
// Direct placement uses the stored template, not the editor's current draft or photo cache.
// Existing rows are replaced only in their original position; new rows use the lowest available contiguous U.
export function planTemplatePlacement(r,device,index=-1,preferredStart){
 const fail=error=>({error})
 if(!device||isSpace(device))return fail('등록된 장비 정보가 올바르지 않습니다.')
 const invalid=validateTemplate(device)
 if(invalid)return fail(invalid)
 if(device.d>r.inner)return fail('장비 깊이가 실장 가능 깊이 범위를 벗어납니다.')
 if(index!==-1&&(!Number.isInteger(index)||index<0||index>=r.items.length))return fail('수정할 장비가 존재하지 않습니다.')
 if(preferredStart!==undefined&&(index!==-1||!Number.isInteger(preferredStart)||preferredStart<1||preferredStart>r.units-device.u+1))return fail('선택한 빈 공간에 장비가 들어가지 않습니다.')
 const start=index<0?(preferredStart??stats(r,-1,device.u).first):r.items[index].start
 if(!start)return fail(device.u+'U를 연속으로 배치할 수 있는 빈 공간이 없습니다.')
 const items=r.items.slice(),item={...device,start}
 items[index<0?items.length:index]=item
 const next={...r,items},error=check(next)
 return error?fail(error):{next,item,error:''}
}
let opening
function database(){
 if(!opening)opening=new Promise((resolve,reject)=>{
  const request=indexedDB.open('rack-device-library:'+new URL('./',import.meta.url).pathname,1)
  request.onupgradeneeded=()=>request.result.createObjectStore('devices',{keyPath:'id'})
  request.onsuccess=()=>resolve(request.result)
  request.onerror=()=>reject(request.error)
 }).catch(err=>{opening=null;throw err})
 return opening
}
export async function templates(action,id,device){
 const db=await database()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('devices',['put','delete'].includes(action)?'readwrite':'readonly'),store=tx.objectStore('devices')
  const request=action==='all'?store.getAll():action==='get'?store.get(id):action==='delete'?store.delete(id):store.put({id,device})
  tx.oncomplete=()=>resolve(request.result)
  tx.onabort=()=>reject(tx.error)
 })
}
