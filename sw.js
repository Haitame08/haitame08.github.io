const C='4thewin-gh-1',P='pho-4tw-1',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('4thewin-gh'))await caches.delete(k);await self.clients.claim()})()));
const keep=(n,k,req)=>caches.open(n).then(async c=>{const h=await c.match(k);if(h)return h;const r=await fetch(req);if(r.ok&&/image/.test(r.headers.get('content-type')))c.put(k,r.clone());return r});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),nav=e.request.mode==='navigate',root=new URL('./',self.registration.scope).href;if(e.request.method!=='GET')return;
if(u.hostname==='upload.wikimedia.org'){e.respondWith(keep(P,u.origin+u.pathname,e.request));return}
if(u.origin!==location.origin)return;
if(u.pathname.includes('/img/')){e.respondWith(keep('img-4tw-1',u.origin+u.pathname,e.request));return}
e.respondWith(fetch(e.request,nav?{cache:'no-cache'}:undefined).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(nav?root:e.request,k))}return r}).catch(()=>caches.match(nav?root:e.request).then(r=>r||Response.error())))});