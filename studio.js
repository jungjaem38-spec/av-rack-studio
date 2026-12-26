import {sections,rail,resizeDesk,widths,withItems} from './desk.js'
import {templates, templateKey, compareTemplates, validateTemplate, planTemplatePlacement, copyDeviceSelection, validateDeviceClipboard, planDeviceClipboard} from './library.js?v=30'
import {mountZoom} from './zoom.js'
import {equipment,details,mark} from './equipment.js?v=30'
import {drawRacks,frontPreview,frontPresets} from './view.js?v=30'
import {MAX_RACKS,newProject,parseProject,selected,selectRack,replaceRack,appendRack,deleteRack,copyRack,pasteRack} from './project.js'
import {example,check,stats,segments,isSpace,deviceCount,moveDevice,planSpace,casterPresets,casterSpec,wheelDiameter,overallHeight} from './model.js'
const $=id=>document.getElementById(id),val=id=>Number($(id).value),txt=(id,s)=>$(id).textContent=s
const icons={reset:'M3 5v6h6M4 10a9 9 0 1 1 2 8',folder:'M3 18V5h7l2 3h9v10a1 1 0 0 1-1 1H4zM3 11h18',save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',settings:'M4 7h5m4 0h7M4 17h9m4 0h3M9 4h4v6H9zM13 14h4v6h-4z',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',plus:'M12 4v16M4 12h16',front:'M5 3h14v18H5zM5 9h14M5 15h14',cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10',measure:'M3 6v12M21 6v12M3 12h18M8 9v3M16 9v3'}
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${icons[b.dataset.icon]}"/></svg>`))
$('open').setAttribute('aria-label','구성 불러오기')
let project=newProject(),unit=selected(project),r=rail(unit),scene=null,angle=0,pitch=0,iso=false,dims=true,toastTimer,frame
let rackClipboard=null,deviceClipboard=null
const deviceSelection=new Set()
const key='av-rack-studio-v1:'+new URL('./',import.meta.url).pathname
try{const saved=JSON.parse(localStorage.getItem(key));if(saved){project=parseProject(saved);unit=selected(project),r=rail(unit)}}catch{}
const clipboardKey=key+':rack-copy',deviceClipboardKey=key+':device-copy'
try{const saved=JSON.parse(sessionStorage.getItem(clipboardKey));if(saved&&!check(saved))rackClipboard=saved}catch{}
try{
 const saved=JSON.parse(sessionStorage.getItem(deviceClipboardKey))
 const devices=Array.isArray(saved)?saved:saved?[saved]:null
 if(!validateDeviceClipboard(devices))deviceClipboard=devices
}catch{}
function toast(msg){txt('toast',msg);$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,4200)}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(project));txt('status','이 브라우저에 자동 저장되었습니다.')}catch{txt('status','자동 저장 공간이 부족합니다. 구성 저장으로 파일을 받으세요.')}
}
function setProject(next){
 deviceSelection.clear()
 project=next;unit=selected(project),r=rail(unit);persist();render()
}
function commit(next){
 return commitUnit(unit.desk?withItems(unit,next.items):next)
}
function commitUnit(next){
 const result=replaceRack(project,next)
 if(result.error){toast(result.error);render();return false}
 setProject(result.project);return true
}
function redraw(override){
 const racks=override?project.racks.map((a,i)=>i===project.active?override:a):project.racks
 scene=drawRacks($('view'),racks,project.active,angle,dims,pitch)
 zoom.update()
}
const zoom=mountZoom($,{
 is3d:()=>iso,world:()=>scene,
 rotate:(dx,dy)=>{cancelAnimationFrame(frame);angle=(angle+dx)%360;pitch=Math.max(-90,Math.min(90,pitch+dy));redraw()},
 pick:(index,zone)=>chooseRack(index,true,zone)
})
new ResizeObserver(()=>{redraw();zoom.resize()}).observe($('view'))
function chooseRack(index,reveal=false,zone){
 if(!Number.isInteger(index)||index<0||index>=project.racks.length)return
 const next=selectRack(project,index),target=selected(next)
 if(zone&&target.desk&&sections(target.desk).some(s=>s.key===zone)){
  setProject(replaceRack(next,{...target,desk:{...target.desk,active:zone}}).project)
 }else if(index!==project.active)setProject(next)
 tab(true)
 if(reveal)zoom.reveal(index)
}
const unitName=(a=unit,i=project.active)=>(a.desk?'DESK ':'RACK ')+(i+1)
function renderRackStrip(){
 const strip=$('rackStrip')
 strip.replaceChildren()
 project.racks.forEach((rack,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=unitName(rack,i)+' · '+rack.units+'U'
  b.setAttribute('aria-pressed',i===project.active);b.onclick=()=>chooseRack(i,true)
  strip.append(b)
 })
 const active=strip.children[project.active]
 if(active&&strip.clientWidth){
  const left=active.getBoundingClientRect().left-strip.getBoundingClientRect().left+strip.scrollLeft
  if(left<strip.scrollLeft)strip.scrollLeft=left
  else if(left+active.offsetWidth>strip.scrollLeft+strip.clientWidth)strip.scrollLeft=left+active.offsetWidth-strip.clientWidth
 }
 txt('rackContext',unitName()+' · '+(unit.desk?unit.desk.bays+'베이 · 총 ':'')+unit.units+'U')
 txt('inventoryTitle',(unit.desk?r.label:unitName())+' 실장 장비')
 txt('rackCount',project.racks.length+'개')
 $('deskAdd').disabled=$('rackAdd').disabled=project.racks.length>=MAX_RACKS
 $('rackRemove').disabled=project.racks.length<=1
 renderClipboard()
}
// Keep single-device copying independent of the rack-configuration clipboard.
const copyIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>'
const pasteIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-3"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M12 11v6m-3-3h6"/></svg>'
function renderDeviceSelection(){
 const count=deviceSelection.size
 $('deviceCopy').disabled=!count
 $('deviceDelete').disabled=!count
 $('deviceDelete').textContent='선택 삭제'+(count?' ('+count+')':'')
 $('deviceCopy').innerHTML=copyIcon+'선택 복사'+(count?' ('+count+')':'')
 $('selectionCount').textContent=count?count+'대 선택됨':'장비를 체크하세요.'
 for(const box of $('rows').querySelectorAll('.selectDevice')){
  box.checked=deviceSelection.has(Number(box.dataset.index))
  box.closest('[data-item]').classList.toggle('selectedDevice',box.checked)
 }
}
function renderDeviceClipboard(){
 renderDeviceSelection()
 const plan=deviceClipboard?planDeviceClipboard(r,deviceClipboard):null
 const u=deviceClipboard?.reduce((sum,e)=>sum+e.u,0)||0
 $('devicePaste').disabled=!plan||!!plan.error
 txt('deviceClipboardStatus',deviceClipboard?(deviceClipboard.length===1?'복사: '+deviceClipboard[0].name+' · '+u+'U':'복사됨: '+deviceClipboard.length+'대 · '+u+'U'):'복사된 장비 없음')
 txt('deviceClipboardHint',plan?.error||'')
 $('deviceClipboardHint').hidden=!plan?.error
 for(const button of $('rows').querySelectorAll('.pasteItem')){
  const low=Number(button.dataset.low),high=Number(button.dataset.high)
  button.hidden=!plan||!!plan.error||u>high-low+1
  button.title=button.hidden?'빈 공간에 붙여넣기':(deviceClipboard.length===1?deviceClipboard[0].name:deviceClipboard.length+'대')+' · '+low+'U부터 붙여넣기'
  button.setAttribute('aria-label',button.title)
 }
}
function copySelectedDevices(){
 const result=copyDeviceSelection(r,deviceSelection)
 if(result.error)return toast(result.error)
 deviceClipboard=result.devices
 try{sessionStorage.setItem(deviceClipboardKey,JSON.stringify(deviceClipboard))}catch{}
 renderDeviceClipboard()
 toast(deviceClipboard.length+'대 장비 복사 완료')
}
function deleteSelectedDevices(){
 const items=r.items.filter((e,i)=>deviceSelection.has(i)&&!isSpace(e))
 const count=items.length
 if(!count)return
 const target=unit.desk?r.label:'RACK '+(project.active+1)
 if(!confirm(target+'의 선택 장비 '+count+'대를 삭제할까요?\n삭제한 위치는 빈 공간으로 유지됩니다.'))return
 if(!commit({...r,items:r.items.filter((e,i)=>isSpace(e)||!deviceSelection.has(i))}))return
 toast(count+'대 장비 삭제 완료')
}
function pasteDevice(start){
 if(!deviceClipboard)return toast('먼저 장비를 복사하세요.')
 const plan=planDeviceClipboard(r,deviceClipboard,start)
 if(plan.error)return toast(plan.error)
 if(!commit(plan.next))return
 const at=plan.start+(plan.u>1?'–'+(plan.start+plan.u-1):'')+'U'
 for(let i=plan.next.items.length-plan.added.length;i<plan.next.items.length;i++){
  $('rows').querySelector('[data-item="'+i+'"]')?.classList.add('moved')
 }
 toast(plan.added.length+'대 장비 · '+at+' 붙여넣기 완료')
}
$('deviceCopy').onclick=copySelectedDevices
$('deviceDelete').onclick=deleteSelectedDevices
$('devicePaste').innerHTML=pasteIcon+'장비 붙여넣기'
$('devicePaste').onclick=()=>pasteDevice()
function renderClipboard(){
 $('rackPaste').disabled=!rackClipboard
 txt('rackClipboardStatus',rackClipboard?'복사됨 · '+rackClipboard.units+'U · 장비 '+deviceCount(rackClipboard)+'대':'복사된 구성 없음')
}
$('rackCopy').onclick=()=>{
 rackClipboard=copyRack(project)
 try{sessionStorage.setItem(clipboardKey,JSON.stringify(rackClipboard))}catch{}
 renderClipboard();toast(unitName()+' 구성을 복사했습니다.')
}
$('rackPaste').onclick=()=>{
 const result=pasteRack(project,rackClipboard)
 if(result.error)return toast(result.error)
 if(stats(unit).occupied&&!confirm(unitName()+'의 기존 장비와 지정 빈 공간을 복사한 구성으로 교체할까요? 랙 규격도 함께 변경됩니다.'))return
 setProject(result.project);tab(true);zoom.reveal(project.active)
 toast(unitName()+'에 '+unit.units+'U 구성을 붙여넣었습니다.')
}
$('deskAdd').onclick=()=>$('deskChooser').showModal()
$('rackAdd').onclick=()=>addUnit(0)
function addUnit(bays){
 const result=appendRack(project,bays)
 if(result.error)return toast(result.error)
 setProject(result.project);tab(false);zoom.reset(false);zoom.reveal(project.active,true)
 toast(unitName()+' 추가 · 랙 설정에서 '+(bays?'상부와 하부 ':'')+'U를 변경하세요.')
}
$('rackRemove').onclick=()=>{
 if(project.racks.length<=1)return
 if(!confirm(unitName()+'을(를) 삭제할까요? 이 랙의 장비와 지정 빈 공간도 삭제됩니다.'))return
 const result=deleteRack(project)
 if(result.error)return toast(result.error)
 setProject(result.project);tab(true);zoom.reveal(project.active)
 toast('선택한 RACK을 삭제했습니다.')
}
$('details').onclick=()=>{
 details($,unit,edit,openSpace,key=>chooseRack(project.active,false,key))
 txt('layoutTitle',unitName()+' · '+unit.units+'U 구성')
}
function changeDesk(changes){
 const result=resizeDesk(unit,changes)
 if(result.error){toast(result.error);return render()}
 if(commitUnit(result.next))zoom.reveal(project.active)
}
const deskFields=['upper','lower','top','upperDepth','lowerDepth']
for(const id of deskFields)$(id).onchange=()=>changeDesk({[id]:val(id)})
widths.forEach((w,i)=>{
 const n=i+1,b=document.createElement('button'),choice=document.createElement('button')
 b.textContent=n+'베이';b.onclick=()=>changeDesk({bays:n});$('baySizes').append(b)
 choice.innerHTML='<span>'+n+'베이 · '+w.toLocaleString('en-US')+' mm<small>상부 '+4*n+'U + 하부 '+10*n+'U</small></span><strong>'+14*n+'U</strong>'
 choice.onclick=()=>{$('deskChooser').close();addUnit(n)}
 $('deskChoices').append(choice)
})
for(const n of [0,3,4,6,8,9]){
 const b=document.createElement('button')
 b.textContent=n+'U';b.value=n;b.onclick=()=>changeDesk({upper:n})
 $('upperChoices').append(b)
}
$('deskJump').onclick=()=>{tab(false);$('rackContext').scrollIntoView({block:'start'})}
function renderDesk(){
 const d=unit.desk
 for(const id of ['deskSpec','zonePanel','deskJump'])$(id).hidden=!d
 $('rackSpec').hidden=$('innerField').hidden=!!d
 $('height').readOnly=!!d
 $('width').max=d?3500:1500;$('width').min=d?510*d.bays+32:483
 $('depth').min=d?450:120
 $('height').min=d?600:Math.ceil(r.units*44.45+45)
 $('specTab').lastChild.textContent=d?'데스크 설정':'랙 설정'
 $('details').lastChild.textContent=d?'DESK 구성 자세히 보기':'RACK 구성 자세히 보기'
 $('add').lastChild.textContent=d?r.label+' · 장비 추가':'장비 추가'
 if(!d)return
 deskFields.forEach(id=>$(id).value=d[id])
 $('upperDepth').disabled=!d.upper;$('lowerDepth').disabled=!d.lower
 ;[...$('baySizes').children].forEach((b,i)=>b.setAttribute('aria-pressed',d.bays===i+1))
 for(const b of $('upperChoices').children)b.setAttribute('aria-pressed',d.upper===Number(b.value))
 const totals='상부 '+d.upper*d.bays+'U + 하부 '+d.lower*d.bays+'U'
 txt('deskSummary',d.bays+'베이 · '+totals+' = '+unit.units+'U\n본체 높이 '+unit.height+' mm · 상부 프레임 포함')
 txt('deskJump',d.bays+'베이 · '+totals+'  |  데스크 설정 ↓')
 const grid=$('zoneGrid')
 grid.replaceChildren();grid.style.gridTemplateColumns='repeat('+d.bays+',minmax(0,1fr))'
 for(const s of sections(d)){
  const b=document.createElement('button'),a=stats(rail(unit,s.key))
  b.innerHTML=s.label+'<span>'+a.used+'/'+s.units+'U</span>'
  b.setAttribute('aria-pressed',d.active===s.key)
  b.onclick=()=>commitUnit({...unit,desk:{...d,active:s.key}})
  grid.append(b)
 }
 txt('zoneHint',r.label+' 선택 · 배치 가능 '+stats(r).available+'U · 깊이 '+r.inner+' mm')
}
const preset=[12,18,24,32,36,42]
for(const n of preset){
 const button=document.createElement('button')
 button.textContent=n+'U';button.onclick=()=>changeUnits(n);$('sizes').append(button)
}
const fields=['width','depth','height','inner','finish','stature']
function wheelSettings(inches){
 const spec=casterSpec(inches)
 return {enabled:true,inches,lift:spec?.lift??+(wheelDiameter(inches)+25.4).toFixed(2)}
}
for(const spec of casterPresets){
 const button=document.createElement('button')
 button.textContent=spec.inches+'인치'
 button.title=spec.model+' · +'+spec.lift+' mm'
 button.onclick=()=>commitUnit({...unit,caster:wheelSettings(spec.inches)})
 $('wheelSizes').append(button)
}
$('noWheels').onclick=()=>{if(unit.caster?.enabled)commitUnit({...unit,caster:{...unit.caster,enabled:false}})}
$('withWheels').onclick=()=>commitUnit({...unit,caster:{...(unit.caster||wheelSettings(2)),enabled:true}})
$('wheelInches').onchange=()=>commitUnit({...unit,caster:wheelSettings(val('wheelInches'))})
$('wheelLift').onchange=()=>commitUnit({...unit,caster:{...unit.caster,lift:val('wheelLift')}})
function renderWheels(){
 const enabled=!!unit.caster?.enabled
 for(const [id,on] of [['noWheels',!enabled],['withWheels',enabled]]){
  $(id).classList.toggle('on',on);$(id).setAttribute('aria-pressed',on)
 }
 $('wheelOptions').hidden=!enabled
 txt('totalHeight',overallHeight(unit).toLocaleString('en-US')+' mm')
 if(!enabled)return
 const {inches,lift}=unit.caster,spec=casterSpec(inches)
 $('wheelInches').value=inches;$('wheelLift').value=lift
 ;[...$('wheelSizes').children].forEach((b,i)=>b.setAttribute('aria-pressed',casterPresets[i].inches===inches))
 const ref=lift===wheelSettings(inches).lift?(spec?spec.model+' 예시':'추정값 · 지름 + 25.4 mm'):'직접 설정'
 txt('wheelNote',ref+' · Ø'+wheelDiameter(inches)+' mm\n본체 높이는 바퀴를 빼고 입력하세요. 추가 높이는 제품에 맞게 수정할 수 있습니다.')
}
function reorder(index,step){
 const next=moveDevice(r,index,step)
 if(next===r||!commit(next))return
 const row=$('rows').querySelector('[data-item="'+index+'"]')
 row.classList.add('moved')
 const control=row.querySelector(step<0?'.up':'.down')
 const focus=control.disabled?row.querySelector('.editItem'):control
 focus.focus({preventScroll:true})
 row.scrollIntoView({block:'nearest',inline:'nearest'})
 txt('moved',(isSpace(next.items[index])?'지정 빈 공간':next.items[index].name)+' '+row.querySelector('b').textContent+'로 이동했습니다.')
}
function render(){
 renderRackStrip()
 renderWheels();renderDesk()
 fields.forEach(id=>$(id).value=unit[id]??"")
 $('units').value=r.units+'U';$('person').checked=r.person;$('range').value=r.stature
 $('range').disabled=$('stature').disabled=!r.person
 $('inner').max=r.depth
 txt('rail',Number((r.units*44.45).toFixed(2)).toLocaleString('en-US')+' mm')
 txt('tag',(unit.desk?'D':'R')+(project.active+1)+' · '+unit.units+'U');txt('count',deviceCount(r))
 ;[...$('sizes').children].forEach((b,i)=>b.classList.toggle('on',preset[i]===r.units))
 const {used,max,reserved,available}=stats(unit),pct=+(100*used/unit.units).toFixed(1)
 txt('percent',pct+'%');$('fill').style.width=pct+'%'
 txt('ratio',used+'U / '+unit.units+'U');txt('used','사용 '+used+'U');txt('free','여유 '+(unit.units-used)+'U');txt('gap','최대 연속 배치 가능 '+max+'U');$('reserved').hidden=!reserved;txt('reserved','지정 빈 공간 '+reserved+'U · 배치 가능 '+available+'U')
 $('rows').replaceChildren()
 segments(r).forEach(({e,i,low,high},pos,order)=>{
  const row=document.createElement('div'),button=document.createElement('button')
  const label=document.createElement('span'),name=document.createElement('span'),loc=document.createElement('b')
  const device=e&&!isSpace(e),size=high-low+1
  if(e)row.dataset.item=i
  button.type='button';button.className='editItem'
  name.textContent=device?e.name:(e?'지정 빈 공간 ':'빈 공간 ')+size+'U'
  loc.textContent=(size>1?low+'–'+high:low)+'U'
  label.append(name,loc)
  if(device){button.append(mark(e),label);button.onclick=()=>edit(i)}
  else{
   row.className=e?'gapRow reservedGap':'gapRow'
   const icon=document.createElement('i');icon.className='gapMark';button.append(icon,label)
   button.onclick=()=>openSpace(i??-1,low,high)
  }
  if(device){
   const selectLabel=document.createElement('label'),box=document.createElement('input')
   selectLabel.className='deviceSelectLabel'
   box.type='checkbox';box.className='selectDevice';box.dataset.index=i
   box.setAttribute('aria-label',name.textContent+' '+loc.textContent+' 선택')
   box.checked=deviceSelection.has(i)
   box.onchange=()=>{if(box.checked)deviceSelection.add(i);else deviceSelection.delete(i);renderDeviceSelection()}
   selectLabel.append(box);row.append(selectLabel)
  }
  row.append(button)
  if(!device&&!e){
   const paste=document.createElement('button')
   paste.type='button';paste.className='pasteItem';paste.hidden=true
   paste.dataset.low=low;paste.dataset.high=high
   paste.innerHTML=pasteIcon+'<span>붙여넣기</span>'
   paste.onclick=()=>pasteDevice(low)
   row.append(paste)
  }
  for(const step of [-1,1]){
   const move=document.createElement('button'),up=step<0
   move.type='button';move.className=up?'up':'down'
   move.title=up?'위 구간과 교환':'아래 구간과 교환'
   move.setAttribute('aria-label',name.textContent+' '+loc.textContent+' '+move.title)
   move.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l7-7 7 7"/></svg>'
   const adjacent=order[pos+step]
   move.disabled=!adjacent
   move.onclick=()=>{if(!adjacent)return;if(e)reorder(i,step);else if(adjacent.e)reorder(adjacent.i,-step)}
   row.append(move)
  }
  $('rows').append(row)
 })
 $('clear').disabled=!r.items.length
 renderDeviceClipboard()
 redraw()
}
function changeUnits(n){
 if(n===r.units)return render()
 const next={...r,units:n,height:Math.round(n*44.45+133)}
 if(!Number.isInteger(n)||n<1||n>60){toast('1~60U 사이의 용량을 입력하세요.');return render()}
 const overflow=r.items.some(e=>e.start+e.u-1>n)
 if(overflow){
 if(stats(r).occupied>n){toast('장비 또는 지정 빈 공간이 너무 많습니다. 일부를 비워주세요.');return render()}
 if(!confirm('현재 위치를 벗어나는 장비 또는 지정 빈 공간이 있습니다. 순서대로 아래부터 재배치할까요?'))return render()
 let start=1;next.items=[...r.items].sort((a,b)=>a.start-b.start).map(e=>{const moved={...e,start};start+=e.u;return moved})
 }
 commit(next)
}
$('minus').onclick=()=>changeUnits(r.units-1);$('plus').onclick=()=>changeUnits(r.units+1)
$('units').onfocus=()=> $('units').select()
$('units').onchange=()=>changeUnits(Number($('units').value.trim().replace(/\s*u$/i,'')))
document.querySelector('aside').onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()}
fields.forEach(id=>$(id).onchange=()=>{
 const n=id==='finish'?$(id).value:val(id)
 const next={...unit,[id]:n}
 if(id==='depth'&&!unit.desk)next.inner=Math.max(1,n-(r.depth-r.inner))
 commitUnit(next)
})
$('person').onchange=e=>commitUnit({...unit,person:e.target.checked})
$('range').oninput=()=>{$('stature').value=val('range');redraw({...unit,stature:val('range')})}
$('range').onchange=()=>commitUnit({...unit,stature:val('range')})
function tab(list){
 $('spec').hidden=list;$('inventory').hidden=!list
 $('specTab').classList.toggle('on',!list);$('listTab').classList.toggle('on',list)
}
$('listTab').onclick=()=>tab(true);$('specTab').onclick=()=>tab(false)
$('clear').onclick=()=>{if(confirm((unit.desk?r.label:'선택한 RACK')+'의 장비와 지정 빈 공간을 모두 비울까요?'))commit({...r,items:[]})}
$('reset').onclick=()=>{if(confirm(unitName()+'을 24U 랙 예제로 바꿀까요?')){commitUnit(example());tab(false);mode(false)}}
function download(blob,filename){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download=filename
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('save').onclick=()=>{
 download(new Blob([JSON.stringify(project)],{type:'application/json'}),'AV-Rack-'+(project.racks.length===1?(unit.desk?'Desk-':'')+unit.units+'U':project.racks.length+'-RACKs')+'.json')
 toast('편집용 JSON 파일은 폴더 버튼으로 다시 열 수 있습니다.')
}
// Freeze the live SVG including its viewBox before starting the asynchronous image decode.
async function previewPng(view){
 const svg=view.cloneNode(true)
 svg.querySelectorAll('[data-selection]').forEach(el=>el.remove())
 const {width,height}=svg.viewBox.baseVal
 if(!(width>0&&height>0))throw Error('Empty preview')
 const scale=Math.min(3072,Math.max(2048,3*Math.max(view.clientWidth,view.clientHeight)))/Math.max(width,height)
 const w=Math.round(width*scale),h=Math.round(height*scale)
 svg.setAttribute('width',w);svg.setAttribute('height',h)
 svg.setAttribute('preserveAspectRatio','none')
 const xml=new XMLSerializer().serializeToString(svg)
 const url=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}))
 try{
  const img=new Image()
  await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src=url})
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#edf2f8';ctx.fillRect(0,0,w,h)
  ctx.drawImage(img,0,0,w,h)
  const png=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(!png)throw Error('PNG encoding failed')
  return png
 }finally{URL.revokeObjectURL(url)}
}
$('png').onclick=async()=>{
 const button=$('png')
 const filename='AV-Rack-'+(project.racks.length===1?(unit.desk?'Desk-':'')+unit.units+'U':project.racks.length+'-RACKs')+'-'+(iso?'3D':'front')+'-'+$('zoomLevel').textContent.replace('%','pct')+'.png'
 button.disabled=true
 try{
  download(await previewPng($('view')),filename)
  toast('현재 미리보기의 PNG 다운로드를 요청했습니다.')
 }catch{toast('PNG를 만들 수 없습니다. 화면을 새로고침한 뒤 다시 시도하세요.')}
 finally{button.disabled=false}
}
$('open').onclick=()=>$('project').click()
$('project').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 e.target.value=''
 try{if(file.size>40000000)throw Error();const next=parseProject(JSON.parse(await file.text()))
 if(confirm('현재 전체 RACK 구성을 선택한 파일로 바꿀까요?')){setProject(next);zoom.reset(true);tab(false)}
 }catch{toast('저장한 Rack Studio 구성 파일을 선택하세요.')}
}
function mode(value){
 zoom.reset()
 iso=value
 $('view').classList.toggle('rotate',iso);$('front').classList.toggle('on',!iso);$('iso').classList.toggle('on',iso)
 const from=angle%360,to=value?32:0,fromPitch=pitch,toPitch=value?15:0,t0=performance.now()
 cancelAnimationFrame(frame)
 function tick(now){
 const f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(now-t0)/340)
 angle=to+(from-to)*(1-f)**3;pitch=toPitch+(fromPitch-toPitch)*(1-f)**3;redraw()
 if(f<1)frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick);render()
}
$('front').onclick=()=>mode(false);$('iso').onclick=()=>mode(true);$('fit').onclick=()=>zoom.reset(true)
$('dims').onclick=()=>{dims=!dims;$('dims').classList.toggle('on',dims);$('dims').setAttribute('aria-pressed',dims);redraw()}
let editing=-1,worker,pic,geom,timer,busy=false,cad=false,job=0,libraryMode=false,libraryRequest=0,spaceMode=false,spaceReturnCad=false
const cancel=()=>{job++;worker?.terminate();clearTimeout(timer);busy=false}
let presetDraft=null,presetLock=null
const extras=equipment($,verify,toast,applyPreset)
function lockedU(){return !cad&&!spaceMode?presetLock:null}
function syncPresetLock(){
 const u=lockedU(),field=$('eu')
 field.disabled=u!==null;$('uLockHint').hidden=u===null
 if(u!==null)field.value=u
}
function applyPreset(preset){
 const ids=['ew','eh','ed','eu','start','maker','model']
 if(preset.type){
  if(!presetDraft)presetDraft={before:Object.fromEntries(ids.map(id=>[id,$(id).value])),auto:{}}
  const previous=presetDraft.auto
  $('ew').value=preset.w??482.6;$('eh').value=preset.h??(preset.u*44.45-2).toFixed(2)
  if(preset.d!=null)$('ed').value=preset.d
  else if(preset.blank||preset.category==='optical')$('ed').value=2
  else if(previous.ed!==undefined&&$('ed').value===previous.ed)$('ed').value=presetDraft.before.ed
  for(const id of ['maker','model']){
   if(preset[id])$(id).value=preset[id]
   else if(previous[id]!==undefined&&$(id).value===previous[id])$(id).value=presetDraft.before[id]
  }
  presetLock=preset.u;$('eu').value=preset.u;position()
  presetDraft.auto=Object.fromEntries(ids.map(id=>[id,$(id).value]))
  $('name').value=preset.name
 }else{
  // Custom mode restores any unchanged automatic fields and allows free U and photo input.
  if(presetDraft)for(const id of ids)if($(id).value===presetDraft.auto[id])$(id).value=presetDraft.before[id]
  presetDraft=null;presetLock=null
 }
 syncPresetLock()
}
function method(use){
 if(spaceMode&&use)return
 cancel();if(use)extras.end();cad=use;libraryMode=false;libraryRequest++;$('deviceLibrary').hidden=true;$('editorFields').hidden=false;$('libraryTab').classList.remove('on');$('photos').hidden=cad
 $('manual').classList.toggle('on',!cad);$('cad').classList.toggle('on',cad);$('importer').hidden=!cad
 $('drawing').hidden=!cad||!pic
 $('file').value='';txt('cadinfo',pic?'저장한 전면도입니다. 새 도면을 선택하면 교체됩니다.':'전면도 한 개가 있는 DWG를 선택하세요. 최대 15MB까지 이 기기에서만 처리합니다.')
 $('scale').disabled=!geom;verify()
}
function syncSpaceControls(){
 $('spaceToggle').checked=spaceMode
 $('deviceFields').disabled=spaceMode
 $('deviceFields').classList.toggle('mutedFields',spaceMode)
 $('cad').disabled=spaceMode;$('libraryTab').disabled=spaceMode
 $('saveLibrary').disabled=spaceMode
 const e=r.items[editing]
 txt('title',(unit.desk?r.label:unitName())+' · '+(e?(spaceMode?'지정 빈 공간 수정':'장비 수정'):'장비 추가'))
 txt('commit',e?'변경 적용':spaceMode?'빈 공간 추가':'랙에 배치')
 $('del').hidden=!e
 txt('del',isSpace(e)?'지정 해제':'삭제')
}
function setSpaceMode(enabled){
 if(enabled){
  spaceReturnCad=cad;cancel();extras.end()
  if(cad||libraryMode)method(false)
  spaceMode=true;txt('libraryStatus','')
 }else spaceMode=false
 syncSpaceControls()
 if(!enabled&&spaceReturnCad){spaceReturnCad=false;method(true)}else verify()
}
function edit(i,preferredStart,preferredU){
 editing=i;spaceMode=false;spaceReturnCad=false;libraryMode=false;presetDraft=null;presetLock=null
 const e=r.items[i],device=isSpace(e)?undefined:e
 if(device?.type&&!device.photo&&!device.pic&&frontPresets.some(p=>p.type===device.type))presetLock=device.u
 pic=device?.pic;geom=null;$('libraryStatus').textContent='';$('librarySearch').value=''
 const values={name:'',model:'',maker:'',ew:device?.w??482.6,eh:device?.h??44,ed:device?.d??Math.min(300,r.inner),eu:e?.u??preferredU??1,start:e?.start??preferredStart??(stats(r).first||1)}
 for(const id in values)$(id).value=device?.[id]??values[id]
 $('start').max=$('eu').max=r.units
 syncSpaceControls()
 if(pic)$('drawingImg').src=pic
 extras.begin(device,r.items);$('scale').value='';method(!!pic)
 if(isSpace(e))setSpaceMode(true)
 $('editor').showModal()
}
function openSpace(index,low,high){
 edit(index,low,high-low+1)
 if(index<0)setSpaceMode(true)
}
function currentSpacePlan(){
 let source=r
 if(editing>=0&&!isSpace(r.items[editing])){
  source={...r,items:r.items.map((e,i)=>i===editing?{kind:'space',name:'빈 공간',start:e.start,u:e.u}:e)}
 }
 return planSpace(source,editing,val('start'),val('eu'))
}
function verifySpace(){
 const low=val('start'),u=val('eu'),plan=currentSpacePlan()
 const converting=editing>=0&&!isSpace(r.items[editing])
 $('commit').disabled=!!plan.error
 $('check').style.color=plan.error?'#b44c34':'#226a57'
 txt('check',plan.error||('U'+low+' ~ U'+(low+u-1)+' · 빈 공간 '+u+'U'+(plan.moved?' · 위쪽 '+plan.moved+'개 구간을 이동합니다.':' · 기존 위치 유지')+(converting?' · 기존 장비를 빈 공간으로 변경합니다.':'')))
 return plan
}
$('spaceToggle').onchange=()=>setSpaceMode($('spaceToggle').checked)
$('add').onclick=()=>edit(-1)
$('close').onclick=()=>$('editor').close()
$('editor').onclose=()=>{libraryRequest++;cancel();extras.end()}
$('manual').onclick=()=>{if(!spaceMode)method(false)};$('cad').onclick=()=>{if(!spaceMode)method(true)}
$('del').onclick=()=>{
 if(editing<0)return
 const gap=isSpace(r.items[editing])
 if(!gap&&!confirm('이 장비를 랙에서 뺄까요?'))return
 if(commit({...r,items:r.items.filter((_,i)=>i!==editing)})){$('editor').close();tab(true);if(gap)toast('지정 빈 공간을 해제했습니다.')}
}
function template(){
 const e={name:$('name').value.trim(),maker:$('maker').value.trim(),model:$('model').value.trim(),w:val('ew'),h:val('eh'),u:lockedU()??val('eu'),d:val('ed')}
 if(cad&&pic)e.pic=pic
 Object.assign(e,extras.values(cad))
 return e
}
function proposal(){
 const e={...template(),start:val('start')}
 const items=r.items.slice();items[editing<0?items.length:editing]=e
 return {...r,items}
}
async function showLibrary(){
 if(spaceMode)return
 libraryMode=true;cancel();const token=++libraryRequest
 $('editorFields').hidden=true;$('deviceLibrary').hidden=false
 $('manual').classList.remove('on');$('cad').classList.remove('on');$('libraryTab').classList.add('on')
 txt('libraryHint',editing<0?'장비를 선택하면 가장 아래쪽의 연속 빈 공간에 즉시 배치합니다.':'장비를 선택하면 현재 위치의 장비를 즉시 교체합니다. 위치 및 용량이 맞아야 합니다.')
 $('libraryPlacementStatus').hidden=true
 txt('libraryRows','라이브러리를 불러오는 중…')
 try{
  const entries=await templates('all')
  if(token!==libraryRequest||!libraryMode)return
  const q=$('librarySearch').value.trim().normalize('NFKC').toLowerCase()
  const list=entries.filter(({device:e})=>[e.name,e.maker,e.model].join(' ').normalize('NFKC').toLowerCase().includes(q)).sort((a,b)=>compareTemplates(a.device,b.device))
  $('libraryRows').replaceChildren()
  if(!list.length){txt('libraryRows',q?'검색 결과가 없습니다.':'저장한 장비가 없습니다. 직접 입력 후 라이브러리에 저장하세요.');return}
  for(const {id,device:e} of list){
   const row=document.createElement('div'),load=document.createElement('button'),remove=document.createElement('button'),info=document.createElement('span'),name=document.createElement('strong'),spec=document.createElement('small')
   row.className='libraryRow';load.type=remove.type='button';load.className='libraryLoad'
   name.textContent=e.name;spec.textContent=[e.maker,e.model,e.u+'U',e.w+' × '+e.h+' × '+e.d+' mm'].filter(Boolean).join(' · ')
   if(e.photo||e.pic||e.type){const img=document.createElement('img');img.src=e.photo||e.pic||frontPreview(e);img.alt='';load.append(img)}else load.append(mark(e))
   info.append(name,spec);load.append(info);load.title=editing<0?'즉시 배치':'현재 위치의 장비 교체';load.onclick=()=>loadTemplate(e)
   remove.textContent='삭제';remove.setAttribute('aria-label',e.name+' 라이브러리에서 삭제')
   remove.onclick=async()=>{if(!confirm(e.name+'을(를) 라이브러리에서 삭제할까요? 실장된 장비는 유지됩니다.'))return
    try{await templates('delete',id);if(libraryMode)showLibrary()}catch{toast('라이브러리 삭제에 실패했습니다.')}
   }
   row.append(load,remove);$('libraryRows').append(row)
  }
 }catch{if(token===libraryRequest)txt('libraryRows','브라우저 저장소를 사용할 수 없습니다.')}
}
function loadTemplate(e){
 if(!libraryMode||!$('editor').open)return
 const plan=planTemplatePlacement(r,e,editing)
 if(plan.error){
  $('libraryPlacementStatus').hidden=false
  $('libraryPlacementStatus').style.color='#b44c34'
  txt('libraryPlacementStatus',plan.error)
  return
 }
 if(!commit(plan.next))return
 libraryMode=false;libraryRequest++
 $('editor').close();tab(true)
 const {start,u,name}=plan.item
 toast(name+' · '+start+(u>1?'–'+(start+u-1):'')+'U에 적용했습니다.')
}
$('libraryTab').onclick=showLibrary
$('librarySearch').oninput=showLibrary
$('saveLibrary').onclick=async()=>{
 if(spaceMode)return
 const button=$('saveLibrary'),e=template()
 const err=extras.loading()||busy?'이미지 처리 완료 후 저장하세요.':cad&&!pic?'DWG를 선택하세요.':validateTemplate(e)
 if(err){txt('libraryStatus',err);return}
 button.disabled=true
 try{
  const id=templateKey(e)
  if(await templates('get',id)&&!confirm('같은 이름·제조사·모델의 저장 장비를 업데이트할까요?'))return
  await templates('put',id,e)
  extras.remember(cad)
  txt('libraryStatus','라이브러리에 저장했습니다.');toast('장비를 라이브러리에 저장했습니다.')
 }catch{txt('libraryStatus','저장에 실패했습니다. 브라우저 저장 공간을 확인하세요.')}
 finally{button.disabled=spaceMode}
}
function verify(){
 if(libraryMode)return false
 syncPresetLock()
 if(spaceMode)return !verifySpace().error
 extras.preview(cad)
 const err=!cad&&extras.loading()?'사진을 처리하고 있습니다.':busy?'도면 처리 중입니다.':cad&&!pic?'DWG를 선택하거나 직접 입력을 이용하세요.':check(proposal())
 $('commit').disabled=!!err;$('check').style.color=err?'#b44c34':'#226a57'
 txt('check',err||('U'+val('start')+' ~ U'+(val('start')+val('eu')-1)+' · 깊이 여유 '+ +(r.inner-val('ed')).toFixed(1)+' mm'))
 return !err
}
function suggest(){
 if(lockedU()!==null)return syncPresetLock()
 const u=Math.ceil(val('eh')/44.45-1e-6)
 $('eu').value=u;position()
}
function position(){
 const first=stats(r,editing,val('eu')).first
 if(editing<0&&first)$('start').value=first
}
$('form').oninput=e=>{
 if(libraryMode||e.target.id==='spaceToggle')return
 if(!spaceMode){if(e.target.id==='eh')suggest();if(e.target.id==='eu')position()}
 verify()
}
$('form').onsubmit=e=>{
 e.preventDefault();if(libraryMode)return
 if(spaceMode){
  const plan=verifySpace()
  if(!plan.error&&commit(plan.next)){$('editor').close();tab(true);toast('지정 빈 공간을 적용했습니다.')}
 }else if(verify()&&commit(proposal())){
  extras.remember(cad);$('editor').close();tab(true)
  if(iso)redraw()
  toast('랙에 적용했습니다.')
 }
}
function measure(){
 if(!geom)return
 const unit=val('scale')
 if(unit){
 $('ew').value=+(geom.w*unit).toFixed(2);$('eh').value=+(geom.h*unit).toFixed(2);suggest()
 }else{$('ew').value=$('eh').value=$('eu').value=''}
 txt('cadinfo',(unit?'전체 도면 범위로 폭과 높이를 추정했습니다.':'단위를 선택하거나 폭과 높이를 입력하세요.')+' 치수선·다중 뷰가 있으면 값을 수정하세요. 깊이는 직접 입력하세요.')
 verify()
}
$('scale').onchange=measure
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 cancel();const token=job
 pic=null;geom=null;busy=true;$('drawing').hidden=true;verify()
 const fail=msg=>{if(token!==job)return;cancel();txt('cadinfo',msg||'도면을 읽을 수 없습니다. 2D 전면도 DWG 또는 직접 입력을 이용하세요.');verify()}
 if(!/\.dwg$/i.test(file.name)||file.size>15*1024*1024)return fail('15MB 이하의 DWG를 선택하세요.')
 try{
 txt('cadinfo','도면 해석 중… 처음에는 판독기 다운로드가 필요합니다.')
 const bytes=await file.arrayBuffer()
 if(token!==job)return
 if(!/^AC10\d\d/.test(new TextDecoder().decode(bytes.slice(0,6))))return fail('DWG 파일 형식을 확인하세요.')
 worker=new Worker('./reader.js',{type:'module'})
 timer=setTimeout(()=>fail('읽기 시간이 초과됐습니다. 단순화한 전면도로 다시 시도하세요.'),60000)
 worker.onerror=()=>fail()
 worker.onmessage=async ({data})=>{
 if(token!==job||!data)return fail()
 const {svg,w,h,scale}=data
 let url
 try{
 const canvas=document.createElement('canvas')
 canvas.width=Math.max(1,Math.round(1500*Math.min(1,w/h)));canvas.height=Math.max(1,Math.round(1500*Math.min(1,h/w)))
 const markup=svg.replace('width="100%" height="100%"','width="'+canvas.width+'" height="'+canvas.height+'"').replace(/stroke="#000000"/gi,'stroke="#eaf2ff"')
 url=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml'}))
 const image=new Image();image.src=url;await image.decode()
 if(token!==job)return
 const ctx=canvas.getContext('2d');ctx.fillStyle='#172537';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height)
 const png=canvas.toDataURL()
 if(png.length>1500000)return fail('도면이 너무 복잡합니다. 전면도만 분리해 주세요.')
 pic=png;geom={w,h};$('drawingImg').src=pic;$('drawing').hidden=false
 $('scale').disabled=false;$('scale').value=scale;$('ed').value=''
 if(!$('name').value)$('name').value=file.name.slice(0,-4).slice(0,55)
 cancel();measure()
 }catch{fail()}finally{if(url)URL.revokeObjectURL(url)}
 }
 worker.postMessage(bytes,[bytes])
 }catch{fail()}
}
render()
