const C='4thewin-gh-13',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k.startsWith('4thewin-gh'))await caches.delete(k);await self.clients.claim()})()));
// photos des marques : gardées dans le cache du téléphone, pour la salle sans réseau
const PN='pho-4tw-2',PH=['webapi-prod.technogym.com','gym80.de','www.lifefitness.com','assets.jhtbrand.co','i.ytimg.com','images.openfoodfacts.org'];
async function photo(q){const c=await caches.open(PN),h=await c.match(q.url);if(h)return h;const r=await fetch(q);if(r.ok||r.type==='opaque'){await c.put(q.url,r.clone()).catch(()=>{});const k=await c.keys();if(k.length>260)for(const x of k.slice(0,40))await c.delete(x)}return r}
self.addEventListener('message',e=>{const u=e.data&&e.data.rm;if(typeof u==='string')e.waitUntil(caches.open(PN).then(c=>c.delete(u)))});
const keep=(n,k,req)=>caches.open(n).then(async c=>{const h=await c.match(k);if(h)return h;const r=await fetch(req);if(r.ok&&/image|script|wasm/.test(r.headers.get('content-type')))c.put(k,r.clone());return r});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),nav=e.request.mode==='navigate',root=new URL('./',self.registration.scope).href;if(e.request.method!=='GET')return;
if(PH.includes(u.hostname)&&e.request.destination==='image'){e.respondWith(photo(e.request));return}
if(u.origin!==location.origin||u.pathname.endsWith('/version.txt'))return;
if(/\/(img|zx)\//.test(u.pathname)){e.respondWith(keep('img-4tw-1',u.origin+u.pathname,e.request));return}
e.respondWith(fetch(e.request,nav?{cache:'no-cache'}:undefined).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(nav?root:e.request,k))}return r}).catch(()=>caches.match(nav?root:e.request).then(r=>r||Response.error())))});