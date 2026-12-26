import base64,os,shutil,zipfile
from pathlib import Path
R=Path('/home/claude/ftw');S=R/'src';O=R/'4thewin';shutil.rmtree(O,ignore_errors=True);O.mkdir()
f=base64.b64encode((R/'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2').read_bytes()).decode()
css="@font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;font-display:block;unicode-range:U+0-D6,U+D8-FFFF;src:url(data:font/woff2;base64,"+f+") format('woff2')}\n"+(S/'app.css').read_text()
js=(S/'data.js').read_text()+(S/'app.js').read_text()
html=f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>4THEWIN</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="Carnet de musculation en supersets et suivi des repas">
<meta name="theme-color" content="#121317"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="4THEWIN">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icone-180.png"><link rel="icon" href="icone-192.png">
<style>{css}</style></head><body><div id="app"></div><div id="sheet"></div><div id="toast"></div><script>{js}</script></body></html>'''
(O/'index.html').write_text(html)
(O/'manifest.webmanifest').write_text('{"name":"4THEWIN","short_name":"4THEWIN","lang":"fr","start_url":"./","scope":"./","display":"standalone","orientation":"portrait","background_color":"#121317","theme_color":"#121317","icons":[{"src":"icone-192.png","sizes":"192x192","type":"image/png"},{"src":"icone-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icone-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}')
(O/'sw.js').write_text("""const C='4thewin-9',F=['/','/manifest.webmanifest','/icone-180.png','/icone-192.png','/icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// remplace l'ancienne application : on retire sa copie et on recharge l'écran ouvert
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=await caches.keys(),old=k.some(x=>x.startsWith('tamv-'));await Promise.all(k.filter(x=>x!==C&&/^(tamv-|4thewin)/.test(x)).map(x=>caches.delete(x)));await self.clients.claim();
if(old)for(const w of await self.clients.matchAll({type:'window'}))w.navigate('/').catch(()=>{})})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const nav=e.request.mode==='navigate';
if(u.pathname.startsWith('/img/')){e.respondWith(caches.open('img-4tw-1').then(async c=>{const h=await c.match(u.pathname);if(h)return h;const r=await fetch(e.request);if(r.ok&&/image/.test(r.headers.get('content-type')))c.put(u.pathname,r.clone());return r}));return}
if(u.pathname==='/.netlify/images'){e.respondWith(caches.open('pho-4tw-1').then(async c=>{const k=u.href.split('&_=')[0],h=await c.match(k);if(h)return h;const r=await fetch(e.request);if(r.ok&&/image/.test(r.headers.get('content-type')))c.put(k,r.clone());return r}));return}
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(nav?'/':e.request,k))}return r}).catch(()=>caches.match(nav?'/':e.request).then(r=>r||Response.error())))});""")
(O/'_redirects').write_text('/* /index.html 200\n')
(O/'netlify.toml').write_text('[build]\n  publish = "."\n  command = ""\n[images]\n  remote_images = ["https://upload[.]wikimedia[.]org/.*"]\n\n[[headers]]\n  for = "/sw.js"\n  [headers.values]\n    Cache-Control = "no-cache"\n[[headers]]\n  for = "/img/*"\n  [headers.values]\n    Cache-Control = "public, max-age=31536000"\n[[headers]]\n  for = "/manifest.webmanifest"\n  [headers.values]\n    Content-Type = "application/manifest+json"\n')
for n in(180,192,512):
    if (R/f'icone-{n}.png').exists(): shutil.copy(R/f'icone-{n}.png',O)
shutil.copytree(R/'img',O/'img');print(len(html)//1024,'Ko')

import re
T=R/'test';T.mkdir(exist_ok=True)
h=re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>','',html).replace('<title>4THEWIN</title>','<title>4THEWIN</title><meta name="claude:search" content="Carnet de musculation sur téléphone, en français, thème sombre avec des disques de couleur. On y suit des séances en supersets avec minuteur de repos, charge proposée, récupération par muscle, repas et courbes de progrès.">')
(T/'index.html').write_text(h)
