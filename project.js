import {example,check} from './model.js'
import {newDesk} from './desk.js'
export const MAX_RACKS=12
export const newProject=()=>({version:2,racks:[example()],active:0})
export function parseProject(input){
 if(!input||typeof input!=='object')throw Error('구성 파일 형식을 확인하세요.')
 const next=Array.isArray(input.racks)?{version:2,racks:input.racks.slice(),active:input.active??0}:{version:2,racks:[input],active:0}
 if(!next.racks.length||next.racks.length>MAX_RACKS||!Number.isInteger(next.active)||next.active<0||next.active>=next.racks.length)throw Error('랙 수 또는 선택한 랙을 확인하세요.')
 for(const r of next.racks){if(!r||typeof r!=='object')throw Error('랙 정보를 확인하세요.');const error=check(r);if(error)throw Error(error)}
 return next
}
export const selected=p=>p.racks[p.active]
export function selectRack(p,index){return Number.isInteger(index)&&index>=0&&index<p.racks.length?{...p,active:index}:p}
export function replaceRack(p,r){
 const error=check(r);if(error)return {error}
 const racks=p.racks.slice();racks[p.active]=r
 return {project:{...p,racks},error:''}
}
export function appendRack(p,bays=0){
 if(p.racks.length>=MAX_RACKS)return {error:'랙은 최대 '+MAX_RACKS+'개까지 구성할 수 있습니다.'}
 const source=selected(p)
 const r=bays?newDesk(source,bays):{...(source.desk?example():source),person:source.person,stature:source.stature,items:[]}
 if(!r)return {error:'1~4베이를 선택하세요.'}
 return {project:{...p,racks:[...p.racks,r],active:p.racks.length},error:''}
}
export function deleteRack(p){
 if(p.racks.length<=1)return {error:'최소 1개의 랙이 필요합니다.'}
 const racks=p.racks.filter((_,i)=>i!==p.active)
 return {project:{...p,racks,active:Math.min(p.active,racks.length-1)},error:''}
}

// A copied configuration is a detached snapshot, never a reference to the source rack.
export function copyRack(p){
 return JSON.parse(JSON.stringify(selected(p)))
}
export function pasteRack(p,snapshot){
 if(!snapshot||typeof snapshot!=='object')return {error:'먼저 RACK 구성을 복사하세요.'}
 const error=check(snapshot)
 if(error)return {error}
 return replaceRack(p,JSON.parse(JSON.stringify(snapshot)))
}
