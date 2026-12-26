import {sections,rail} from './desk.js'
import {casterLift,wheelDiameter,overallHeight} from './model.js'
import {frontPresets,catalogArt} from './catalog.js?v=29'
import {opticalFor,opticalArt,opticalThumbnail} from './optical.js'
export {frontPresets} from './catalog.js?v=29'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
// EIA-310 universal spacing: 1U = 44.45 mm, 3 holes on each post.
// Center offsets from the top of each U: 6.35, 22.225, 38.10 mm.
export const RACK_U=44.45
export const RAIL_PITCH=465.1
export const RAIL_HOLES=Object.freeze([6.35,22.225,38.1])
const HOLE_SIZE=8 // illustrative square rail opening, not a cage-nut specification
export function railHoleCenters(units){
 return Array.from({length:units},(_,i)=>RAIL_HOLES.map(y=>i*RACK_U+y)).flat()
}
// Typical ears use upper and lower rail holes at the outer ends of the panel.
// Actual photos and DWG retain the manufacturer's own fastener geometry.
export function fastenerCenters(w,h,u){
 const halfSpan=((u-1)*RACK_U+RAIL_HOLES[2]-RAIL_HOLES[0])/2
 if(w<RAIL_PITCH+8||h/2-halfSpan<4)return []
 return [-1,1].flatMap(side=>[-1,1].map(end=>[w/2+side*RAIL_PITCH/2,h/2+end*halfSpan]))
}
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,X,Y,c='#8094ae',w=1)=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}"/>`
const label=(x,y,t,size=13,c='#405574')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-family="Arial,sans-serif" font-weight="600">${t}</text>`
const grad=(name,colors,h=false)=>`<linearGradient id="${name}" x2="${h?1:0}" y2="${h?0:1}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const defs='<defs>'+grad('metal',['#5b6979','#2b3542','#1e2834','#394657','#141e2b'],true)+grad('silver',['#9eaec0','#e6ebf1','#8495ac'],true)+grad('rim',['#5d6c80','#354151','#232e3b'])+grad('face',['#485564','#283340','#232d3a'])+grad('shell',['#384656','#202938'],true)+'<pattern id="mesh" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.6" fill="#020811"/></pattern><radialGradient id="shade"><stop stop-color="#334968" stop-opacity=".29"/><stop offset="1" stop-color="#627894" stop-opacity="0"/></radialGradient></defs>'
// An architectural scale figure, 576 units from crown to sole.
const person=`<g opacity=".78" fill="#5c626c">
<path fill="#4c515b" d="M-37 547l-4 12-20 10q-5 7 3 7h39l5-5 1-23zM19 547l-1 23 4 6h44q3-6-5-9l-17-9-3-12z"/>
<path d="M-46 232C-51 282-46 338-42 380l-4 37 5 94-3 41q16 7 32 1l1-39 5-98 7-106 14 95 4 57-4 81 3 11q13 5 30-1l-1-40 1-93-3-40 5-85-4-65z"/>
<path fill="#4f5560" d="M-1 293l-9 51-10 159 7 43 3-33 4-97 7-106 14 95 4 57-3 72 12-104-3-36z"/>
<path fill="#858890" d="M-18 54v24l-14 13 30 65 32-67-11-14-1-21z"/>
<path fill="#737781" d="M-22 24q-7-2-3 12l4 8 3 11 8 10q11 9 22 0l9-11 3-10q5-2 5-15l-3-1Q27 4 4 3-25 2-22 24z"/>
<path fill="#444954" d="M-22 34l-4-15 5-12 8-2 3-4 11 1 5-2 12 4 9 10-1 14-4 8-3-13-4-5-13 3-10-2-9 6-2 11z"/>
<path fill="#494e58" d="M-30 88l11-11L0 87l18-10 16 20-11 137h-50z"/>
<path fill="#696e78" d="M-19 76l-12 9-31 10q-10 5-11 24l-6 76 9 43 12 17 12-11-8-48 4-48 5 55-8 61q25 8 46-1l9-15 9 15q19 8 43 0l-7-62 6-56 4 49-8 38 8 18 13-16 10-40-7-77q-2-19-13-22L31 84 19 75 2 178z"/>
<path fill="#575c67" d="M-61 253l-9-20 15-34 4 27 13-3-10 15-1 16zM59 248l-8 2-9-29 11 6 3-29 12 32zM3 174l2 63-8 16 3-79z"/>
<path fill="#7c818a" d="M-19 77l-12 13-5 16 10 3-5 8L2 182zM19 76l13 15 4 15-10 3 5 8-29 65z"/>
</g>`
const roomDefs=grad('back',['#f4f7fc','#e5eaf2','#dce3ec'])+grad('floor',['#cdd6e2','#edf1f6'])
function room(W,H,base){
 const y=base-8, inset=W*.068
 let art=box(0,0,W,H,'url(#back)')
 art+=`<path fill="#d7dfea" opacity=".68" d="M0 0L${inset} 36V${y}L0 ${y+24}Z M${W} 0L${W-inset} 36V${y}L${W} ${y+24}Z"/>`
 art+=box(0,y,W,H-y,'url(#floor)')+line(0,y,W,y,'#bbc7d5',.9)
 art+=repeat(11,i=>line(W/2+(i-5)*W/9,y,W/2+(i-5)*W/6,H,'#c1ccda',.8))
 art+=line(0,y+14,W,y+14,'#c1ccda',.8)+line(0,y+34,W,y+34,'#ccd5e1',.8)
 return art
}
function pill(x,y,text,dark=false){
 const width=text.length*7.1+16
 return box(x-width/2,y-10,width,20,dark?'#243143':'#ffffff',6)+label(x,y,text,12.5,dark?'#ffffff':'#435064')
}
// Generic, unbranded AV panels. Dimensions of these illustrations are independent of the device's entered dimensions.
const presetMap=new Map(frontPresets.map(p=>[p.type,p]))
const safeText=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))
function presetArt(type){
 const w=482.6,h=(presetMap.get(type)?.u||1)*44.45-2,mid=h/2
 const knob=(x,y=mid,r=9)=>dot(x,y,r+3,'#111a27')+dot(x,y,r,'url(#metal)')+line(x,y-r,x,y-r/3,'#cfdae8',2)
 const screen=(x,y,w,h)=>box(x-2,y-2,w+4,h+4,'#0c121b',2)+box(x,y,w,h,'#153649',1)
 const button=(x,y,w=10,h=9,c='#a7b6c4')=>box(x-1,y-1,w+2,h+2,'#0b1320',2)+box(x,y,w,h,c,1)
 const led=(x,y,c='#70e4a8')=>dot(x,y,1.9,c)
 let s=''
 if(type==='amp') s=box(23,7,139,h-14,'url(#mesh)')+box(320,7,139,h-14,'url(#mesh)')+label(241,17,'POWER AMPLIFIER',11,'#eaeff9')+knob(195)+knob(286)+box(218,mid-10,46,20,'#0e1e31')+repeat(6,j=>box(222+j*6,mid-4,4,9,j<4?'#49dad3':'#275568'))
 else if(type==='switch') s=repeat(24,j=>box(82+j*15,mid-6,13,12,'#0b121a')+box(84+j*15,mid-5,8,2,j%4?'#87edac':'#a9af76'))+label(48,mid,'NET',11,'white')
 else if(type==='rx') s=repeat(2,j=>`<g transform="translate(${j*218+25} 0)">`+knob(27)+box(55,7,113,h-14,'#091b2a',2)+box(60,10,101,h-20,'#2877a1')+label(106,mid,j?'624.500':'615.200',14,'#bcfaff')+dot(188,mid,4,'#5ef8b9')+'</g>')
 else if(type==='video') s=box(21,8,440,h-16,'#202732',5)+screen(53,33,105,59)+repeat(3,j=>button(31,34+j*22,10,10,j===0?'#9bd5b8':'#afb9c4'))+knob(189,53,19)+button(172,82,14,12)+button(191,82,14,12)+repeat(9,j=>repeat(5,i=>box(221+i*44+(j%2)*5,15+j*11,35,5,'#0b1119',2)))+label(105,18,'VIDEO PROCESSOR',10,'#afbac7')
 else if(type==='dsp') s=label(43,mid,'DSP',13,'#dce6ef')+repeat(5,j=>{const x=77+j*66;return box(x,6,59,h-12,'#323d4f',3)+label(x+29,10,j<3?'IN':'OUT',6,'#c0cada')+repeat(3,k=>repeat(4,i=>led(x+10+i*13,17+k*8,k===0?'#e36d70':k===1?'#72cfa2':'#d6b05d')))})+repeat(4,j=>led(421+j*9,mid,j<2?'#80d2a3':'#83b8e9'))+label(441,mid+10,'STATUS',6,'#c0cada')
 else if(type==='audio-io'){
  // Generic 3U stagebox: 24 XLR inputs, 12 XLR outputs and digital link section.
  const xlr=(x,y,input)=>dot(x,y,12.5,'#10151d')+dot(x,y,11,'#68737f')+dot(x,y,9.6,'#171e27')+
   repeat(3,i=>{const a=(i*120-90)*Math.PI/180;return dot(x+4.5*Math.cos(a),y+4.5*Math.sin(a),input?1.9:1.65,input?'#05080d':'#a0aab5')})+
   (input?box(x-3,y-12,6,3,'#87919d',1):dot(x,y+7,1.2,'#67717e'))
  const bank=(x,y,w,h)=>box(x,y,w,h,'#7d8793',3)+box(x+1,y+1,w-2,h-2,'#262e38',2)
  s=box(20,5,442,h-10,'#171e27',3)+box(24,7,434,2,'#4c5764')
  s+=label(75,14,'AUDIO I/O',10,'#d0d9e2')+label(200,14,'MIC / LINE IN',8,'#aebbc8')+label(351,14,'LINE OUT',8,'#aebbc8')
  s+=bank(26,21,255,104)+bank(285,21,132,104)+bank(421,21,35,104)
  s+=repeat(24,i=>{const x=42+(i%8)*32,y=45+Math.floor(i/8)*33;return xlr(x,y,true)+label(x,y-15,i+1,6,'#d4dde7')})
  s+=repeat(12,i=>{const x=302+(i%4)*32,y=45+Math.floor(i/4)*33;return xlr(x,y,false)+label(x,y-15,i+1,6,'#d4dde7')})
  s+=repeat(3,i=>{const y=32+i*30;return label(438.5,y-4,['LINK','EXP','CTRL'][i],5.5,'#c5cdd8')+box(427,y,23,22,'#8793a1',2)+box(429,y+2,19,18,'#101720',2)+box(433,y+5,11,9,'#343f4e',1)+repeat(4,j=>box(434+j*2.5,y+6,1,4,'#bdad73'))+led(447,y+3,i===0?'#81e1a6':'#647984')})
  s+=label(438.5,122,'PWR',5,'#aab7c5')+led(451,122,'#75df9e')
 }
 else if(/^audio-io-(1|2|4|8)u$/.test(type)){
  // Distinct native-height illustrative stageboxes; eight mic inputs and four line outputs per row.
  const rows=presetMap.get(type).u,compact=rows===1,rad=compact?10.5:12
  const xlr=(x,y,input)=>'<g class="io-xlr" data-direction="'+(input?'in':'out')+'">'+dot(x,y,rad+1,'#0c1118')+dot(x,y,rad,'#687783')+dot(x,y,rad-1.7,'#171e27')+
   repeat(3,i=>{const a=(i*120-90)*Math.PI/180;return dot(x+rad*.37*Math.cos(a),y+rad*.37*Math.sin(a),input?1.8:1.55,input?'#05080d':'#a0aab5')})+
   (input?box(x-3,y-rad,6,2.5,'#87919d',1):dot(x,y+rad*.61,1.1,'#697682'))+'</g>'
  const top=compact?5:22,bottom=h-5,step=(bottom-top)/rows
  const bank=(x,y,w,hh)=>box(x,y,w,hh,'#778594',2)+box(x+1,y+1,w-2,hh-2,'#252f3a',1)
  s=box(20,3,442,h-6,'#171e27',3)+line(24,4,458,4,'#465566',1)
  s+=bank(26,top,255,bottom-top)+bank(285,top,132,bottom-top)+bank(421,top,35,bottom-top)
  if(!compact)s+=label(69,12,'AUDIO I/O',9,'#d0dae5')+label(205,12,'MIC / LINE IN',8,'#aebbc8')+label(351,12,'LINE OUT',8,'#aebbc8')+label(438,12,'LINK',7,'#aebbc8')
  s+=repeat(rows,j=>{
   const y=top+step*(j+.5)+(compact?2:3)
   let out=''
   if(j>0&&rows===8&&j===4)out+=line(28,top+step*j,415,top+step*j,'#8593a3',1.5)
   out+=repeat(8,i=>{const x=42+i*32;return xlr(x,y,true)+label(x,y-rad-3,j*8+i+1,compact?5.5:6,'#c9d5de')})
   out+=repeat(4,i=>{const x=302+i*32;return xlr(x,y,false)+label(x,y-rad-3,j*4+i+1,compact?5.5:6,'#c9d5de')})
   return out
  })
  const link=(x,y,t)=>label(x+11,y-4,t,5.5,'#bfccd7')+box(x,y,22,19,'#8c99a5',2)+box(x+2,y+2,18,15,'#101820',1)+box(x+5,y+5,12,9,'#364656')+repeat(4,j=>box(x+6+j*2.5,y+5,1,4,'#bdad73'))+led(x+17,y+3)
  s+=link(427,compact?12:34,'NET')
  if(!compact)s+=link(427,64,'EXP')
  if(rows>=4)s+=link(427,96,'CTRL')+label(438,h-19,'PWR',6,'#aab7c5')+led(438,h-10)
  if(rows===8)s+=link(427,200,'NET B')+link(427,230,'EXP B')+box(426,266,25,29,'#111c29',2)+repeat(4,i=>led(438,271+i*7,i===3?'#f3be67':'#73d8a5'))
 }
 else if(type==='sequencer') s=box(22,9,438,h-18,'#63717c',3)+repeat(2,j=>button(36+j*26,mid-8,17,20,'#283541')+led(44+j*26,mid+2,'#e98b77'))+screen(92,mid-19,81,38)+label(132,mid-7,'221 V',14,'#f27766')+label(132,mid+10,'2.4 A',10,'#f27766')+repeat(8,j=>{const x=183+j*26;return box(x,20,22,h-40,'#76838c',2)+label(x+11,32,j+1,8,'#dfe7eb')+button(x+5,mid+2,12,16,'#283541')+led(x+11,mid+7,'#e48072')})+button(401,mid+7,14,14,'#31587d')+knob(441,mid,10)
 else if(type==='distributor') s=box(20,10,442,h-20,'#18222f',4)+led(40,mid-6,'#8ed9ff')+label(40,mid+10,'PWR',7,'#aeb7c4')+repeat(7,j=>{const x=80+j*53;return knob(x,mid+4,12)+label(x,mid-16,j+1,8,'#aeb7c4')})
 else if(type==='matrix') s=box(20,8,442,h-16,'#1a2532',4)+screen(168,13,146,h-26)+box(175,19,132,7,'#296a86')+repeat(5,j=>box(175,30+j*7,34,4,'#285266'))+repeat(5,j=>repeat(11,i=>box(216+i*8,31+j*7,5,4,(i+j)%3?'#244452':'#46c3aa')))+label(241,h-7,'MATRIX',8,'#a8b7c6')+repeat(3,j=>led(425+j*10,mid,'#7ddbaf'))
 else if(type==='controller') s=box(21,6,440,h-12,'#1a2430',3)+box(36,mid-8,15,16,'#090f19',1)+box(39,mid-5,9,8,'#9caaba')+box(58,mid-6,15,8,'#080d15',2)+repeat(4,j=>led(108,10+j*8,j===2?'#e7b766':'#68ce9f'))+repeat(4,j=>{const x=145+j*78;return label(x+14,9,['SERIAL','RELAY','IR','I/O'][j],7,'#aeb9c6')+repeat(4,i=>led(x+i*10,mid+1,(i+j)%3?'#8496a9':'#e9b66d'))+repeat(4,i=>box(x-2+i*10,mid+8,5,3,'#596778',1))})
 else if(type==='sequencer-blue'){
  // Digital 8-channel power sequencer: blue interface, red readout and front AC outlet.
  s=box(20,7,442,h-14,'#151c26',4)+box(26,9,430,3,'#414e60',1)
  s+=label(131,19,'POWER SEQUENCER',10,'#d1d9e4')
  s+=box(60,29,310,40,'#225fae',2)+box(64,32,302,2,'#498cdb')
  s+=repeat(2,i=>box(73,37+i*13,16,9,'#0d1724',1)+box(75,39+i*13,12,3,'#b9cfe2',1))
  s+=box(102,35,45,28,'#080c13',2)+label(124.5,49,'214',15,'#ec6258')+label(124,65,'V',7,'#dceaff')
  s+=button(156,40,13,10,'#172a47')+button(156,54,13,8,'#172a47')
  s+=repeat(8,i=>{const x=183+i*20;return label(x,36,i+1,7,'#c9ddf4')+led(x,43,i<6?'#9ce0ba':'#647b97')+dot(x,56,6.2,'#172a43')+dot(x,56,4.3,'#a8c2e1')})
  s+=box(348,37,12,24,'#16263d',1)+dot(354,43,3,'#76d1a6')
  s+=dot(415,mid+2,23,'#0a1017')+dot(415,mid+2,19,'#17202a')+dot(409,mid-1,3.4,'#070b11')+dot(422,mid-1,3.4,'#070b11')+box(411,mid+10,8,3,'#66707b',1)+label(415,12,'AC OUT',8,'#b9c1cb')
 }
 else if(type==='surge'){
  // Low-profile black surge protection panel with outlet, status lamps and rocker.
  s=box(20,5,442,h-10,'#171d24',2)+box(24,6,434,2,'#3d4650')
  s+=box(43,9,26,24,'#0b1118',2)+box(47,11,18,20,'#242b35',1)+box(49,14,3,7,'#070b12')+box(60,14,3,7,'#070b12')+dot(55.5,25,2,'#080d13')
  s+=label(224,mid-3,'SURGE',17,'#e0e4e9')+label(224,mid+11,'POWER PROTECTION',6,'#9da9b6')
  s+=repeat(2,j=>label(329,15+j*13,j?'FAULT':'PROTECT',6,'#abb5c0')+led(354,15+j*13,j?'#bda16a':'#7be2a6')+led(370,15+j*13,j?'#8c9da3':'#c16e6e'))
  s+=box(399,8,27,h-16,'#0a1017',3)+box(404,11,17,h-22,'#202832',2)+label(412.5,16,'I',8,'#b4bec8')+label(412.5,27,'O',8,'#b4bec8')+led(438,mid,'#67c99d')
 }
 else if(type==='switch8-rack'){
  // Compact 8-port switch mounted in a full-width rack shelf with extended ears.
  s=box(20,4,442,h-8,'#171e28',2)
  s+=box(22,6,91,h-12,'#242c36',1)+box(369,6,91,h-12,'#242c36',1)+line(112,7,112,h-7,'#111820',2)+line(370,7,370,h-7,'#111820',2)
  s+=box(116,5,250,h-10,'#5d6470',2)+box(118,9,246,h-18,'#232a31',1)+box(120,10,242,2,'#727c86')+led(130,mid,'#83dca2')
  s+=repeat(8,i=>{const x=140+i*26;return box(x,14,22,18,'#a1a7a8',1)+box(x+2,16,18,14,'#101619',1)+box(x+7,26,8,4,'#a1a7a8')+repeat(4,j=>box(x+4+j*4,16,1,4,'#aa955d'))+led(x+7,10,i%3?'#80d39c':'#c3c96a')+label(x+11,36,i+1,6,'#b9c5cb')})
  s+=label(357,mid,'LINK',5,'#abb7c3')+led(357,mid+8,'#71dba0')
 }
 else s=catalogArt(type,h)
 return {s,w,h}
}
const panelWidth=e=>opticalFor(e)?482.6:Math.min(482.6,e.w)
export function frontFace(e,w=panelWidth(e),h=e.u*44.45-2){
 const mid=h/2,blank=!!presetMap.get(e.type)?.blank&&!e.photo&&!e.pic
 let s=box(0,0,w,h,'url(#face)',2)
 if(e.color)s+=box(0,0,w,h,e.color,2)+`<rect width="${w}" height="${h}" fill="#101a2e" opacity=".23"/>`
 if(e.photo||e.pic)s+=`<image href="${e.photo||e.pic}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`
 else if(opticalFor(e))s=opticalArt(opticalFor(e),e,w,h)
 else if(blank){
  // A single opaque plate, independent of the rack's individual U grid.
  s=box(0,0,w,h,e.color||'#202326',2)+line(2,1,w-2,1,'#697078',.8)+line(2,h-1,w-2,h-1,'#101215',1.4)
 }else if(e.type&&presetMap.has(e.type)){
  const art=presetArt(e.type)
  s+=`<g transform="scale(${w/art.w} ${h/art.h})">${art.s}</g>`
 }else{
  const name=String(e.name||'').slice(0,25)
  s+=label(w/2,mid,safeText(name),Math.min(25,h*.46,w/(name.length+3)),'#eaf3ff')+dot(w*.91,mid,Math.min(3,w*.03),'#2be0c0')
 }
 if(e.color&&!blank)s+=box(0,0,Math.min(14,w),h,e.color)+box(0,h-4,w,4,e.color)
 if(e.photo||e.pic)return s
 const outer=fastenerCenters(w,h,e.u)
 // The 1U example has a single center fastener on either ear; taller plates use four.
 const fasteners=blank&&e.u===1&&outer.length?[ [w/2-RAIL_PITCH/2,mid],[w/2+RAIL_PITCH/2,mid] ]:outer
 return s+fasteners.map(([x,y])=>`<g class="rack-fastener">${dot(x,y,4,'#0d1722')}${dot(x,y,2.7,'#8390a0')}${line(x-1.4,y,x+1.4,y,'#344151',.8)}${line(x,y-1.4,x,y+1.4,'#344151',.8)}</g>`).join('')
}
export function frontPreview(e,thumbnail=false){
 const p=thumbnail&&opticalFor(e)
 const w=p?p.w:panelWidth(e),h=p?p.h:e.u*44.45-2
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${defs}${p?opticalThumbnail(p):frontFace(e,w,h)}</svg>`
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}
function panel(e,i){
 const w=panelWidth(e)
 return `<g data-index="${i}" transform="translate(${-w/2} ${-e.start*44.45-(e.u-1)*44.45+1})">${frontFace(e)}</g>`
}
function facade(r,scale){
 const w=r.width,h=r.height,rail=r.units*44.45,t=(h-rail)*.41,b=h-t-rail,edge=(w-482.6)/2,mat=r.finish==='silver'?'url(#silver)':'url(#metal)'
 const feet=!r.tier&&!casterLift(r)
 return box(-w/2,-h,w,h-(feet?15:0),'#111c2b',6)+box(-w/2,-h,w,t,'url(#rim)',4)+box(-w/2,-b,w,b-(feet?15:0),'url(#rim)',3)
 +repeat(2,j=>box(j?w/2-edge:-w/2,-h+t,edge,rail,mat)+box(j?241:-251,-h+t,10,rail,'#657484')+(feet?box((j?1:-1)*(w/2-45)-26,-21,52,21,'#151e2b',6):''))
 +box(-w/2+12,-h+4,w-24,3,'#909fb0')+box(-32,-h+t*.45,64,6,'#97b0ce',3)
 +`<g transform="translate(0 ${-b})">`+repeat(r.units,i=>{
 const y=-44.45*(i+1)
 return box(-241,y,482,43.2,i%2?'#202c3d':'#243246')+line(-221,y,221,y,'#465366',1.4)+repeat(2,j=>RAIL_HOLES.map(offset=>`<g class="rail-hole">${box((j?1:-1)*RAIL_PITCH/2-HOLE_SIZE/2,y+offset-HOLE_SIZE/2,HOLE_SIZE,HOLE_SIZE,'#090f18')}</g>`).join(''))+((scale*44>8||i%2===1||i===0)&&edge>=26?label(-241-edge/2,y+22,i+1,Math.min(33,edge*.7),r.finish==='silver'?'#253b52':'#d0dbeb'):'')
 })+r.items.map((e,i)=>e.kind==='space'?'':panel(e,i)).join('')+'</g>'
}
// Common scene scale: all cabinets use the same pixels/mm and share the floor.
export function sceneLayout(racks,W,H,angle,dims,pitch,active=0){
 const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),sn=Math.abs(s),cs=Math.abs(c)
 const elevation=pitch*Math.PI/180,tilt=Math.sin(elevation),v=Math.cos(elevation),absTilt=Math.abs(tilt)
 const chosen=racks[active]||racks[0],p=chosen.stature*10,showPerson=chosen.person
 const boxes=racks.map(r=>{
  const rw=r.width*cs+r.depth*sn,rd=r.width*sn+r.depth*cs,rh=overallHeight(r)*v+rd*absTilt
  return {r,rw,rd,rh}
 })
 const maxH=Math.max(...boxes.map(b=>b.rh),showPerson?p:0,1)
 const maxW=Math.max(...boxes.map(b=>b.rw),1)
 const personSpace=showPerson?p*.48:0,margin=dims?42:24,gap=dims?54:26
 const k=Math.max(.001,Math.min(Math.max(40,H-115)/maxH,Math.max(40,W-2*margin)/(maxW+(racks.length===1?personSpace:0))))
 const cellWidth=b=>Math.max(b.rw*k,dims?174:116)
 const span=boxes.reduce((n,b)=>n+cellWidth(b),0)+gap*(boxes.length-1)+personSpace*k
 const width=Math.max(W,span+margin*2),base=H-65
 let x=(width-span)/2+personSpace*k
 const bounds=boxes.map((b,i)=>{
  const cell=cellWidth(b),left=x+(cell-b.rw*k)/2,right=left+b.rw*k,cx=(left+right)/2,top=base-b.rh*k
  x+=cell+gap
  return {...b,i,left,right,cx,top,bottom:base}
 })
 return {width,height:H,k,base,bounds,c,s,sn,tilt,v,absTilt,p,showPerson,personX:bounds[0].left-personSpace*k*.53,active,dims}
}
// Cabinet-local coordinates: y=0 at the mounting plate, y=lift at the floor.
// Project a cylindrical tread, side faces, axle and swivel bracket per corner.
function casterArt(r,scene,plane,project){
 const lift=casterLift(r)
 if(!lift)return ''
 const {s,c,tilt,v}=scene
 const radius=wheelDiameter(r.caster.inches)/2,half=radius*.36
 const bottomDepth=r.desk?(r.desk.lower?r.desk.lowerDepth+80:Math.min(400,r.depth)):r.depth
 const dx=r.width/2-Math.max(45,radius+8),dz=bottomDepth/2-Math.min(bottomDepth*.28,Math.max(34,half+10))
 const plate=Math.min(radius*.8,r.depth*.22),axisY=lift-radius
 const centers=[-dx,dx].flatMap(x=>[-dz,dz].map(offset=>{
  const z=offset+(r.depth-bottomDepth)/2
  return {x,z,depth:x*s-z*c}
 })).sort((a,b)=>a.depth-b.depth)
 const polygon=(points,fill)=>`<polygon points="${points.map(p=>p.join(',')).join(' ')}" fill="${fill}"/>`
 const face=dot(0,0,radius,'#141d2b')+dot(0,0,radius*.87,'#384556')+dot(0,0,radius*.69,'#192332')+dot(0,0,radius*.48,'url(#silver)')+dot(0,0,radius*.34,'#354456')
 return centers.map(({x,z})=>{
  const near=c>=0?-1:1
  const tire=()=>{
   // Silhouette of the rolling surface between the two tangent lines.
   const t=Math.atan2(v*s,tilt)
   const arc=(sign)=>Array.from({length:21},(_,j)=>{
    const a=t+Math.PI*(j/20+(sign>0?1:0))
    return project(x+radius*Math.cos(a),axisY+radius*Math.sin(a),z-sign*near*half)
   })
   return polygon([...arc(-1),...arc(1)],'#202b39')
    +plane(x,axisY,z+near*half,1,0,0,1,0,face)
  }
  const bracket=()=>{
   const neck=Math.max(0,axisY)
   const fork=`<path d="M${-radius*.46} 0H${radius*.46}L${radius*.24} ${neck}H${-radius*.24}Z" fill="url(#silver)"/>`
    +dot(0,neck,radius*.24,'#526178')+dot(0,neck,radius*.14,'#dce4ee')
   const pad=box(-plate,-plate,plate*2,plate*2,'url(#metal)',4)+dot(0,0,plate*.68,'#68798b')
   return plane(x,0,z+near*(half+2),1,0,0,1,0,fork)
    +plane(x+Math.sign(s)*radius*.3,0,z,0,1,0,1,0,box(-half-2,0,2*half+4,Math.max(0,lift-radius*.95),'url(#metal)',3))
    +plane(x,0,z,1,0,0,0,1,pad)
    +plane(x,0,z+near*plate,1,0,0,1,0,box(-plate,0,2*plate,Math.min(6,lift),'#667688',2))
  }
  return '<g class="caster">'+(tilt<-.55?bracket()+tire():tire()+bracket())+'</g>'
 }).join('')
}
// Three stacked solids share the same projection and floor as standalone racks.
// Draw each tier as a single housing so internal bay walls never hide a face.
function deskArt(scene,b,plane){
 const {r,i}=b,{k,s,c,sn,v,tilt}=scene,d=r.desk,w=r.width,depth=r.depth
 const silver=r.finish==='silver'
 const side=silver?'#92a3b5':'#334156',top=silver?'#d1dce5':'#52647b'
 const trim=silver?'#ad805d':'#9a6846',wood=silver?'#e5bd92':'#ce9a69'
 const block=(bottom,h,z,len,face,slab=false)=>{
  const y=bottom-h
  let out=''
  if(sn>.001&&v>.001){
   const skin=box(0,0,len,h,slab?trim:side)
   const trimSide=slab?box(0,0,len,4,wood):box(0,0,14,h,trim)+box(18,10,len-36,h-20,'url(#shell)',5)
    +repeat(5,j=>box(len*.58,28+j*10,len*.28,4,'#142032',2))
   out+=plane(Math.sign(s)*w/2,y,z,0,1,0,1,0,skin+trimSide)
  }
  if(c>.001&&v>.001)out+=plane(0,bottom,z,1,0,0,1,0,face)
  if(c<-.001&&v>.001)out+=plane(-w/2,y,z+len,1,0,0,1,0,
   box(0,0,w,h,slab?trim:side)+(slab?'':repeat(d.bays,j=>box(24+j*(w-48)/d.bays,20,(w-48)/d.bays-6,h-40,'url(#mesh)'))))
  if(tilt>.001)out+=plane(-w/2,y,z,1,0,0,0,1,box(0,0,w,len,slab?wood:top)
   +(slab?box(0,0,w,10,'#e6b687')+repeat(d.bays,j=>box((j+.5)*w/d.bays-44,85,88,24,'#73513f',12))
   :box(18,12,w-36,len-26,side,4)))
  if(tilt<-.001)out+=plane(-w/2,bottom,z,1,0,0,0,1,box(0,0,w,len,slab?trim:side))
  return out
 }
 const tier=(name,bottom,h,len)=>{
  const list=sections(d).filter(a=>a.tier===name)
  const pad=(w-510*d.bays)/2
  let face=box(-w/2,-h,w,h,silver?'#c7d2df':'url(#metal)')
   +repeat(2,j=>box(j?w/2-13:-w/2,-h,13,h,trim))
  for(const a of list){
   const rack=rail(r,a.key),x=(a.index+.5-d.bays/2)*510
   const offset=name==='upper'?0:(h-rack.height)/2
   const outline=i===scene.active&&d.active===a.key?
    '<rect data-selection="true" x="-251" y="'+(-rack.height+4)+'" width="502" height="'+(rack.height-8)+'" fill="none" rx="5" stroke="#69baff" stroke-width="8" pointer-events="none"/>':''
   face+='<g data-zone="'+a.key+'" transform="translate('+x+' '+(-offset)+')">'+facade(rack,k)+outline+'</g>'
   if(offset>40)face+=repeat(3,j=>box(x-150,-offset*.5-12+10*j,300,4,'#101d2d',2))
  }
  if(!list.length)face+=box(-w/2+pad,-h+18,w-2*pad,h-36,'url(#shell)')
  return block(bottom,h,depth/2-len,len,face)
 }
 const lower=tier('lower',0,d.top-38,d.lower?d.lowerDepth+80:Math.min(400,depth))
 const worktop=block(-d.top+38,38,-depth/2,depth,box(-w/2,-38,w,38,trim,3)+box(-w/2,-38,w,9,wood)+box(-w/2,-6,w,6,'#61432e'),true)
 const upper=d.upper?tier('upper',-d.top,r.height-d.top,d.upperDepth+50):''
 return tilt>=0?lower+worktop+upper:upper+worktop+lower
}
function rackArt(scene,b){
 const {k,base,c,s,sn,tilt,v,absTilt,dims,active}=scene, {r,rw,rd,rh,cx,left:L,right:R,top:T,i}=b
 const w=r.width,d=r.depth,h=r.height,lift=casterLift(r),total=overallHeight(r)
 const project=(x,y,z)=>[cx+k*(x*c+z*s),base+k*((y-lift)*v+tilt*(x*s-z*c)-absTilt*rd/2)]
 const plane=(x,y,z,ux,uz,vx,vy,vz,html)=>{
  const [px,py]=project(x,y,z)
  return `<g transform="matrix(${k*(ux*c+uz*s)},${k*tilt*(ux*s-uz*c)},${k*(vx*c+vz*s)},${k*(vy*v+tilt*(vx*s-vz*c))},${px},${py})">${html}</g>`
 }
 // The full projected cabinet and label are clickable, including empty slots.
 let out=`<g data-rack="${i}" aria-label="${r.desk?'DESK':'RACK'} ${i+1}, ${r.units}U">`
 out+=`<rect x="${L-8}" y="${T-8}" width="${R-L+16}" height="${base-T+16}" rx="6" fill="transparent" pointer-events="all"/>`
 if(i===active)out+=`<rect data-selection="true" x="${L-7}" y="${T-7}" width="${R-L+14}" height="${base-T+14}" rx="6" fill="#3a74e6" fill-opacity=".06" stroke="#2b65db" stroke-width="1.8" stroke-dasharray="5 3" pointer-events="none"/>`
 if(tilt>=0)out+=casterArt(r,scene,plane,project)
 if(r.desk)out+=deskArt(scene,b,plane)
 else{
  if(sn>.001&&v>.001)out+=plane(Math.sign(s)*w/2,-h,-d/2,0,1,0,1,0,box(0,0,d,h-(lift?0:13),r.finish==='silver'?'#8597a8':'url(#shell)')+box(18,22,d-36,h-59,r.finish==='silver'?'#aebbc8':'#354458')+repeat(6,j=>box(55,60+j*12,Math.max(d-110,15),5,'#16212e')))
  if(c>.001&&v>.001)out+=plane(0,0,-d/2,1,0,0,1,0,facade(r,k))
  else if(c<-.001&&v>.001)out+=plane(-w/2,-h,d/2,1,0,0,1,0,box(0,0,w,h-(lift?0:12),'url(#shell)')+box(30,40,w-60,h-100,'url(#mesh)'))
  if(tilt>.001)out+=plane(-w/2,-h,-d/2,1,0,0,0,1,box(0,0,w,d,r.finish==='silver'?'#d6dee8':'#56667b')+box(40,32,w-80,d-64,'url(#mesh)'))
  if(tilt<-.001)out+=plane(-w/2,0,-d/2,1,0,0,0,1,box(0,0,w,d,r.finish==='silver'?'#abb8c7':'#273240')+box(20,20,w-40,d-40,'#384656')+(lift?'':repeat(2,j=>repeat(2,l=>box(j?w-62:18,l?d-62:18,44,44,'#151e2b',7)))))
 }
 if(tilt<0)out+=casterArt(r,scene,plane,project)
 const fmt=n=>n.toLocaleString('en-US')+' mm'
 if(dims){
  const dim=(x,y,len,t,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})">`+line(0,0,len,0)+line(0,-5,0,5)+line(len,-5,len,5)+pill(len/2,0,t,true)+'</g>'
  if(absTilt<.001&&sn<.001){out+=dim(L,T-18,(R-L),fmt(w));out+=dim(R+19,base,total*k,fmt(total),-90)}
  else {out+=pill(cx,T-18,'W '+w+' × D '+d+' mm',true);out+=pill(cx,base+18,'H '+total+' mm',true)}
 }
 const caption=(r.desk?'DESK ':'RACK ')+(i+1)+' · '+r.units+'U'+(lift?' · '+r.caster.inches+'″':'')
 // Keep a minimum spacing between labels even when the cabinet itself is narrow.
 const labelW=Math.max(74,caption.length*7.1+16)
 out+=`<g data-rack-label="${i}" transform="translate(${cx} ${base+42})">`+box(-labelW/2,-11,labelW,22,i===active?'#2b65db':'#ffffff',6)+label(0,0,caption,12,i===active?'white':'#435064')+'</g>'
 return out+'</g>'
}
export function drawRacks(svg,racks,active,angle,dims,pitch=angle===0?0:15){
 const W=svg.clientWidth,H=svg.clientHeight
 if(!W||!H||!racks.length)return null
 const scene=sceneLayout(racks,W,H,angle,dims,pitch,active)
 const {width,height,base,k,bounds,p,showPerson,personX,absTilt}=scene
 let out=defs.replace('</defs>',roomDefs+'</defs>')+room(width,height,base)
 const shadow=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#shade)"/>`
 bounds.forEach(b=>{out+=shadow(b.cx,base-absTilt*b.rd*k*.4,b.rw*k*.775,Math.max(14,absTilt*b.rd*k*.9))})
 if(showPerson)out+=shadow(personX,base,k*p*.2,10)+`<g transform="translate(${personX} ${base-p*k}) scale(${p*k/576} ${p*k/576})">${person}</g>`+pill(Math.max(37,personX),base+21,(racks[active]||racks[0]).stature+' cm')
 out+=bounds.map(b=>rackArt(scene,b)).join('')
 svg.innerHTML=out
 return scene
}
export function draw(svg,r,angle,dims,pitch=angle===0?0:15){return drawRacks(svg,[r],0,angle,dims,pitch)}
