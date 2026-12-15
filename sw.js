const version = "setlist-pages-v3-profile";
const shell = ['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./catalog.json','./vk-review.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(version).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('setlist-pages-')||k.startsWith('setlist-group-')) && k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e => {
  const r=e.request;
  if(r.method!=='GET'||!shell.some(x=>new URL(x,self.registration.scope).href===r.url)) return;
  e.respondWith(fetch(r).then(async response=>{
    if(response.ok){const cache=await caches.open(version);await cache.put(r,response.clone())}
    return response;
  }).catch(()=>caches.match(r)));
})

