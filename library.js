import {check,example} from './model.js'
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
