import {brandPresets} from './brands.js?v=29'
import {opticalPresets} from './optical.js'
// Unbranded illustrative panels. Optical preset dimensions are documented in the help page.
export const categories=[{id:'all',name:'전체'},{id:'audio',name:'Audio',keywords:'오디오 음향 audio sound'},{id:'video',name:'Video',keywords:'비디오 영상 video'},{id:'network',name:'Network',keywords:'네트워크 통신 network LAN'},{id:'power',name:'Power',keywords:'전원 전력 power'},{id:'pa',name:'PA',keywords:'방송 구내방송 공공방송 digital PA public address 인터엠 Inter-M'},{id:'controller',name:'Controller',keywords:'통합제어 제어기 제어 컨트롤러 controller control RS-232 RS-485 AMX Crestron'},{id:'etc',name:'Etc',keywords:'기타 악세서리 액세서리 etc'}]
export const frontPresets=[["","이미지 없음 / 직접 커스텀",1,"etc","generic custom 이미지 없음 직접 커스텀 일반"],["amp","파워 앰프",2,"audio","power amplifier amp 음향 증폭기"],["rx","무선마이크 수신기",1,"audio","wireless microphone receiver RF 마이크"],["switch","네트워크 허브",1,"network","스위치 switch ethernet 24포트 LAN"],["video","비디오 스위처",3,"video","video switcher processor 영상 전환기"],["dsp","오디오 DSP / 프로세서",1,"audio","digital signal processor 음향 디지털"],["audio-io-1u","오디오 I/O Box (랙형 1U)",1,"audio","IO BOX I/O stagebox 스테이지박스 음향 XLR 입출력 디지털 1U 8입력 4출력"],["audio-io-2u","오디오 I/O Box (랙형 2U)",2,"audio","IO BOX I/O stagebox 스테이지박스 음향 XLR 입출력 디지털 2U 16입력 8출력"],["audio-io","오디오 I/O Box (랙형 3U)",3,"audio","IO BOX I/O stagebox 스테이지박스 음향 XLR 입출력 디지털 3U 24입력 12출력"],["audio-io-4u","오디오 I/O Box (랙형 4U)",4,"audio","IO BOX I/O stagebox 스테이지박스 음향 XLR 입출력 디지털 4U 32입력 16출력"],["audio-io-8u","오디오 I/O Box (랙형 8U)",8,"audio","IO BOX I/O stagebox 스테이지박스 음향 XLR 입출력 디지털 8U 64입력 32출력"],["sequencer","순차전원 공급기",2,"power","전원 순차 제어 power sequencer"],["distributor","전원 분배기",2,"power","전원 분배 power distribution"],["matrix-1u","비디오 매트릭스 (1U)",1,"video","HDMI SDI video matrix 영상 라우터 1U","matrixSize",1],["matrix","비디오 매트릭스 (2U)",2,"video","HDMI SDI video matrix 영상 라우터 2U"],["matrix-4u","비디오 매트릭스 (4U)",4,"video","HDMI SDI video matrix 영상 라우터 4U","matrixSize",4],["matrix-8u","비디오 매트릭스 (8U)",8,"video","HDMI SDI video matrix 영상 라우터 8U","matrixSize",8],["bc-encoder-mod","방송 엔코듈레이터 (1U)",1,"broadcast","encoder modulator 인코더 엔코더 모듈레이터 8VSB QAM ATSC HDMI RF","bcScreen",1],["bc-encoder-mod2","멀티채널 엔코듈레이터 (2U)",2,"broadcast","encoder modulator 엔코더 인코더 모듈레이터 HD RF","bcModules",4],["bc-8vsb","HD 8VSB 모듈레이터",1,"broadcast","modulator 변조기 HD ATSC 8VSB RF 지상파","bcScreen",1],["bc-qam","QAM 모듈레이터",1,"broadcast","modulator 변조기 CATV DVB C QAM","bcScreen",1],["bc-remod-hd","HD 리모듈레이터",1,"broadcast","remodulator 리모듈레이터 재변조기 HD","bcScreen",1],["bc-remod-uhd","UHD 리모듈레이터",1,"broadcast","remodulator 리모듈레이터 4K UHD 재변조기","bcScreen",1],["bc-digital","디지털 방송 프로세서",1,"broadcast","digital processor UHD HD 방송 프로세서","bcScreen",1],["bc-demod","디지털 디모듈레이터",1,"broadcast","demodulator 복조기 방송 RF 수신","bcScreen",1],["bc-fm","FM / DMB 프로세서",1,"broadcast","FM DMB processor 라디오 방송 헤드엔드","bcScreen",1],["bc-ts","TS 멀티플렉서",1,"broadcast","transport stream multiplexer MUX 다중화 방송","bcPorts",8],["bc-asi","ASI / IP 게이트웨이",1,"broadcast","ASI IP gateway 방송 전송 MPEG TS","bcPorts",6],["bc-rf-combiner","RF 컴바이너",1,"broadcast","RF combiner 합성기 CATV 방송 헤드엔드","bcRF",12],["bc-rf-divider","RF 디바이더 / 분배기",1,"broadcast","RF divider splitter 분배기 CATV 방송","bcRF",8],["bc-headamp","CATV 헤드앰프",1,"broadcast","head amplifier 헤드앰프 증폭기 CATV RF","bcAmp",2],["bc-sat","위성 방송 수신기 (랙형)",1,"broadcast","satellite receiver DVB S2 위성 방송 수신기","bcScreen",1],["bc-da","SDI 방송 분배 증폭기",1,"broadcast","SDI DA distribution amplifier 방송 분배 증폭기","bcPorts",8],["bc-caption","문자 자막기",1,"broadcast","character generator CG 자막 방송 문자","bcScreen",1],["bc-headend","모듈형 헤드엔드 섀시 (4U)",4,"broadcast","headend 헤드앤드 헤드엔드 방송 모듈 랙","bcModules",8],["bc-rf-monitor","RF 신호 모니터",2,"broadcast","RF monitor spectrum 방송 신호 모니터 계측","bcSpectrum",1],["bc-clock","방송 기준신호 발생기",1,"broadcast","sync generator genlock black burst reference 방송 동기 기준 신호","bcPorts",4],["controller","통합제어 장비",1,"controller","control controller AMX Crestron 제어"],["sequencer-blue","순차전원 공급기 (청색 디지털형)",2,"power","전원 순차 제어 power sequencer digital"],["surge","서지 보호기",1,"power","전원 surge protector 전압 보호"],["switch8-rack","8포트 네트워크 허브 (랙형)",1,"network","스위치 switch ethernet LAN"],["amp4","4채널 파워 앰프",2,"audio","4ch amp amplifier 증폭기","amp",4],["amp8","8채널 파워 앰프",2,"audio","8ch amp amplifier 증폭기","amp",8],["dual-rx","듀얼 무선 수신기 (안테나형)",1,"audio","RF wireless receiver 마이크 안테나","rf",2],["iem","인이어 모니터 송신기",1,"audio","IEM RF transmitter 무선 송신","rf",1],["antenna-dist","안테나 분배기",1,"audio","RF antenna splitter distribution 무선","antenna",4],["audio-mixer","랙 믹서 / 프리앰프",1,"audio","mixer preamp 믹싱 콘솔","knobs",8],["digital-mixer","디지털 랙 믹서",3,"audio","digital mixer mixing console 오디오","digitalMixer",12],["audio-matrix","오디오 매트릭스",1,"audio","audio matrix mixer dsp 음향","matrix",8],["eq","그래픽 이퀄라이저",2,"audio","equalizer EQ 음향 주파수","eq",31],["compressor","컴프레서 / 리미터",1,"audio","compressor limiter dynamics 음향","meter",4],["audio-interface","오디오 인터페이스",1,"audio","audio interface recording USB 녹음","xlr",4],["audio-patch","오디오 패치베이 (TRS)",1,"audio","patchbay TRS jack 패치 패널","patchAudio",24],["xlr-panel","XLR 패치 판넬",2,"audio","XLR patch panel 마이크 캐논 연결","xlr",16],["media-player","CD / USB 오디오 플레이어",1,"audio","CD USB SD player 음원 재생","media",0],["dante","Dante 오디오 네트워크 인터페이스",1,"audio","Dante AoIP 네트워크 디지털 오디오","dante",4],["headphone","헤드폰 앰프 / 분배기",1,"audio","headphone amplifier monitoring","knobs",6],["hdmi-da","HDMI 분배기",1,"video","HDMI distribution amplifier 영상 분배","hdmi",8],["sdi-router","SDI 비디오 라우터",2,"video","SDI BNC video router 방송 영상 매트릭스","bnc",16],["multiview","멀티뷰어",1,"video","multiviewer 화면 분할 영상","multiview",4],["scaler","비디오 스케일러",1,"video","scaler converter 영상 변환기","display",4],["led-controller","LED 전광판 컨트롤러",1,"video","LED wall processor 전광판 송신기","ledWall",4],["encoder","AV over IP 인코더 / 디코더 (랙형)",1,"video","AVoIP encoder decoder 영상 IP","avip",4],["recorder","영상 레코더 / 스트리밍 장비",1,"video","recording recorder streaming 녹화","record",4],["video-monitor","랙형 듀얼 모니터",3,"video","LCD monitor confidence preview 화면","dualScreen",2],["video-patch","SDI 패치 판넬",1,"video","BNC 패치 panel SDI video","bnc",16],["switch48","48포트 네트워크 스위치",1,"network","48포트 switch hub LAN Ethernet","rj",48],["poe24","24포트 PoE 스위치",1,"network","PoE switch hub 전원 이더넷 LAN","poe",24],["sfp-switch","광 스위치 / SFP 허브",1,"network","SFP SFP+ fiber optical 광 네트워크","sfp",12],["router","라우터 / 방화벽",1,"network","router firewall gateway 보안","router",8],["rj-patch","RJ45 패치 패널",1,"network","patch panel LAN UTP cat6 네트워크","rjPatch",24],["fdf","광 분배함 FDF / ODF",1,"network","fiber optic distribution LC SC 광케이블 광패치","fiber",12],["server1","1U 서버",1,"network","server rack 컴퓨터 스토리지","server",8],["nas2","2U NAS / 스토리지",2,"network","NAS storage disk HDD 서버","server",12],["ups2","UPS 무정전 전원장치 (2U)",2,"power","UPS 무정전 전원 배터리 backup","ups",0],["ups3","UPS 무정전 전원장치 (3U)",3,"power","UPS 무정전 전원 배터리 backup","ups",0],["pdu","랙형 PDU / 멀티탭",1,"power","PDU power 전원 분배 콘센트","outlet",8],["power-meter","전력 모니터 / 전압·전류계",1,"power","power meter 전원 소비전력 전압 전류 계측","powerMeter",0],["power-conditioner","전원 컨디셔너",1,"power","power conditioner 전원 노이즈 필터","conditioner",0],["dc-supply","DC 전원 공급기",2,"power","DC power supply SMPS 직류 전원","dc",2],["battery","UPS 배터리 팩",2,"power","battery pack UPS 전원 백업","battery",0],["pa-digital","디지털 PA 시스템 컨트롤러",2,"pa","digital public address 인터엠 Inter-M 방송 통합 비상","paDisplay",8],["pa-emergency","비상방송 컨트롤러",2,"pa","emergency voice alarm evacuation 인터엠 Inter-M 방송 화재","emergency",8],["pa-zone","스피커 셀렉터 / 존 선택기",1,"pa","speaker selector zone 방송 인터엠 Inter-M 구역","zones",12],["pa-amp","PA 방송 앰프 (100V/70V)",2,"pa","PA amplifier high impedance 하이임피던스 인터엠 Inter-M 방송","paAmp",1],["pa-mixer","PA 믹싱 앰프",2,"pa","mixer amplifier 인터엠 Inter-M 방송 음향","knobs",6],["pa-source","PA 음원 / 차임 발생기",1,"pa","chime message player 방송 인터엠 Inter-M","chime",6],["pa-monitor","PA 모니터 패널",2,"pa","monitor speaker 방송 인터엠 Inter-M 확인","speaker",2],["pa-relay","방송 릴레이 / 스피커 회선 제어기",1,"pa","relay speaker line control 인터엠 Inter-M 비상 방송","relay",12],["pa-line","스피커 회선 감시기",1,"pa","speaker line supervision impedance 인터엠 Inter-M 방송 감시","supervise",12],["pa-ten","10존 방송 컨트롤러",2,"pa","public address 10 zone 방송 인터엠 Inter-M","zones",10],["fan1","랙 팬 유닛 (1U)",1,"etc","fan cooling 환기 냉각 쿨링 팬","fan",4],["vent1","타공 통풍 판넬 (1U)",1,"etc","vent mesh 통풍 환기 공판넬","vent",0],["vent2","타공 통풍 판넬 (2U)",2,"etc","vent mesh 통풍 환기 공판넬","vent",0],["brush","브러시 케이블 판넬",1,"etc","brush cable manager 케이블 정리","brush",0],["cable-manager","수평 케이블 매니저",1,"etc","cable management organizer 케이블 정리","cable",5],["drawer","랙 서랍 (2U)",2,"etc","drawer 수납","drawer",0],["shelf","랙 선반 (1U)",1,"etc","shelf tray 선반 받침","shelf",0],["kvm","KVM 스위치",1,"etc","KVM keyboard monitor switch 제어","kvm",8],["temp-monitor","온도 / 환경 모니터",1,"etc","temperature humidity sensor thermal 환경 온습도","temp",0],["rack-pc","랙형 산업용 PC",2,"etc","industrial PC computer 제어 서버","pc",0],["blank-1","공판넬 1U",1,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"],["blank-2","공판넬 2U",2,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"],["blank-3","공판넬 3U",3,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"],["blank-4","공판넬 4U",4,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"],["blank-5","공판넬 5U",5,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"],["blank-6","공판넬 6U",6,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"],["blank-7","공판넬 7U",7,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"],["blank-8","공판넬 8U",8,"etc","blank panel 공판넬 공패널 막음판 무타공 빈 패널"]].map(([type,name,u,category,keywords,style,count])=>({type,name,u,category,keywords,style,count,blank:type.startsWith('blank-')}))
categories.splice(3,0,{id:'broadcast',name:'Broadcast',keywords:'방송 broadcast 디지털방송 헤드엔드 헤드앤드 CATV RF 태화텔레콤'});
categories.splice(5,0,{id:'optical',name:'Optical',keywords:'광장비 광케이블 광통신 fiber fibre optical'})
frontPresets.push(...opticalPresets,...brandPresets)
const catMap=new Map(categories.map(x=>[x.id,x]))
const artMap=new Map(frontPresets.map(x=>[x.type,x]))
const normalize=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,' ').trim()
export function searchPresets(category='all',query=''){
 const words=normalize(query).split(' ').filter(Boolean)
 return frontPresets.filter(p=>{
  if(category!=='all'&&p.category!==category)return false
  const hay=normalize([p.name,p.type,p.maker,p.model,p.keywords,catMap.get(p.category)?.name,catMap.get(p.category)?.keywords,p.u+'U'].join(' '))
  return words.every(word=>hay.includes(word)||hay.replace(/ /g,'').includes(word))
 })
}
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${c}"/>`
const circ=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,x2,y2,c='#8593a3',sw=1)=>`<path d="M${x} ${y}L${x2} ${y2}" stroke="${c}" stroke-width="${sw}"/>`
const label=(x,y,t,size=7,c='#bac7d5')=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="600" font-size="${size}" fill="${c}">${t}</text>`
const LED=(x,y,c='#79d9a0')=>circ(x,y,2.1,'#091019')+circ(x,y,1.5,c)
const knob=(x,y,r=9)=>circ(x,y,r+2,'#0b111a')+circ(x,y,r,'#687581')+circ(x,y,r-2,'#34404d')+line(x,y-r+1,x,y-r*.35,'#dae2eb',1.5)
const button=(x,y,w=13,h=10,c='#76899b')=>rect(x-1,y-1,w+2,h+2,'#0c121b',2)+rect(x,y,w,h,c,1)
const screen=(x,y,w,h,t='',c='#9ee4dd')=>rect(x-2,y-2,w+4,h+4,'#0a101a',2)+rect(x,y,w,h,'#173344',1)+(t?label(x+w/2,y+h/2,t,Math.min(13,h*.65),c):'')
const jack=(x,y,r=8)=>circ(x,y,r+1,'#0c1219')+circ(x,y,r,'#7b8794')+circ(x,y,r-2,'#111921')
const xlr=(x,y,r=9)=>jack(x,y,r)+circ(x-3,y-2,1.6,'#02070c')+circ(x+3,y-2,1.6,'#02070c')+circ(x,y+3,1.6,'#02070c')
const rj=(x,y,w=13,h=11)=>rect(x,y,w,h,'#8d9aa6',.8)+rect(x+1.5,y+1.5,w-3,h-3,'#101820',.5)+rep(4,j=>rect(x+3+j*(w-6)/4,y+2,1,3,'#bba575'))+rect(x+w*.34,y+h-4,w*.32,2,'#7c8998')
const mesh=(x,y,w,h)=>rect(x,y,w,h,'#101821',1)+rect(x+2,y+2,w-4,h-4,'url(#mesh)',1)
const row=(n,x1,x2,fn)=>rep(n,i=>fn(n===1?(x1+x2)/2:x1+i*(x2-x1)/(n-1),i))
const bank=(x,y,w,h)=>rect(x,y,w,h,'#4d5a67',2)+rect(x+1,y+1,w-2,h-2,'#202a35',1)
export function catalogArt(type,h){
 const p=artMap.get(type);if(!p?.style)return ''
 const m=h/2,n=p.count||0,body=rect(20,4,442,h-8,'#1b2430',3)+line(24,5,458,5,'#566371',1)
 const tag=(t,x=45,y=10)=>label(x,y,t,7,'#d2dce5')
 const lights=(x,y,n=4)=>rep(n,i=>LED(x+i*9,y,i===n-1?'#e4ad5a':'#70d8a2'))
 const keypad=(x,y,cols=4,rows=2)=>rep(rows,j=>rep(cols,i=>button(x+i*15,y+j*12,11,8,j===0?'#657f97':'#96a4af')))
 const grill=(x,y,w,hh)=>mesh(x,y,w,hh)
 let s=''
 switch(p.style){
 case 'rackDrawer': {
  // The drawer is shown closed (installed state); the 17-inch screen opens only when extended.
  s=bank(24,5,434,h-10)+rect(28,8,426,h-16,'#202832',2)+rect(88,11,306,h-22,'#303a45',2)
  s+=rect(190,m-7,102,14,'#080e16',3)+rect(200,m-4,82,8,'#515f6b',2)+button(43,m-5,15,10)+LED(65,m)+label(113,m,'KVM',7)+button(422,m-5,16,10)+LED(446,m)
  break
 }
 case 'rackMonitor': {
  // Draw displays by diagonal and aspect ratio, not by stretching one panel across different U.
  const isBmd=p.maker==='Blackmagic Design',isLilli=p.maker==='Lilliput'
  const inches=p.u===2?5:p.u===3?(isBmd?8:7):p.u===4||p.u===5?10.4:p.u===6?15.6:p.u===7?17:19
  const ratio=p.u===4||p.u===5?4/3:p.u>=7?5/4:isLilli&&p.u===3?16/10:16/9
  const nominalW=inches*25.4*ratio/Math.sqrt(1+ratio*ratio),nominalH=nominalW/ratio
  const margin=isLilli?9:7,controls=isLilli?14:0,cell=432/n
  const scale=Math.min(1,(cell-2*margin)/nominalW,(h-12-controls)/nominalH)
  const sw=nominalW*scale,sh=nominalH*scale
  s=rect(22,4,438,h-8,'#101720',2)+rep(n,i=>{
   const x=25+cell*(i+.5)-sw/2,y=(h-controls-sh)/2
   let part=rect(x-4,y-4,sw+8,sh+8,'#070a0d',2)+rect(x,y,sw,sh,'#233d51',1)
   // Illustrative neutral video frame: use a simple horizon and framing lines, no external imagery.
   part+=rect(x+2,y+2,sw-4,sh*.56,'#3d6077')+rect(x+2,y+sh*.57,sw-4,sh*.43-2,'#344a55')
   part+=line(x+sw*.1,y+sh*.12,x+sw*.9,y+sh*.12,'#7193a2',.65)+line(x+sw*.1,y+sh*.86,x+sw*.9,y+sh*.86,'#7193a2',.65)
   if(isLilli)part+=rep(6,j=>button(x+sw/2-30+j*10,y+sh+5,7,5,j===5?'#7c9b8f':'#4b5966'))+LED(x+sw-4,y+sh+7)
   else if(isBmd&&n===2)part+=line(x+1,y+1,x+sw-1,y+1,i?'#6bbda1':'#c56a67',2)
   return part
  })
  if(p.u===4||p.u>=6){const x=436,cy=m; s+=rep(4,j=>button(x,cy-19+j*12,10,7))+LED(x+5,cy+30)}
  break
 }
 case 'rackComputer': {
  const kind=p.u
  s=rect(23,5,436,h-10,'#252e38',3)+line(25,6,457,6,'#56616d')
  if(kind===1){
   s+=mesh(29,8,117,h-16)+rep(2,j=>bank(160+j*100,8,94,h-16)+rect(168+j*100,m-4,69,8,'#101419',1)+LED(245+j*100,m))+rep(2,j=>rect(366+j*19,m-4,13,8,'#090e14',1))+button(419,m-6,15,12)+LED(445,12)+LED(445,26)
  }else if(kind===2){
   s+=mesh(30,10,172,h-20)+bank(215,10,232,h-20)+rep(2,j=>rect(227,18+j*25,207,17,'#101821',2)+rect(236,23+j*25,171,3,'#485560')+LED(428,27+j*25))
   s+=button(40,h-23,15,12)+rep(2,j=>rect(66+j*20,h-21,14,8,'#0b121a'))+LED(110,h-16)
  }else if(kind===3){
   s+=bank(29,11,204,h-22)+bank(247,11,204,h-22)+mesh(38,20,186,h-40)
   s+=rep(3,j=>rect(258,20+j*28,183,21,'#111922',2)+rect(268,28+j*28,145,3,'#5a6571')+LED(429,30+j*28))
   s+=button(47,h-25,20,12)+rep(2,j=>rect(80+j*23,h-24,16,9,'#0b1219'))+LED(141,h-20)
  }else{
   s+=bank(29,11,218,h-22)+mesh(40,22,196,h-44)+bank(261,11,190,h-22)
   s+=rep(3,j=>rect(272,23+j*31,168,25,'#111820',2)+rect(280,34+j*31,132,4,'#596673'))
   s+=rect(272,120,88,25,'#141d26',2)+button(48,h-26,23,15)+rep(2,j=>rect(85+j*24,h-25,17,9,'#0b111a'))+LED(147,h-19)+LED(162,h-19)
  }
  break
 }
 case 'rackComputerLCD': {
  // Integrated 4U computer has a left-hand display and a separate keyboard drawer.
  const sw=184,sh=sw*.75
  s=bank(25,7,432,h-14)+rect(34,12,sw+8,sh+8,'#10161d',3)+rect(38,16,sw,sh,'#304d61',1)
  s+=rep(5,j=>rect(46,26+j*19,sw-16,12,j%2?'#3b6672':'#466479',1)+rect(55,29+j*19,95-j*7,4,'#8abeb2',1))
  s+=mesh(265,17,172,75)+rect(267,102,170,23,'#101820',3)+rect(277,111,135,3,'#516171')+rep(2,j=>rect(290+j*25,135,17,10,'#0b1219'))+button(415,131,19,17)+LED(394,140)
  s+=rect(33,h-17,405,10,'#0d131a',2)+rect(194,h-16,94,7,'#4c5b67',2)
  break
 }

 case 'brandRF': {
  if(p.maker==='Sennheiser'){
   s=rep(2,j=>{const x=27+j*207;return bank(x,6,199,h-12)+screen(x+10,9,112,h-18,'CH '+(j*2+1)+' / '+(j*2+2),'#d6e6ee')+knob(x+145,m,8)+rep(2,i=>button(x+164,9+i*15,12,9)+LED(x+184,14+i*15))})+button(446,m-6,10,12)
  }else{
   s=screen(33,8,101,h-16,'615.200','#b9dfff')+rep(3,i=>button(142,6+i*11,12,7))+knob(175,m,10)+rep(n,i=>{const x=199+i*(241/n),ww=241/n-4;return bank(x,5,ww,h-10)+label(x+ww/2,10,'RX'+(i+1),6)+button(x+5,17,10,9,'#6c8294')+rep(4,k=>LED(x+21,14+k*5,k===0?'#6bb2ee':'#6bdaa2'))+rep(4,k=>LED(x+29,14+k*5,k===0?'#e2b45d':'#77d4aa'))+button(x+ww-14,18,9,8)})+button(446,m-6,10,12)
  }
  break
 }
 case 'brandStage': {
  const ar=p.maker==='Allen & Heath',wide=n===32,rows=ar?3:2,cols=n/rows;
  if(wide){s=rep(2,j=>row(16,38,435,(x,i)=>xlr(x,22+j*42,10)+label(x,8+j*42,j*16+i+1,6)))+row(16,38,435,(x,i)=>xlr(x,109,10)+label(x,94,i+1,6))}
  else {const step=(h-13)/rows;s=rep(rows,j=>row(cols,39,274,(x,i)=>xlr(x,12+step*(j+.5),11)+label(x,step*(j+.5)-2,j*cols+i+1,6))+row(cols/2,313,407,(x,i)=>xlr(x,12+step*(j+.5),10)+label(x,step*(j+.5)-2,j*cols/2+i+1,6)))+rep(rows,j=>rj(433,13+step*j,20,15)+LED(456,20+step*j))}
  break
 }
 case 'brandPre': {
  const rows=p.u,front=n===32?24:n===16?12:n,cols=front/rows,step=(h-8)/rows;
  s=rect(22,5,438,h-10,'#23262c',2)+rect(23,5,436,3,'#59606f')+rep(rows,j=>row(cols,38,403,(x,i)=>xlr(x,4+step*(j+.5),Math.min(9,365/cols*.39))+circ(x,4+step*(j+.5),3.7,'#060a0d')+label(x,Math.max(7,step*j+9),j*cols+i+1,5.8)))+rect(421,9,30,7,'#0a1016',1)+knob(437,h-12,6)+LED(455,9)
  break
 }
 case 'brandMixer': s=mesh(27,10,64,h-20)+screen(108,28,148,81)+rep(8,i=>rect(116+i*17,40,8,48,'#284758',1)+rect(118+i*17,66-i%4*5,4,19+i%4*5,'#7bbca5'))+row(6,122,244,(x)=>knob(x,119,5))+rep(4,j=>rep(3,i=>button(282+i*23,27+j*20,18,14,j===1?'#869eab':'#495669')))+knob(410,48,18)+xlr(419,108,10)+LED(451,20);break
 case 'brandFocal': s=rect(27,6,426,h-12,'#22262a',3)+mesh(32,8,110,h-16)+label(172,m,'FOCAL',12)+LED(226,m)+knob(301,m,11)+knob(362,m,10)+button(431,m-7,15,14);break
 case 'brandDSP': s=label(68,m,'Q-SYS',12)+screen(134,8,143,h-16,'CORE 110f')+button(292,m-6,14,12)+button(312,m-6,14,12)+LED(345,m)+mesh(366,7,86,h-14);break
 case 'brandRoland': s=tag('XS SERIES',65,13)+screen(34,25,96,h-38,'HDMI')+rep(n,j=>row(8,157,394,(x,i)=>button(x-9,12+j*(h-25)/n,17,Math.min(11,(h-25)/n-3),(i+j)%8===1?'#78a9a7':'#526576')))+knob(433,m,13)+LED(450,h-11);break
 case 'brandATEM': {
  const rows=p.u===1?1:2,step=(h-12)/rows;
  s=screen(35,8,p.u===1?62:100,h-16)+rect(39,12,p.u===1?54:92,h-24,'#335b71',1)+label(p.u===1?66:85,m,'PGM',8,'#d4edff')+rep(rows,j=>row(p.u===1?12:20,p.u===1?122:153,405,(x,i)=>button(x-6,6+step*(j+.5)-6,12,12,i===j+1?'#cf7b60':i%5===0?'#77aeb3':'#87929d')))+knob(439,m,p.u===1?8:14)+LED(456,8);break
 }
 case 'brandNet': s=rect(24,5,435,h-10,'#212528',1)+label(69,13,'NETGEAR',8)+label(69,27,'AV LINE',6)+rect(123,m-5,23,10,'#0d1217',1)+rect(155,m-3,10,6,'#0a0e13',2)+circ(211,m,5,'#37434d')+row(n,252,414,(x,i)=>LED(x,m,i%4?'#67cfa0':'#69808e')+label(x,h-9,i+1,4.5))+LED(441,13)+LED(441,27);break
 case 'brandPAamp': s=mesh(27,8,166,h-16)+mesh(293,8,165,h-16)+label(241,15,'DIGITAL PA',9)+label(241,30,p.count+' W',8)+rep(5,i=>LED(212+i*14,44,i===4?'#d7b45d':'#71d9a0'))+button(232,58,18,16);break
 case 'brandPAmatrix': s=tag('DIGITAL MATRIX',72,14)+screen(35,27,102,h-42,'16 × 8')+rep(2,j=>row(8,163,406,(x,i)=>button(x-9,20+j*30,18,14,i%4===j?'#579e9c':'#647383')+LED(x,16+j*30)))+knob(441,m,12);break
 case 'brandPower': s=rect(25,10,432,h-20,'#37414b',3)+screen(84,35,98,36,'220 V','#f27767')+screen(84,77,98,30,'2.4 A','#f27767')+row(3,233,371,(x,i)=>bank(x-21,30,42,76)+button(x-12,52,24,22,i===0?'#608ca1':'#69817e')+LED(x,86)+label(x,98,i+1,8))+button(40,57,25,24)+knob(430,m,13);break
 case 'brandAJA': s=label(55,m,'FS4',11)+screen(83,8,150,h-16,'4K  59.94')+rep(2,j=>row(5,253,333,(x,i)=>button(x-6,6+j*16,12,10,i===0?'#83acac':'#71808a')))+knob(363,m,9)+knob(397,m,9)+rep(3,i=>LED(443,11+i*10));break
 case 'brandHead': {
  if(p.model==='OmniHub 6RFX-02')s=mesh(27,6,91,h-12)+row(2,142,178,(x)=>rj(x-10,m-6,20,14))+row(2,214,244,(x)=>jack(x,m,8))+row(14,274,438,(x,i)=>LED(x,m,i%3?'#6cd9a5':'#d9b15f'))
  else s=mesh(27,8,91,h-16)+screen(137,8,111,h-16,'DMP900')+rep(2,j=>row(5,278,366,(x,i)=>button(x-6,7+j*16,12,10)))+mesh(391,8,64,h-16)
  break
 }
 case 'brandEncoder': s=label(58,12,'DRAKE',9)+screen(107,8,150,h-16,'QAM  LOCK')+row(5,289,390,(x,i)=>button(x-7,m-5,14,10,i===2?'#5799a2':'#7d8b94'))+LED(434,m)+LED(450,m);break
 case 'brandIntercom': s=rect(24,7,434,h-14,'#141d27',3)+rep(6,i=>{const x=28+i*65;return bank(x,12,60,h-24)+label(x+30,21,i<2?'CPU':'I/O '+(i-1),7)+rep(6,j=>LED(x+12,35+j*12,j===0?'#e0ad59':'#71d7a2'))+rect(x+27,32,7,h-50,'#71808b',2)})+mesh(423,12,30,h-24);break

 case 'matrixSize': {
   const rows=p.u===1?1:p.u===4?4:8, tall=p.u>1
   if(!tall){
    s=screen(31,8,100,h-16,'8 × 8')+tag('MATRIX',171,9)+row(12,161,420,(x,i)=>button(x-7,m-5,14,10,i%4===0?'#4ca895':'#526779')+LED(x,m+10))+knob(445,m,7)
   }else{
    const top=14,hh=h-28,gap=4,rh=(hh-gap*(rows-1))/rows
    s=bank(28,top,130,hh)+screen(41,top+15,104,Math.min(52,hh*.25),p.u===4?'32 × 32':'64 × 64')
    s+=row(3,58,132,(x,i)=>button(x-8,top+Math.min(76,hh*.37),16,12,i===0?'#4f9f8f':'#668193'))
    s+=knob(93,top+hh*.70,13)+label(93,h-22,'VIDEO MATRIX',8)
    s+=rep(rows,j=>{const y=top+j*(rh+gap);return bank(166,y,270,rh)+label(184,y+rh/2,j+1,7)+row(12,205,420,(x,i)=>button(x-6,y+rh/2-4,12,8,(i+j)%5===0?'#4da9a0':'#465b70')+LED(x,y+rh/2+7,(i+j)%5===0?'#83e6b2':'#607789'))})
    s+=rep(3,i=>LED(447,m-12+i*12))
   }
   break
 }
 case 'bcScreen': {
  const names={'bc-encoder-mod':'ENCODER MOD','bc-8vsb':'8VSB MOD','bc-qam':'QAM MOD','bc-remod-hd':'HD REMOD','bc-remod-uhd':'UHD REMOD','bc-digital':'DIGITAL PROC','bc-demod':'DEMOD','bc-fm':'FM / DMB','bc-sat':'SATELLITE RX','bc-caption':'CG / TITLE'}
  const readout={'bc-encoder-mod':'HDMI > RF','bc-8vsb':'CH 23  8VSB','bc-qam':'256 QAM','bc-remod-hd':'HD  1080i','bc-remod-uhd':'UHD 2160p','bc-digital':'SIGNAL LOCK','bc-demod':'RF > TS','bc-fm':'FM  88.1 MHz','bc-sat':'DVB-S2 LOCK','bc-caption':'TITLE READY'}
  s=tag(names[type],77,9)+LED(43,m+4)+label(67,m+4,'POWER',6)+screen(132,7,145,h-14,readout[type],type==='bc-qam'?'#e3d09a':'#a0e5ed')+row(5,304,391,(x,i)=>button(x-7,m-5,14,10,i===2?'#528e9c':'#7d8d9b'))+knob(431,m,9)
  break
 }
 case 'bcModules': {
  const cols=n,ww=420/cols
  s=label(241,11,type==='bc-headend'?'DIGITAL HEADEND':'MULTI CHANNEL ENCODER',8)+rep(cols,i=>{const x=31+i*ww;return bank(x,19,ww-4,h-27)+label(x+(ww-4)/2,26,String(i+1).padStart(2,'0'),7)+screen(x+5,34,ww-14,Math.min(27,h*.25),'LOCK')+rep(3,j=>LED(x+ww/2-9+j*9,h-17,j===2?'#dfb76a':'#76d9a5'))})
  break
 }
 case 'bcRF': s=tag(type==='bc-rf-combiner'?'RF COMBINER':'RF DIVIDER',63)+row(n,122,434,(x,i)=>jack(x,m+2,8)+circ(x,m+2,2.2,'#cdb077')+label(x,h-6,i+1,5.5));break
 case 'bcPorts': s=tag(type==='bc-ts'?'TS MUX':type==='bc-asi'?'ASI / IP':type==='bc-da'?'SDI DA':'SYNC GEN',66)+screen(115,8,83,h-16,'LOCK')+row(n,224,424,(x,i)=>jack(x,m,7)+circ(x,m,2,'#bda46f')+LED(x,8))+LED(447,m);break
 case 'bcAmp': s=tag('CATV HEAD AMP',78)+mesh(126,6,90,h-12)+knob(255,m,10)+knob(300,m,10)+jack(363,m,8)+jack(403,m,8)+LED(445,m);break
 case 'bcSpectrum': s=screen(32,11,275,h-22)+rep(24,i=>rect(40+i*10,h-16-(8+(i*13%30)+(i===9?16:0)),7,8+(i*13%30)+(i===9?16:0),'#64b9a1',1))+label(170,18,'RF SPECTRUM',8,'#c5e5e5')+keypad(333,19,4,3)+knob(433,m,13);break
 case 'amp': s=grill(25,8,100,h-16)+grill(361,8,96,h-16)+tag('POWER AMP',240,13)+row(n,145,339,(x,i)=>knob(x,m+5,n===8?7:12)+label(x,m-15,i+1,7)+LED(x,m+22));break
 case 'rf': s=tag(n===1?'RF TX':'RF RX',44)+rep(n,i=>{const x=73+i*(n===1?0:179);return screen(x,m-10,n===1?130:105,20,i?'624.500':'615.200','#96ddff')+knob(x+(n===1?150:124),m,7)+lights(x+4,h-7,3)})+jack(441,m,8);break
 case 'antenna': s=tag('RF DIST',51)+row(n,115,370,(x,i)=>jack(x,m,8)+label(x,h-7,i+1,6)+LED(x+12,m-7))+button(420,m-6,18,13);break
 case 'knobs': s=tag('MIXER',45)+row(n,85,380,(x,i)=>knob(x,m+2,Math.min(10,m-5))+label(x,8,i+1,6))+knob(433,m,Math.min(12,m-5))+LED(452,m-7);break
 case 'digitalMixer': s=screen(31,18,125,h-36,'DIGITAL MIX')+row(8,182,434,(x,i)=>line(x,24,x,h-18,'#778592',3)+button(x-7,33+(i%4)*13,14,8,'#b5c5d4')+LED(x,h-10))+rep(8,i=>knob(182+i*36,13,5));break
 case 'matrix': s=screen(36,9,84,h-18,'MATRIX')+row(n,145,400,(x,i)=>button(x-8,m-5,16,10,i===2?'#429f88':'#516372')+label(x,h-6,i+1,6))+lights(421,10,3);break
 case 'eq': s=tag('EQ',45,16)+row(n,81,443,(x,i)=>line(x,17,x,h-15,'#87939e',1.5)+button(x-3,24+(i%6)*5,6,8,'#c3c9d0'))+line(80,m,445,m,'#59687a',.5);break
 case 'meter': s=tag('DYNAMICS',54)+row(n,132,401,(x,i)=>knob(x-15,m+1,7)+rep(6,j=>rect(x+j*5,m-9,3,12,j<3?'#63c7a3':j<5?'#dabb62':'#d26964'))+label(x+6,h-6,i+1,6));break
 case 'xlr': {const rows=n>8?2:1,cols=Math.ceil(n/rows),rr=rows===2?11:9;s=tag('AUDIO I/O',55)+rep(rows,j=>row(cols,100,437,(x,i)=>xlr(x,rows===1?m:25+j*34,rr)+label(x,rows===1?h-6:10+j*34,j*cols+i+1,6)));break}
 case 'patchAudio': s=rep(2,j=>row(n,36,447,(x,i)=>jack(x,12+j*17,5)+label(x,4+j*17,i+1,4.5)));break
 case 'media': s=tag('MEDIA PLAYER',69)+rect(120,m-4,125,5,'#090f15',2)+screen(264,9,93,h-18,'TRACK 01')+button(377,m-5,13,10)+button(397,m-5,13,10)+rj(431,m-5,14,10);break
 case 'dante': s=tag('AUDIO NETWORK',76)+screen(140,9,110,h-18,'48kHz SYNC')+row(n,277,415,(x,i)=>rj(x-8,m-5,16,12)+LED(x,m-10))+lights(431,m+7,3);break
 case 'hdmi': s=tag('HDMI DA',55)+row(n,100,370,(x,i)=>button(x-10,m-5,20,10,'#111922')+rect(x-7,m-3,14,2,'#bac8d2')+label(x,h-7,i+1,6))+lights(410,m,5);break
 case 'bnc': {const rows=h>50?2:1;s=rep(rows,j=>row(n,34,447,(x,i)=>jack(x,rows===1?m:25+j*35,rows===1?7:9)+circ(x,rows===1?m:25+j*35,1.8,'#bba66e')+label(x,rows===1?h-6:9+j*35,i+1,5.5)));break}
 case 'multiview': s=tag('MULTIVIEW',49)+screen(90,6,160,h-12)+rep(2,j=>rep(2,i=>rect(94+i*76,9+j*12,72,10,['#406c82','#3d8e81','#826c57','#52677e'][i+j*2],1)))+keypad(280,10,6,2)+knob(439,m,8);break
 case 'display': s=tag('SCALER',50)+screen(100,9,140,h-18,'1080p60','#a8e2ff')+keypad(265,10,6,2)+knob(414,m,10)+LED(444,m);break
 case 'ledWall': s=screen(32,9,105,h-18,'LED WALL')+knob(165,m,11)+row(n,212,371,(x,i)=>rj(x,m-7,22,15)+label(x+11,h-6,i+1,6)+LED(x+11,9))+button(415,m-6,18,12);break
 case 'avip': s=tag('AV OVER IP',60)+rep(n,i=>{const x=105+i*84;return bank(x,7,76,h-14)+rj(x+9,m-5,19,13)+LED(x+35,m)+label(x+54,m,i+1,8)}) ;break
 case 'record': s=tag('REC / STREAM',62)+screen(113,7,140,h-14,'00:12:34','#f2a494')+row(n,282,380,(x,i)=>button(x-8,m-6,16,12,i===0?'#b85f5c':'#8b9ca9'))+rj(429,m-6,18,12);break
 case 'dualScreen': s=rep(2,i=>{const x=28+i*216;return screen(x,12,200,h-24)+rect(x+4,16,192,h-32,i?'#365766':'#344b6d',1)+label(x+100,m,i?'PREVIEW':'PROGRAM',15,'#96b5c8')+LED(x+187,h-7)});break
 case 'rj': case 'poe': case 'rjPatch': {const rows=n>24?2:1,cols=Math.ceil(n/rows),x1=p.style==='rjPatch'?32:66,step=(405-x1)/Math.max(1,cols-1);s=(p.style==='rjPatch'?'':tag(p.style==='poe'?'PoE':'NET',41))+rep(rows,j=>rep(cols,i=>{const x=x1+i*step,y=rows===2?7+j*15:m-5;return rj(x,y,Math.min(13,step-1),11)+(p.style==='rjPatch'?label(x+5,h-5,i+1,5):LED(x+5,y-2,p.style==='poe'?'#e2c06c':'#71d8ac'))}))+ (p.style==='rjPatch'?'':rj(429,m-5,14,11)+rj(446,m-5,12,11));break}
 case 'sfp': s=tag('SFP+',43)+row(n,78,418,(x,i)=>rect(x-11,m-8,23,16,'#8293a3',1)+rect(x-8,m-5,17,10,'#141b22')+line(x-9,m+6,x+9,m+6,'#b6c3d0')+LED(x,8));break
 case 'router': s=tag('GATEWAY',54)+screen(103,10,75,h-20,'ONLINE')+row(n,200,425,(x,i)=>rj(x-7,m-5,14,12)+LED(x,9)+label(x,h-6,i?'LAN':'WAN',5));break
 case 'fiber': s=tag('FDF / ODF',60)+row(n,120,435,(x,i)=>rect(x-10,m-8,20,16,'#3e808f',1)+rect(x-7,m-5,5,9,'#bcd5dd',1)+rect(x+2,m-5,5,9,'#bcd5dd',1)+label(x,h-6,i+1,5.5));break
 case 'server': {const rows=h>50?2:1,cols=n/rows,bay=Math.min(56,382/cols-3);s=rep(rows,j=>row(cols,32,414-bay,(x,i)=>{const y=rows===2?6+j*39:6,hh=rows===2?33:h-12;return bank(x,y,bay,hh)+grill(x+4,y+3,bay-20,hh-6)+button(x+bay-13,y+5,9,hh-12,'#4a5661')+LED(x+bay-8,y+hh-4)}))+button(438,m-6,13,12)+LED(452,m-8);break}
 case 'ups': s=grill(27,9,131,h-18)+grill(322,9,133,h-18)+screen(181,12,115,Math.min(39,h-32),'UPS  230V','#a9ecd6')+rep(3,i=>button(192+i*34,h-24,22,12))+LED(312,m);break
 case 'outlet': s=tag('PDU',42)+row(n,84,435,(x,i)=>circ(x,m,12,'#0b1018')+circ(x,m,10,'#283541')+circ(x-4,m-1,2.1,'#05080b')+circ(x+4,m-1,2.1,'#05080b')+rect(x-2,m+5,4,2,'#767f87')+label(x,h-5,i+1,5));break
 case 'powerMeter': s=tag('POWER METER',67)+screen(130,8,87,h-16,'220 V','#fc7268')+screen(232,8,85,h-16,'2.4 A','#fc7268')+screen(332,8,78,h-16,'528 W','#fc7268')+LED(438,m);break
 case 'conditioner': s=tag('POWER CONDITIONER',96)+screen(171,8,97,h-16,'230 V','#b0e2d4')+row(5,300,413,(x,i)=>LED(x,m,i===4?'#e0ae62':'#78d9a3'))+button(438,m-7,12,14);break
 case 'dc': s=screen(36,15,140,h-30,'24.0 V  5.0 A','#b7e5a7')+row(n,218,314,(x,i)=>knob(x,m,14)+label(x,13,i?'CURRENT':'VOLTAGE',7))+jack(398,m,11)+jack(433,m,11)+circ(398,m,5,'#c85e58');break
 case 'battery': s=grill(34,9,120,h-18)+tag('BATTERY PACK',241,m-6)+label(241,m+9,'DC BACKUP',8)+grill(327,9,120,h-18)+LED(300,m);break
 case 'paDisplay': case 'emergency': {const alarm=p.style==='emergency';s=tag(alarm?'EMERGENCY':'DIGITAL PA',80,12)+screen(33,25,135,h-38,alarm?'VOICE ALARM':'SYSTEM READY',alarm?'#ffb4a6':'#a6e5cf')+row(n,189,388,(x,i)=>button(x-9,m-6,18,13,alarm&&i===0?'#bd514e':'#667f91')+LED(x,m-14,i===0&&alarm?'#ef726b':'#79d9a0')+label(x,m+16,i+1,7))+button(423,m-13,25,26,alarm?'#b94c48':'#72879c');break}
 case 'zones': s=tag('ZONE SELECT',65,9)+row(n,113,422,(x,i)=>button(x-8,m-6,16,12,i%4===0?'#579080':'#6b7888')+label(x,h-7,i+1,6)+LED(x,m-12))+button(440,m-6,12,12);break
 case 'paAmp': s=grill(26,8,148,h-16)+grill(309,8,148,h-16)+tag('PA 100V AMP',241,14)+knob(241,m+5,15)+rep(5,i=>LED(212+i*14,h-12,i===4?'#d4ab67':'#71d69e'));break
 case 'chime': s=tag('MESSAGE / CHIME',80)+screen(151,9,100,h-18,'MSG 01')+row(n,275,425,(x,i)=>button(x-8,m-5,16,10)+label(x,h-6,i+1,6));break
 case 'speaker': s=grill(31,9,171,h-18)+tag('PA MONITOR',257,15)+knob(255,m+5,12)+grill(319,9,134,h-18)+LED(290,m-7);break
 case 'relay': case 'supervise': s=tag(p.style==='relay'?'RELAY':'LINE MONITOR',61)+row(n,114,440,(x,i)=>bank(x-10,8,21,h-16)+LED(x,13,i%5===0?'#e1b761':'#75d7a2')+button(x-6,m,12,7)+label(x,h-6,i+1,5.5));break
 case 'fan': s=row(n,85,397,(x,i)=>{const r=m-5;return circ(x,m,r,'#0a1018')+rep(6,j=>`<path transform="rotate(${j*60} ${x} ${m})" d="M${x} ${m} Q${x+r*.2} ${m-r} ${x+r*.7} ${m-r*.5} Q${x+r*.7} ${m-r*.05} ${x} ${m}" fill="#586674"/>`)+circ(x,m,4,'#a0aab5')+circ(x,m,2,'#35414c')});break
 case 'vent': s=grill(27,7,428,h-14);break
 case 'brush': s=rect(27,7,428,h-14,'#080e16',2)+rep(110,i=>line(29+i*3.85,9,30+i*3.85,h-9,i%3?'#29333b':'#535b63',1.5));break
 case 'cable': s=bank(27,7,428,h-14)+row(n,66,416,(x,i)=>rect(x-22,8,44,h-16,'#687780',3)+rect(x-17,12,34,h-24,'#0a1119',2));break
 case 'drawer': s=bank(27,8,428,h-16)+boxHandle();break
 case 'shelf': s=rect(28,h-12,426,8,'#53606b')+rect(28,6,24,h-12,'#333f4b')+rect(430,6,24,h-12,'#333f4b');break
 case 'kvm': s=tag('KVM',45)+row(n,92,375,(x,i)=>button(x-9,m-6,18,12)+LED(x,9)+label(x,h-6,i+1,6))+rj(425,m-5,18,11);break
 case 'temp': s=tag('ENV MONITOR',68)+screen(135,8,130,h-16,'24.8 C','#a5e9d3')+screen(281,8,119,h-16,'RH 48%','#a5e9d3')+lights(419,m,4);break
 case 'pc': s=grill(31,8,151,h-16)+rect(202,13,89,h-26,'#303d4b',3)+rect(219,22,58,5,'#10151c',1)+rep(2,i=>rj(220+i*31,m+5,21,12))+grill(310,8,104,h-16)+button(430,m-8,17,16)+LED(450,m);break
 }
 function boxHandle(){return rect(185,m-10,112,20,'#111923',4)+rect(195,m-5,92,10,'#667481',3)+jack(430,m,7)}
 return body+s
}
