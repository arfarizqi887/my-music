const C='nfs-v1',SH=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SH)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nfs-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith((async()=>{const m=await caches.match(r,{ignoreSearch:true});
const f=fetch(r).then(n=>{if(n.ok){const cl=n.clone();caches.open(C).then(c=>c.put(r,cl))}return n}).catch(()=>null);
if(m){e.waitUntil(f);return m}return (await f)||caches.match('index.html')})())});
