/* Lentera Pertiwi service worker: network-first (selalu dapat versi terbaru), fallback cache saat offline */
const CACHE='lentera-v5';/* paketB3: paksa buang cache musik lama */
const ASSETS=['./','./index.html','./paketb.js','./manifest.json','./icon-192.png','./icon-512.png','./assets-opt/hero-boat.glb','./assets-opt/guardian-kala.glb','./assets-opt/gate-candi.glb','./lib/three.module.js','./lib/three.core.js','./lib/loaders/GLTFLoader.js','./lib/utils/BufferGeometryUtils.js','./lib/utils/SkeletonUtils.js','./lib/libs/meshopt_decoder.module.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{}).then(()=>self.skipWaiting())); /* QA fix: SW syntax error, PWA never registered */});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin)return;
  const noStore=/\/(index\.html|sw\.js)?(\?.*)?$/.test(url.pathname+url.search)||url.pathname.endsWith('/');
  e.respondWith(fetch(e.request,noStore?{cache:'no-store'}:undefined).then(resp=>{/* html selalu dari server, bukan HTTP cache 10 menit GitHub Pages */
    if(resp&&resp.status===200){const cl=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,cl));}
    return resp;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
