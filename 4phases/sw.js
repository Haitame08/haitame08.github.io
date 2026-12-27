// À chaque mise en ligne, changer V : tous les fichiers sont repris d'un bloc, puis l'appli se recharge quand rien n'est en cours de saisie.
const V='4phases-2026-12-27b',F=['./','style.css','moteur.js','fiches.js','blocs.js','app.js','manifest.webmanifest','police/gabarito.woff2','police/nunito.woff2','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k.startsWith('4phases-'))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),s=self.registration.scope;if(e.request.method!=='GET'||!u.href.startsWith(s)||u.pathname.endsWith('.ics'))return;
e.respondWith(caches.open(V).then(async c=>await c.match(e.request.mode==='navigate'?s:u.origin+u.pathname)||fetch(e.request)))});
