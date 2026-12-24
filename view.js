const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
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
function panel(e,i){
 const h=e.u*44.45-2,w=Math.min(482.6,e.w),mid=h/2
 const knob=x=>dot(x,mid,12,'#111a27')+dot(x,mid,9,'url(#metal)')+line(x,mid-9,x,mid-3,'#cfdae8',2)
 let s=box(0,0,w,h,'url(#face)',2)
 if(e.color)s+=box(0,0,w,h,e.color,2)+`<rect width="${w}" height="${h}" fill="#101a2e" opacity=".23"/>`
 if(e.photo)s+=`<image href="${e.photo}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`
 else if(e.pic) s+=`<image href="${e.pic}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`
 else if(e.type==='amp') s+=box(23,7,139,h-14,'url(#mesh)')+box(320,7,139,h-14,'url(#mesh)')+label(241,17,'POWER AMPLIFIER',11,'#eaeff9')+knob(195)+knob(286)+box(218,mid-10,46,20,'#0e1e31')+repeat(6,j=>box(222+j*6,mid-4,4,9,j<4?'#49dad3':'#275568'))
 else if(e.type==='switch') s+=repeat(24,j=>box(82+j*15,mid-6,13,12,'#0b121a')+box(84+j*15,mid-5,8,2,j%4?'#87edac':'#a9af76'))+label(48,mid,'NET',11,'white')
 else if(e.type==='rx') s+=repeat(2,j=>`<g transform="translate(${j*218+25} 0)">`+knob(27)+box(55,7,113,h-14,'#091b2a',2)+box(60,10,101,h-20,'#2877a1')+label(106,mid,j?'624.500':'615.200',14,'#bcfaff')+dot(188,mid,4,'#5ef8b9')+'</g>')
 else s+=label(w/2,mid,e.name.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).slice(0,25),Math.min(25,w/(Math.min(e.name.length,25)+3)),'#eaf3ff')+dot(w*.91,mid,3,'#2be0c0')
 if(e.color){
  s+=box(0,0,Math.min(14,w),h,e.color)+box(0,h-4,w,4,e.color)
 }
 return `<g data-index="${i}" transform="translate(${-w/2} ${-e.start*44.45-(e.u-1)*44.45+1})">${s}${repeat(2,j=>dot(j?w-9:9,mid,4,'#0d1722')+dot(j?w-9:9,mid,2,'#8390a0'))}</g>`
}
function facade(r,scale){
 const w=r.width,h=r.height,rail=r.units*44.45,t=(h-rail)*.41,b=h-t-rail,edge=(w-482.6)/2,mat=r.finish==='silver'?'url(#silver)':'url(#metal)'
 return box(-w/2,-h,w,h-15,'#111c2b',6)+box(-w/2,-h,w,t,'url(#rim)',4)+box(-w/2,-b,w,b-15,'url(#rim)',3)
 +repeat(2,j=>box(j?w/2-edge:-w/2,-h+t,edge,rail,mat)+box(j?241:-251,-h+t,10,rail,'#657484')+box((j?1:-1)*(w/2-45)-26,-21,52,21,'#151e2b',6))
 +box(-w/2+12,-h+4,w-24,3,'#909fb0')+box(-32,-h+t*.45,64,6,'#97b0ce',3)
 +`<g transform="translate(0 ${-b})">`+repeat(r.units,i=>{
 const y=-44.45*(i+1)
 return box(-241,y,482,43.2,i%2?'#202c3d':'#243246')+line(-221,y,221,y,'#465366',1.4)+repeat(2,j=>repeat(3,k=>box(j?228:-236,y+4+k*14,8,7,'#090f18')))+((scale*44>8||i%2===1||i===0)&&edge>=26?label(-241-edge/2,y+22,i+1,Math.min(33,edge*.7),r.finish==='silver'?'#253b52':'#d0dbeb'):'')
 })+r.items.map(panel).join('')+'</g>'
}
export function draw(svg,r,angle,dims,pitch=angle===0?0:15){
 const W=svg.clientWidth,H=svg.clientHeight
 if(!W||!H)return
 const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),sn=Math.abs(s),cs=Math.abs(c)
 const elevation=pitch*Math.PI/180,tilt=Math.sin(elevation),v=Math.cos(elevation),absTilt=Math.abs(tilt),w=r.width,d=r.depth,h=r.height,p=r.stature*10
 const rw=w*cs+d*sn,rd=w*sn+d*cs,rh=h*v+rd*absTilt
 const extra=r.person?p*.46:0
 const headroom=dims?80:54
 const k=Math.min((H-headroom-43)/Math.max(rh,r.person?p:0),(W-(dims?78:35))/(rw+extra))
 const cx=(W+extra*k)/2-(dims?9:0),base=H-43
 const X=rw*k/2,Y=rh*k,L=cx-X,R=cx+X,T=base-Y
 const project=(x,y,z)=>[cx+k*(x*c+z*s),base+k*(y*v+tilt*(x*s-z*c)-absTilt*rd/2)]
 let out=defs.replace('</defs>',roomDefs+'</defs>')+room(W,H,base)
 const shadow=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#shade)"/>`
 out+=shadow(cx,base-absTilt*rd*k*.4,X*1.55,Math.max(14,absTilt*rd*k*.9))
 const pc=L-k*p*.252
 if(r.person)out+=shadow(pc,base,k*p*.2,10)+`<g transform="translate(${pc} ${base-p*k}) scale(${p*k/576} ${p*k/576})">${person}</g>`+pill(Math.max(37,pc),base+21,r.stature+' cm')
 const plane=(x,y,z,ux,uz,vx,vy,vz,html)=>{
 const [px,py]=project(x,y,z)
 return `<g transform="matrix(${k*(ux*c+uz*s)},${k*tilt*(ux*s-uz*c)},${k*(vx*c+vz*s)},${k*(vy*v+tilt*(vx*s-vz*c))},${px},${py})">${html}</g>`
 }
 if(sn>.001&&v>.001)out+=plane(Math.sign(s)*w/2,-h,-d/2,0,1,0,1,0,box(0,0,d,h-13,r.finish==='silver'?'#8597a8':'url(#shell)')+box(18,22,d-36,h-59,r.finish==='silver'?'#aebbc8':'#354458')+repeat(6,i=>box(55,60+i*12,Math.max(d-110,15),5,'#16212e')))
 if(c>.001&&v>.001)out+=plane(0,0,-d/2,1,0,0,1,0,facade(r,k))
 else if(c<-.001&&v>.001)out+=plane(-w/2,-h,d/2,1,0,0,1,0,box(0,0,w,h-12,'url(#shell)')+box(30,40,w-60,h-100,'url(#mesh)'))
 if(tilt>.001)out+=plane(-w/2,-h,-d/2,1,0,0,0,1,box(0,0,w,d,r.finish==='silver'?'#d6dee8':'#56667b')+box(40,32,w-80,d-64,'url(#mesh)'))
 if(tilt<-.001)out+=plane(-w/2,0,-d/2,1,0,0,0,1,box(0,0,w,d,r.finish==='silver'?'#abb8c7':'#273240')+box(20,20,w-40,d-40,'#384656')+repeat(2,i=>repeat(2,j=>box(i?w-62:18,j?d-62:18,44,44,'#151e2b',7))))
 const fmt=n=>n.toLocaleString('en-US')+' mm'
 if(dims){
 const dim=(x,y,len,t,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})">`+line(0,0,len,0)+line(0,-5,0,5)+line(len,-5,len,5)+pill(len/2,0,t,true)+'</g>'
 if(absTilt<.001&&sn<.001){out+=dim(L,T-18,X*2,fmt(w));out+=dim(R+19,base,h*k,fmt(h),-90)}
 else {out+=pill(cx,T-18,'W '+w+' × D '+d+' mm',true);out+=pill(cx,base+21,'H '+h+' mm',true)}
 }
 svg.innerHTML=out
}
