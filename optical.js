// Rack previews use millimetres. W/H/D describe the unit, not its mounting ears.
// Examples and dimensional assumptions are listed in about.html#optical.
export const opticalPresets=[
 ['fdf-sc12','FDF · SC 12심',1,480,44,250,'sc',12,'FDF 12','광분배함 광 분배함 ODF 패치패널 12c 12core 12포트 FS-JJ-X'],
 ['fdf-sc24','FDF · SC 24심',1,480,44,250,'sc',24,'FDF 24','광분배함 광 분배함 ODF 패치패널 24c 24core 24포트 FS-JJ-X'],
 ['fdf-sc48','FDF · SC 48심',2,480,88,300,'sc',48,'FDF 48','광분배함 광 분배함 ODF 슬라이딩 48c 48core 48포트 FS-JJ-CL-X'],
 ['fdf-lc48','FDF · LC 48심',1,482.6,44,36.4,'lc',24,'LC 48F','광분배함 광 분배함 ODF 패치패널 48c 48core 24포트 듀플렉스 duplex FHU'],
 ['fdf-lc96','FDF · LC 96심',1,482.6,44,36.4,'lc',48,'LC 96F','광분배함 광 분배함 ODF 패치패널 96c 96core 48포트 듀플렉스 duplex FHU'],
 ['opt-hdmi-rx','광 → HDMI 4K 수신기',1,166,29,124.9,'hdmi',1,'HDMI 4K RX','광 to hdmi 컨버터 광수신기 converter receiver aten VE883R'],
 ['opt-hdmi-tx','HDMI → 광 4K 송신기',1,166,29,124.9,'hdmi',1,'HDMI 4K TX','hdmi to 광 컨버터 광송신기 converter transmitter aten VE883T'],
 ['opt-cvbs-rx','광 → 동축 BNC 4채널',1,166,32,134,'cvbs',4,'CVBS 4CH RX','광 to 동축케이블 coax coaxial CCTV analog 영상 수신기 4ch 컨버터 KTX-4 KTX4 Thor F-4VD RX'],
 ['opt-cvbs-tx','동축 BNC → 광 4채널',1,166,32,134,'cvbs',4,'CVBS 4CH TX','동축케이블 to 광 coax coaxial CCTV analog 영상 송신기 4ch 컨버터 KTX-4 KTX4 Thor F-4VD TX'],
 ['opt-catv-rx','광 → RF 동축 2출력',1,102,26,70,'rf',2,'CATV RF RX','광 to 동축케이블 RF CATV 케이블TV 수신기 F형 FTTH SC APC coax converter 컨버터 Thor F-RF-RX-MN-2'],
 ['opt-sdi-rx','광 → 12G-SDI 수신기',1,117,21.6,43.5,'sdi',2,'12G SDI RX','광 to sdi 컨버터 3G HD BNC LC 듀얼 출력 converter AJA FiDO-R-12G'],
 ['opt-sdi-tx','12G-SDI → 광 송신기',1,117,21.6,43.5,'sdi',2,'12G SDI TX','sdi to 광 컨버터 3G HD BNC LC 루프 converter AJA FiDO-T-12G'],
 ['opt-sfp-lan','광 SFP ↔ LAN 기가',1,94.5,27,73,'sfp',1,'SFP / LAN','광 to 네트워크 이더넷 미디어컨버터 광컨버터 UTP RJ45 1G ethernet media converter MC220L TP-Link'],
 ['opt-sc-lan','광 SC ↔ LAN 기가',1,94.5,27,73,'ether',1,'SC / LAN','광 to 네트워크 이더넷 미디어컨버터 광컨버터 UTP RJ45 1G ethernet media converter MC210CS TP-Link'],
 ['opt-switch16','광 스위치 SFP+ 16포트',1,443,44,224,'switch',16,'SFP+ 16','네트워크 허브 스위칭 10G 16port switch MikroTik CRS317-1G-16S+RM'],
 ['opt-chassis14','광 컨버터 섀시 14슬롯',2,482,86,309,'chassis',14,'14 SLOT','광컨버터 미디어컨버터 샤시 샷시 네트워크 MC1400 TP-Link 14slot chassis rack']
].map(([type,name,u,w,h,d,kind,count,tag,keywords])=>({
 type,name,u,w,h,d,kind,count,tag,keywords,category:'optical',ears:w<465.1
}))
const byType=new Map(opticalPresets.map(p=>[p.type,p]))
export const opticalFor=e=>e&&!e.pic&&!e.photo?byType.get(e.type):undefined
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const text=(x,y,s,size=5,fill='#e8f3fb')=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="bold" font-size="${size}" fill="${fill}">${s}</text>`
const led=(x,y,c='#81ffbc')=>dot(x,y,2,'#09131a')+dot(x,y,1.25,c)
const dark='#0a131e',steel='#a1b0bf'
const socket=(x,y,c='#227ad5',lc=false)=>rect(x-7.6,y-5.6,15.2,11.2,dark,1)+rect(x-7,y-5,14,10,c,1)
 +repeat(lc?2:1,i=>{
  const a=x+(lc?i*6-3:0),w=lc?4.6:8
  return rect(a-w/2,y-3.3,w,6.6,'#c1e6fa',.5)+rect(a-w/2+.6,y-2.6,w-1.2,5.2,'#143e69')+dot(a,y,1.2,'#85acc7')
 })
const bnc=(x,y,rf=false)=>dot(x,y,7.5,dark)+dot(x,y,6.6,steel)+dot(x,y,5,'#485869')+dot(x,y,4.1,'#e5e9df')+dot(x,y,rf?1.3:1.9,'#b3864a')+dot(x,y,1,dark)
const sfp=(x,y)=>rect(x-9,y-6,18,12,steel,1)+rect(x-8,y-5,16,9,dark)+rect(x-6,y+1,12,1,'#c2a15c')+rect(x-7,y+4,14,1,'#f0f7ff')
const lan=(x,y)=>rect(x-9,y-7,18,14,steel,1)+rect(x-7.5,y-5,15,9,dark)+rect(x-3,y+3,6,3,dark)+repeat(8,i=>rect(x-6+i*1.6,y-5,.8,3,'#e4bd63'))
const screw=(x,y)=>dot(x,y,2.1,dark)+dot(x,y,1.6,steel)+rect(x-1,y-.3,2,.6,dark)

function ports(p){
 const {kind,count:n,w,h}=p,m=h/2,tx=p.type.endsWith('-tx')
 if(kind==='sc'||kind==='lc'){
  const lc=kind==='lc',rows=n===48?2:1,cols=n/rows,step=cols===12?31:16.6
  return rect(18,2,w-36,h-4,'#283746',2)+repeat(rows,j=>{
   const y=h*(j+.5)/rows
   return repeat(cols,i=>{
    const x=w/2+(i-(cols-1)/2)*step,num=rows===2?2*i+j+1:i+1
    return socket(x,y+2,lc?'#139f9e':'#2477dc',lc)+text(x,y-6.5,num,rows===2&&h<50?3.7:5)
   })
  })+repeat(2,i=>screw(i?w-25:25,m))
 }
 if(kind==='switch')return rect(0,0,w,h,'#c4cdd4',2)+text(43,14,'10G  SFP+',8,dark)+lan(44,29)
  +repeat(16,i=>{const x=88+i*21+(i>>2)*6;return sfp(x,23)+text(x,9,i+1,5,dark)+led(x,35)})+screw(425,m)
 if(kind==='chassis')return rect(18,3,w-36,h-6,dark,2)+repeat(14,i=>{
  const x=24+i*31
  return rect(x,7,29,72,'#43515f',2)+rect(x+1,8,27,69,'#23303e',1)+text(x+14,14,i+1,6)+sfp(x+14,26)+led(x+10,38)+led(x+18,38,'#ffcd65')+lan(x+14,52)+screw(x+14,70)
 })
 const status=led(8,m-3)+led(8,m+3,'#f6bd56')
 if(kind==='hdmi')return status+text(31,6,tx?'USB B':'USB A')+rect(22,11,18,10,steel,1)+rect(24,12,14,7,dark)
  +rect(25,13,12,2,tx?'#dbe0e6':'#66a8e1')+text(64,6,'AUDIO')+rect(47,11,34,11,'#21845d',1)
  +repeat(5,i=>screw(51+6.4*i,16))+text(100,6,'RS-232')+rect(88,11,24,11,'#21845d',1)+repeat(3,i=>screw(93+i*7,16))
  +text(138,6,tx?'HDMI IN':'HDMI OUT')+'<path d="M126 12h24v7l-4 4h-16l-4-4z" fill="#acb8c6"/><path d="M128 13h20v5l-3 3h-14l-3-3z" fill="#090f1b"/>'+rect(130,15,16,2,'#c69e56')
 if(kind==='cvbs')return status+bnc(26,m)+text(26,5,'OPT')+repeat(4,i=>bnc(54+i*29,m)+text(54+i*29,5,(tx?'IN ':'OUT ')+(i+1),4.2))
 if(kind==='rf')return status+socket(25,m,'#35a46b')+text(45,m,'RF',6)+bnc(65,m,true)+bnc(88,m,true)
 if(kind==='sdi')return socket(13,m,'#1b88c4',true)+led(27,m)+text(52,m,tx?'SDI / LOOP':'12G-SDI',6)+bnc(83,m)+bnc(105,m)
 return (kind==='ether'?socket(16,m)+socket(32,m):sfp(23,m))+repeat(3,i=>led(50,7+i*6))+lan(74,m)+text(74,4,'1G',3.5)
}

function body(p,w,h){
 return `<g class="optical-unit" transform="scale(${w/p.w} ${h/p.h})">`
  +rect(0,0,p.w,p.h,'#111c26',2)+rect(1,1,p.w-2,p.h-2,'url(#face)',2)
  +rect(2,1,p.w-4,.8,'#8296a8')+ports(p)+'</g>'
}
export function opticalArt(p,e,w,h){
 // Only the body scales with the edited equipment dimensions. Screw spacing stays fixed.
 const bw=Math.min(e.w,w),bh=Math.min(e.h||p.h,h)
 const pad=(w-bw)/2,mid=h/2
 const tint=e.color||'#41b9bf'
 let art=rect(0,0,w,h,'url(#metal)',2)
 if(pad>10){
  art+=repeat(2,j=>{
   const start=j?w-pad:0,x=start+pad/2
   let wing=rect(start,1,pad,h-2,'#293542',1)+rect(start,1,pad,1,steel)
   if(pad>=38)wing+=screw(j?start+6:start+pad-6,mid)
   if(pad>=105){
    if(!j)wing+=rect(x-37,mid-8,74,16,dark,3)+text(x,mid,p.tag,8)+rect(x-36,mid-7,3,14,tint,1)
    else wing+=repeat(10,i=>rect(x-33+7*i,mid-9,3,18,dark,1.5))
   }
   return '<g class="rack-ear">'+wing+'</g>'
  })
 }
 art+=`<g transform="translate(${pad} ${(h-bh)/2})">`+body(p,bw,bh)+'</g>'
 if(pad>=105)art+=rect(pad-5,(h+bh)/2,bw+10,Math.min(2,(h-bh)/2),'#8294a6',.5)
 return art
}
export const opticalThumbnail=p=>body(p,p.w,p.h)
