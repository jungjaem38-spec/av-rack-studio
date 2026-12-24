import {stats,segments,isSpace,deviceCount} from './model.js'
export {segments} from './model.js'
import {frontPresets,frontPreview} from './view.js'

const shades=[['기본','#354355'],['파랑','#2865cf'],['청록','#008477'],['초록','#3f883f'],['주황','#df7827'],['빨강','#ca4053'],['보라','#8654cd']]
export function mark(e){
 const el=document.createElement('i')
 el.className='deviceMark'
 el.style.backgroundColor=e.color||shades[0][1]
 return el
}
const span=(a,b)=>a===b?a+'U':a+'–'+b+'U'
export function details($,r,edit,openSpace){
 const {used,max,reserved,available}=stats(r)
 const modal=$('layout'),plan=$('rackPlan')
 $('layoutTitle').textContent=r.units+'U RACK 구성'
 $('rackInfo').textContent='폭 '+r.width+' × 깊이 '+r.depth+' × 높이 '+r.height+' mm\n장비 '+deviceCount(r)+'대 · 사용 '+used+'U · 여유 '+(r.units-used)+'U'+(reserved?' (지정 '+reserved+'U · 배치 가능 '+available+'U)':'')+'\n최대 연속 배치 가능 '+max+'U · 실장 깊이 '+r.inner+' mm'
 plan.replaceChildren()
 for(const {low,high,e,i} of segments(r)){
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
   row.onclick=()=>{modal.close();edit(i)}
  }else{
   info.textContent=(e?'지정 빈 공간 ':'빈 공간 ')+(high-low+1)+'U'
   row.className=e?'detailGap reservedGap':'detailGap';row.append(info)
   row.onclick=()=>{modal.close();openSpace(i??-1,low,high)}
  }
  plan.append(row)
 }
 modal.showModal();modal.scrollTop=0
}

const clean=s=>s.trim().normalize('NFKC').toLowerCase().replace(/\s+/g,' ')
export const modelKey=(maker,model)=>clean(model)?JSON.stringify([clean(maker),clean(model)]):''
let dbPromise
function archive(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('rack-fronts:'+new URL('./',import.meta.url).pathname,1)
  req.onupgradeneeded=()=>req.result.createObjectStore('photos')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 return dbPromise
}
async function library(action,key,value){
 const db=await archive()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('photos',action==='put'?'readwrite':'readonly'),store=tx.objectStore('photos')
  const req=action==='put'?store.put(value,key):action==='keys'?store.getAllKeys():store.get(key)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(tx.error)
 })
}
// Trim only when all four corners agree. Preserve complex backgrounds intact.
export function crop({width:w,height:h,data}){
 const all=[0,0,w,h],bg=data.slice(0,4)
 const different=i=>Math.abs(data[i+3]-bg[3])>28||
  (data[i+3]>32&&Math.max(Math.abs(data[i]-bg[0]),Math.abs(data[i+1]-bg[1]),Math.abs(data[i+2]-bg[2]))>36)
 if([w-1,w*(h-1),w*h-1].some(i=>different(i*4)))return all
 let x0=w,y0=h,x1=0,y1=0
 const cols=new Uint16Array(w),rows=new Uint16Array(h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(different((y*w+x)*4)){cols[x]++;rows[y]++}
 for(let x=0;x<w;x++)if(cols[x]>h*.012){x0=Math.min(x,x0);x1=x}
 for(let y=0;y<h;y++)if(rows[y]>w*.012){y0=Math.min(y,y0);y1=y}
 if(x1-x0<w*.28||y1-y0<h*.025)return all
 return [x0,y0,x1-x0+1,y1-y0+1]
}
async function panelPhoto(file){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>15728640)throw Error()
 const image=await createImageBitmap(file)
 const scale=Math.min(1,1400/Math.max(image.width,image.height)),src=document.createElement('canvas')
 src.width=Math.max(1,Math.round(image.width*scale));src.height=Math.max(1,Math.round(image.height*scale))
 const ctx=src.getContext('2d')
 ctx.drawImage(image,0,0,src.width,src.height);image.close()
 const [x,y,w,h]=crop(ctx.getImageData(0,0,src.width,src.height))
 const out=document.createElement('canvas'),dest=out.getContext('2d')
 for(const limit of [1200,800,480]){
  const ratio=Math.min(1,limit/Math.max(w,h))
  out.width=Math.max(1,Math.round(w*ratio));out.height=Math.max(1,Math.round(h*ratio))
  dest.fillStyle='#1c2635';dest.fillRect(0,0,out.width,out.height)
  dest.drawImage(src,x,y,w,h,0,0,out.width,out.height)
  const photo=out.toDataURL('image/jpeg',.86)
  if(photo.length<=250000)return photo
 }
 throw Error()
}

export function equipment($,verify,toast,onPreset=()=>{}){
 const palette=$('palette'),buttons=[]
 let color,photo,items=[],pending=false,serial=0,chosen=false,excluded=false,deviceType=''
 const presetButtons=[]
 function faceTab(actual){
  $('basicImageTab').classList.toggle('on',!actual);$('actualImageTab').classList.toggle('on',actual)
  $('basicImageTab').setAttribute('aria-pressed',!actual);$('actualImageTab').setAttribute('aria-pressed',actual)
  $('basicImagePanel').hidden=actual;$('actualImagePanel').hidden=!actual
 }
 $('basicImageTab').onclick=()=>faceTab(false)
 $('actualImageTab').onclick=()=>faceTab(true)
 let blankHeading=false
 for(const preset of frontPresets){
  if(preset.blank&&!blankHeading){
   const heading=document.createElement('p');heading.textContent='공판넬';heading.className='presetHeading';$('presetGrid').append(heading);blankHeading=true
  }
  const button=document.createElement('button'),image=document.createElement('img'),title=document.createElement('span')
  button.type='button';button.className='presetOption';button.setAttribute('aria-label',preset.name)
  image.src=frontPreview({type:preset.type,w:482.6,u:preset.u,name:preset.type?'':'DEVICE'})
  image.alt='';title.textContent=preset.name
  button.append(image,title);$('presetGrid').append(button);presetButtons.push([preset,button])
  button.onclick=()=>{
   end();deviceType=preset.type;photo=null;chosen=true;excluded=true;$('photoFile').value=''
   onPreset(preset)
   show('기본 이미지가 선택되었습니다. 실제 사진을 올리면 교체됩니다.')
  }
 }
 function paint(value){
  color=value
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===0?!color:shades[i][1]===color))
  custom.value=color||shades[0][1]
 }
 shades.forEach(([label,hex],i)=>{
  const button=document.createElement('button')
  button.type='button';button.title=label;button.setAttribute('aria-label',label)
  button.style.backgroundColor=hex;button.onclick=()=>paint(i?hex:null)
  palette.append(button);buttons.push(button)
 })
 const custom=document.createElement('input')
 custom.type='color';custom.title='직접 색상 선택';custom.setAttribute('aria-label',custom.title)
 custom.oninput=()=>paint(custom.value)
 palette.append(custom)
 const key=()=>modelKey($('maker').value,$('model').value)
 function show(msg){
  for(const [preset,button] of presetButtons)button.setAttribute('aria-pressed',!photo&&preset.type===deviceType)
  const selected=frontPresets.find(p=>p.type===deviceType)?.name||'기본 패널'
  $('basicImageHint').textContent=photo?'실제 사진 사용 중 · 아래 기본 이미지를 선택하면 교체됩니다.':'선택: '+selected+' · 장비명 및 규격은 별도로 입력하세요.'
  $('photoPreview').hidden=!photo
  if(photo)$('frontal').src=photo
  else $('frontal').removeAttribute('src')
  $('photoHint').textContent=msg||(photo?'저장하면 같은 제조사와 모델에 자동 적용됩니다.':'전면 사진을 한 번 등록하면 이 브라우저에서 같은 제조사와 모델명에 다시 적용합니다.')
  verify()
 }
 function end(){serial++;pending=false}
 async function lookup(){
  if(chosen||excluded)return
  const current=key(),id=++serial
  photo=null;pending=false
  if(!current){show();return}
  pending=true;show('등록한 모델을 확인하고 있습니다.')
  let saved
  try{saved=await library('get',current)}catch{}
  if(id!==serial)return
  pending=false
  photo=saved?.photo||items.find(e=>e.photo&&modelKey(e.maker,e.model)===current)?.photo
  if(photo)faceTab(true)
  show(photo?'이 모델의 전면 사진을 자동으로 불러왔습니다.':'')
 }
 function begin(e,all){
  end();items=all;paint(e?.color)
  deviceType=e?.type||'';photo=e?.photo;excluded=!!e?.noPhoto
  chosen=!!photo||excluded||!!deviceType
  $('photoFile').value='';faceTab(!!photo);show()
  library('keys').then(keys=>{
   const models=new Set(items.filter(item=>item.photo).map(item=>item.model))
   for(const k of keys)models.add(JSON.parse(k)[1])
   $('knownModels').replaceChildren(...Array.from(models).filter(Boolean).map(s=>new Option(s,s)))
  }).catch(()=>{})
  if(!photo&&!excluded&&!e?.pic)lookup()
 }
 for(const id of ['maker','model'])$(id).oninput=()=>{if(!chosen&&!excluded)lookup()}
 $('removePhoto').onclick=()=>{end();photo=null;chosen=true;excluded=true;$('photoFile').value='';faceTab(false);show('이 장비에서만 사진을 제외합니다.')}
 $('photoFile').onchange=async event=>{
  const file=event.target.files[0]
  if(!file)return
  const id=++serial
  chosen=true;pending=true;show('여백을 정리하고 있습니다.')
  try{
   const data=await panelPhoto(file)
   if(id!==serial)return
   photo=data;pending=false;excluded=false
   show('전면을 자동으로 맞췄습니다. 모델명을 입력하면 다음에도 자동 적용됩니다.')
  }catch{
   if(id!==serial)return
   chosen=false;pending=false;event.target.value=''
   show('15MB 이하의 JPG, PNG, WebP 사진을 선택하세요.')
  }
 }
 function remember(cad){
  if(!cad&&photo&&key())library('put',key(),{photo}).catch(()=>toast('사진은 현재 구성에만 저장됐습니다.'))
 }
 function values(cad){
  const data=color?{color,type:deviceType}:{type:deviceType}
  if(!cad&&photo)data.photo=photo
  if(!cad&&excluded)data.noPhoto=true
  return data
 }
 return {values,remember,begin,end,loading:()=>pending}
}