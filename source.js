const getSource=document.getElementById('getSource')
getSource.onclick=async()=>{
 getSource.disabled=true
 const status=document.getElementById('sourceStatus')
 status.textContent='원본을 준비하고 있습니다.'
 try{
  const parts=await Promise.all([1,2].map(async i=>{
   const res=await fetch('./libredwg-source-'+i+'.bin')
   if(!res.ok)throw Error()
   return res.arrayBuffer()
  }))
  const archive=new Blob(parts,{type:'application/gzip'})
  if(archive.size!==27917985)throw Error()
  const a=document.createElement('a')
  a.href=URL.createObjectURL(archive);a.download='libredwg-web-0.10.0.tar.gz'
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  status.textContent=''
 }catch{status.textContent='다운로드할 수 없습니다. 인터넷 연결을 확인하세요.'}
 finally{getSource.disabled=false}
}