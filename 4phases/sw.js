// À chaque mise en ligne, changer V : tous les fichiers sont repris d'un bloc, puis l'appli se recharge quand rien n'est en cours de saisie.
importScripts('moteur.js','messages.js');
const V='4phases-2026-12-26e',F=['./','style.css','moteur.js','messages.js','fiches.js','app.js','manifest.webmanifest','police/gabarito.woff2','police/nunito.woff2','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k.startsWith('4phases-'))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),s=self.registration.scope;if(e.request.method!=='GET'||!u.href.startsWith(s)||u.pathname.endsWith('.ics'))return;
e.respondWith(caches.open(V).then(async c=>await c.match(e.request.mode==='navigate'?s:u.origin+u.pathname)||fetch(e.request)))});
/* Le serveur envoie un simple signal. Le message est écrit ici, à partir des notes gardées sur le téléphone. */
const lire=()=>new Promise((ok,no)=>{const o=indexedDB.open('4phases_data',1);o.onupgradeneeded=()=>{o.transaction.abort()};o.onerror=()=>no();o.onsuccess=()=>{const d=o.result,r=d.transaction('d').objectStore('d').get('now');r.onsuccess=()=>{d.close();ok(r.result)};r.onerror=()=>{d.close();no()}}});
self.addEventListener('push',e=>e.waitUntil((async()=>{let sg={t:'rappel'},st=null;try{sg=e.data.json()}catch{}
  try{st=JSON.parse(await Promise.race([lire(),new Promise((_,n)=>setTimeout(n,2500))]))}catch{}
  let m;try{m=message(sg,st,new Date)}catch{m=message(sg,null,new Date)}
  await self.registration.showNotification(m.t,{body:m.b,tag:'journee',icon:'icone-192.png',badge:'icone-192.png',lang:'fr',data:m.u||'not'})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=l.find(c=>c.url.startsWith(self.registration.scope));if(c){c.postMessage('noter');return c.focus()}return self.clients.openWindow('./#noter')})())});
