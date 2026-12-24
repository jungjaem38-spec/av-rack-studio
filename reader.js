// DWG is parsed in an isolated, short-lived worker. Never insert drawing markup into the page.
import {LibreDwg,Dwg_File_Type} from './dist/libredwg-web.js'
self.onmessage=async ({data})=>{
 let api,id
 try{
  api=await LibreDwg.create()
  id=api.dwg_read_data(data,Dwg_File_Type.DWG)
  if(!id)throw Error()
  const db=api.convert(id)
  if(db.entities.length>50000) throw Error()
  const svg=api.dwg_to_svg(db)
  const [, ,w,h]=svg.match(/viewBox="([^"]+)"/)[1].trim().split(/\s+/).map(Number)
  if(![w,h].every(n=>Number.isFinite(n)&&n>0)||svg.length>10000000)throw Error()
  const scale=({1:25.4,2:304.8,4:1,5:10,6:1000})[db.header.INSUNITS]||''
  self.postMessage({svg,w,h,scale})
 }catch{self.postMessage(null)}finally{if(id)api.dwg_free(id)}
}
