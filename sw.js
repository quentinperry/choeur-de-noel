// CACHE et FILES sont recalculés automatiquement à chaque déploiement (voir .github/workflows/pages.yml)
const CACHE='choeur-dev';
const FILES=['./','index.html','manifest.webmanifest'];
// Installation : tout est mis en cache pour fonctionner hors ligne (salle sans réseau)
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Page : réseau d'abord (mises à jour immédiates), cache si hors ligne.
// Images, icônes, polices : cache d'abord.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),h=url.hostname;
  // les enregistrements Dropbox passent directement par le réseau (pas de cache)
  if(h!==location.hostname&&!h.endsWith('gstatic.com')&&!h.endsWith('googleapis.com'))return;
  const isPage=e.request.mode==='navigate'||(h===location.hostname&&/\/(index\.html)?$/.test(url.pathname));
  if(isPage){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{
      if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c))}
      return res;
    }).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}
    return res;
  })));
});
