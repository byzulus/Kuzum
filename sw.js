// Çevrimiçiyken hep yeni sürümü alır; internet yoksa kayıtlı kopyayı açar.
const CACHE='apex-v3',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','three.module.min.js','RoomEnvironment.js','BufferGeometryUtils.js','peerjs.min.js'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
