const base=new URL('./',self.location.href).pathname
const prefix='av-rack@'+base+'|'
const version=prefix+'mobile-29'
const at=p=>base+p.slice(1)
const shell = ['/', '/optical.js','/desk.js','/app.webmanifest','/rack-192.png','/rack-512.png','/rack-maskable.png',
  '/install.js','/studio.js','/model.js','/project.js','/view.js','/catalog.js','/brands.js','/zoom.js','/equipment.js','/library.js','/studio.css','/about.html']
// Versioned entry resources prevent browsers mixing a newly deployed HTML file with old JS or CSS.
const revisioned=new Set(['/studio.js','/studio.css','/library.js','/equipment.js','/view.js','/catalog.js','/brands.js'])
const shellUrl=p=>at(p)+(revisioned.has(p)?'?v=29':'')
const cad = ['/reader.js','/dist/libredwg-web.js','/wasm/libredwg-web.js','/wasm/libredwg-web.wasm']
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(version)
  await cache.addAll(shell.map(url=>new Request(shellUrl(url),{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async()=>{
  const keys = await caches.keys()
  await Promise.all(keys.filter(k=>k.startsWith(prefix) && k!==version).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url)
  if(req.method!=='GET'||url.origin!==self.location.origin)return
  if(!url.pathname.startsWith(base))return
  const relative=url.pathname.slice(base.length)
  const path=relative==='index.html'?'/':'/'+relative
  if(!shell.includes(path)&&!cad.includes(path))return
  event.respondWith((async()=>{
    const cache=await caches.open(version)
    const cacheUrl=revisioned.has(path)?at(path)+url.search:at(path)
    const saved=await cache.match(cacheUrl)
    if(saved&&(cad.includes(path)||revisioned.has(path)&&url.search==='?v=29'))return saved
    try{
      const res=await fetch(req,{signal:AbortSignal.timeout(cad.includes(path)?55000:6000)})
      if(!res.ok||res.redirected)return saved||res
      if(!url.search||revisioned.has(path)&&url.search==='?v=29')await cache.put(cacheUrl,res.clone()).catch(()=>{})
      return res
    }catch{
      return saved||Response.error()
    }
  })())
})
