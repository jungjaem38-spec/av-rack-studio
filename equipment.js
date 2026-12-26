import {sections,rail} from './desk.js'
import {stats,segments,isSpace,deviceCount,overallHeight} from './model.js'
export {segments} from './model.js'
import {frontPreview} from './view.js?v=29'
import {categories,frontPresets,searchPresets} from './catalog.js?v=29'
import {opticalFor} from './optical.js'

const shades=[['기본','#354355'],['파랑','#2865cf'],['청록','#008477'],['초록','#3f883f'],['주황','#df7827'],['빨강','#ca4053'],['보라','#8654cd']]
export function mark(e){
 const el=document.createElement('i')
 el.className='deviceMark'
 el.style.backgroundColor=e.color||shades[0][1]
 return el
}
const span=(a,b)=>a===b?a+'U':a+'–'+b+'U'
export function details($,r,edit,openSpace,selectZone){
 const {used,max,reserved,available}=stats(r)
 const modal=$('layout'),plan=$('rackPlan')
 $('layoutTitle').textContent=r.units+'U RACK 구성'
 const wheels=r.caster?.enabled?'본체 '+r.height+' mm + '+r.caster.inches+'인치 바퀴 '+r.caster.lift+' mm':'바퀴 없음'
 $('rackInfo').textContent='폭 '+r.width+' × 깊이 '+r.depth+' × 전체 높이 '+overallHeight(r)+' mm\n'+wheels+'\n장비 '+deviceCount(r)+'대 · 사용 '+used+'U · 여유 '+(r.units-used)+'U'+(reserved?' (지정 '+reserved+'U · 배치 가능 '+available+'U)':'')+'\n최대 연속 배치 가능 '+max+'U'+(r.desk?'\n'+r.desk.bays+'베이 · 베이당 상부 '+r.desk.upper+'U / 하부 '+r.desk.lower+'U':' · 실장 깊이 '+r.inner+' mm')
 plan.replaceChildren()
 const rails=r.desk?sections(r.desk).map(s=>rail(r,s.key)):[r]
 for(const target of rails){
  const choose=()=>{modal.close();if(r.desk)selectZone(target.key)}
  if(r.desk){
   const h=document.createElement('h3')
   h.textContent=target.label+' · '+stats(target).used+' / '+target.units+'U · 깊이 '+target.inner+' mm'
   plan.append(h)
  }
  for(const {low,high,e,i} of segments(target)){
  const row=document.createElement('button'),place=document.createElement('b'),info=document.createElement('span')
  row.type='button'
  place.textContent=span(low,high)
  row.append(place)
  if(e&&!isSpace(e)){
   const model=document.createElement('small'),spec=document.createElement('small')
   info.textContent=e.name
   model.textContent=[e.maker,e.model].filter(Boolean).join(' ')
   spec.textContent=e.u+'U · '+e.w+' × '+e.h+' × '+e.d+' mm'
   if(model.textContent)info.append(model)
   info.append(spec)
   if(e.photo||e.pic||e.type){
    const img=document.createElement('img')
    img.src=e.photo||e.pic||frontPreview(e);img.alt='장비 전면';info.append(img)
   }
   row.append(mark(e),info)
   row.onclick=()=>{choose();edit(i)}
  }else{
   info.textContent=(e?'지정 빈 공간 ':'빈 공간 ')+(high-low+1)+'U'
   row.className=e?'detailGap reservedGap':'detailGap';row.append(info)
   row.onclick=()=>{choose();openSpace(i??-1,low,high)}
  }
  plan.append(row)
  }
 }
 modal.showModal();modal.scrollTop=0
}

export function equipment($,verify,toast,onPreset=()=>{}){
 const palette=$('palette'),buttons=[],categoryButtons=new Map(),previewCache=new Map()
 let color,photo,deviceType='',category='all',excluded=false,pending=false,serial=0
 const presetButtons=[]
 for(const c of categories){
  const button=document.createElement('button')
  button.type='button';button.textContent=c.name
  button.setAttribute('aria-label',c.name)
  button.onclick=()=>{category=c.id;renderPresets()}
  $('presetCategories').append(button);categoryButtons.set(c.id,button)
 }
 function renderPresets(){
  for(const [id,button] of categoryButtons)button.setAttribute('aria-pressed',id===category)
  const options=searchPresets(category,$('presetSearch').value).filter(p=>p.type)
  const grid=$('presetGrid');grid.replaceChildren();presetButtons.length=0;grid.scrollTop=0
  $('presetCount').textContent=options.length+'종'
  if(!options.length){
   const empty=document.createElement('p');empty.className='presetEmpty';empty.textContent='검색 결과가 없습니다.';grid.append(empty);return
  }
  for(const preset of options){
   const button=document.createElement('button'),image=document.createElement('img'),title=document.createElement('span')
   button.type='button';button.className='presetOption';button.setAttribute('aria-label',preset.name)
   button.setAttribute('aria-pressed',!photo&&preset.type===deviceType)
   if(!previewCache.has(preset.type))previewCache.set(preset.type,frontPreview({type:preset.type,w:preset.w??482.6,h:preset.h,u:preset.u,name:preset.type?'':'DEVICE'},true))
   image.src=previewCache.get(preset.type);image.alt='';image.loading='lazy'
   title.textContent=preset.name;button.append(image,title);grid.append(button);presetButtons.push([preset,button])
   if(preset.category==='optical'){
    const meta=document.createElement('small')
    button.classList.add('opticalOption')
    meta.textContent=preset.u+'U · '+(preset.ears?'랙 날개':'19인치')
    button.append(meta)
   }else{
    const meta=document.createElement('small');meta.textContent=preset.u+'U'+(preset.maker?' · 모델 규격':'');button.append(meta)
   }
   button.onclick=()=>{
    end();deviceType=preset.type;photo=null;excluded=true;$('customImageInput').value=''
    onPreset(preset);show()
   }
  }
 }
 $('customPreset').onclick=()=>{
  end();deviceType='';excluded=true
  onPreset(frontPresets.find(p=>!p.type));show()
 }
 $('presetSearch').oninput=()=>{if(category!=='optical')category='all';renderPresets()}
 $('presetSearch').onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}
 function paint(value){
  color=value;buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===0?!color:shades[i][1]===color))
  custom.value=color||shades[0][1]
  preview(false)
 }
 shades.forEach(([label,hex],i)=>{
  const button=document.createElement('button')
  button.type='button';button.title=label;button.setAttribute('aria-label',label)
  button.style.backgroundColor=hex;button.onclick=()=>paint(i?hex:null)
  palette.append(button);buttons.push(button)
 })
 const custom=document.createElement('input')
 custom.type='color';custom.title='직접 색상 선택';custom.setAttribute('aria-label',custom.title)
 custom.oninput=()=>paint(custom.value);palette.append(custom)
 function end(){serial++;pending=false}
 function show(){
  for(const [preset,button] of presetButtons)button.setAttribute('aria-pressed',!photo&&preset.type===deviceType)
  const customMode=!deviceType
  $('customPreset').setAttribute('aria-pressed',customMode)
  $('customImagePanel').hidden=!customMode
  const selected=frontPresets.find(p=>p.type===deviceType)
  $('basicImageHint').textContent=customMode?'직접 입력 · 사용 U를 자유롭게 설정하세요.':'선택: '+(selected?.name||deviceType)+' · 사용 U 고정'+(selected?.maker?(selected.d==null?' · 실제 깊이 입력 필요':' · 깊이 '+selected.d+' mm 자동 입력'):'')
  $('legacyPhoto').hidden=!customMode||!photo
  if(photo)$('legacyFront').src=photo
  else $('legacyFront').removeAttribute('src')
  $('customImageStatus').textContent=pending?'이미지 처리 중…':photo?'사용자 전면 이미지 적용 중':'이미지 없이도 배치할 수 있습니다.'
  verify()
 }
 function begin(e,all){
  end();deviceType=e?.photo?'':e?.type||'';photo=e?.photo;excluded=!!e?.noPhoto;paint(e?.color)
  category=frontPresets.find(p=>p.type===deviceType&&deviceType)?.category||'all'
  $('customImageInput').value=''
  $('presetSearch').value='';renderPresets();show()
  const models=new Set(all.map(item=>item.model).filter(Boolean))
  $('knownModels').replaceChildren(...Array.from(models).map(s=>new Option(s,s)))
 }
 $('removeCustomImage').onclick=()=>{end();photo=null;excluded=true;$('customImageInput').value='';show()}
 $('customImageInput').onchange=async event=>{
  const file=event.target.files?.[0];if(!file||deviceType)return
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>15*1024*1024){
   event.target.value='';toast('15MB 이하 JPG, PNG 또는 WebP를 선택하세요.');return
  }
  const token=++serial;pending=true;show()
  let url
  try{
   url=URL.createObjectURL(file)
   const image=new Image()
   await new Promise((ok,fail)=>{image.onload=ok;image.onerror=fail;image.src=url})
   if(token!==serial||deviceType)return
   const w=image.naturalWidth,h=image.naturalHeight
   if(!w||!h)throw Error('invalid size')
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
   let data
   for(const limit of [1200,800,480,240]){
    const scale=Math.min(1,limit/Math.max(w,h))
    canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale))
    ctx.fillStyle='#1c2635';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height)
    data=canvas.toDataURL('image/jpeg',.85)
    if(data.length<=250000&&data.startsWith('data:image/jpeg;base64,'))break
    data=null
   }
   if(!data)throw Error('size')
   photo=data;excluded=false
  }catch{if(token===serial){event.target.value='';toast('이미지를 처리할 수 없습니다. 다른 파일을 선택하세요.')}}
  finally{if(url)URL.revokeObjectURL(url);if(token===serial){pending=false;show()}}
 }
 function values(cad){
  const data=color?{color,type:deviceType}:{type:deviceType}
  if(!cad&&photo)data.photo=photo
  if(!cad&&excluded)data.noPhoto=true
  return data
 }
 let lastPreview=''
 function preview(cad){
  const w=Number($('ew').value),h=Number($('eh').value),u=Number($('eu').value)
  const e={type:deviceType,w,h,u,color,photo}
  const visible=!cad&&opticalFor(e)&&w>=1&&w<=483&&h>0&&Number.isInteger(u)&&u>=1&&u<=60&&h<=u*44.45+.001
  $('opticalMount').hidden=!visible
  if(!visible)return
  const key=[deviceType,w,h,u,color].join('/')
  if(lastPreview===key)return
  lastPreview=key
  $('mountTitle').textContent=u+'U · '+(w<465.1?'랙 날개 장착 예시':'19인치 실장 예시')
  $('mountImage').src=frontPreview(e)
  $('mountInfo').textContent=(w<465.1?'본체 폭 '+w+' mm · 장착 폭 482.6 mm. 전용 키트나 선반의 규격을 확인하세요.':'제품에 맞게 치수를 수정할 수 있습니다.')+(deviceType.startsWith('opt-cvbs')?' 4채널 CVBS 예시이며 KTX-4 실측 규격은 미확인입니다.':'')
 }
 return {values,begin,preview,end,remember:()=>{},loading:()=>pending}
}
