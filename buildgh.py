# version sans Netlify : chemins relatifs, photos prises directement chez Wikimedia, marche dans un sous-dossier
import shutil
from pathlib import Path
R=Path('/home/claude/ftw');A=R/'4thewin';O=R/'gh/4thewin';shutil.rmtree(R/'gh',ignore_errors=True)
shutil.copytree(A,O,ignore=shutil.ignore_patterns('.netlify','netlify.toml','_redirects'))
h=(O/'index.html').read_text()
def r(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
r("const IB=location.protocol==='file:'?'img/':'/img/'","const IB='img/'")
r("register('/sw.js')","register('sw.js')")
# aperçu dans les messages, numéro de version pour les mises à jour automatiques
U='https://haitame08.github.io/'
r('<link rel="manifest"',f'<meta property="og:title" content="4THEWIN"><meta property="og:description" content="Ton carnet de muscu et de repas. Gratuit, sans compte."><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:image" content="{U}apercu.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="fr_FR"><meta name="twitter:card" content="summary_large_image"><link rel="manifest"')
import hashlib,datetime
# écran de lancement, à la taille de chaque iPhone
from PIL import Image,ImageDraw
(O/'lancement').mkdir(exist_ok=True);ic=Image.open(R/'icone-512.png').convert('RGB');L=[]
for w,hh,d in [(320,568,2),(375,667,2),(414,736,3),(375,812,3),(414,896,2),(414,896,3),(390,844,3),(393,852,3),(402,874,3),(420,912,3),(428,926,3),(430,932,3),(440,956,3)]:
    W,H=w*d,hh*d;z=96*d;im=Image.new('RGB',(W,H),(18,19,23));m=Image.new('L',(z,z),0);ImageDraw.Draw(m).rounded_rectangle((0,0,z-1,z-1),z*.23,fill=255);im.paste(ic.resize((z,z),Image.LANCZOS),((W-z)//2,(H-z)//2),m);n=f'{W}x{H}.png';im.quantize(64).save(O/'lancement'/n);L.append(f'<link rel="apple-touch-startup-image" media="(device-width:{w}px) and (device-height:{hh}px) and (-webkit-device-pixel-ratio:{d}) and (orientation:portrait)" href="lancement/{n}">')
r('<link rel="apple-touch-icon"',''.join(L)+'<link rel="apple-touch-icon"')
V=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1))).strftime('%d/%m/%Y')+' '+hashlib.sha1(h.encode()).hexdigest()[:8]
# invitation : empreinte du code et code QR chiffré par ce code
import base64,json,os,segno
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
CODE=json.loads((R/'invitation.json').read_text())['code'];F0=R/'invitation-build.json'
if not F0.exists():
    F0.write_text(json.dumps({k:base64.b64encode(os.urandom(n)).decode() for k,n in(('s',16),('qs',16),('qi',12))}))
Z=json.loads(F0.read_text());pb=lambda s:hashlib.pbkdf2_hmac('sha256',CODE.encode(),base64.b64decode(s),300000,32)
q=[list(x) for x in segno.make(U+'#i='+CODE[:5]+'-'+CODE[5:],error='m',micro=False).matrix];qn=len(q);bits=''.join('1' if v else '0' for x in q for v in x);bits+='0'*(-len(bits)%8);qb=bytes(int(bits[i:i+8],2) for i in range(0,len(bits),8))
r('__IVS__',Z['s']);r('__IVH__',base64.b64encode(pb(Z['s'])).decode());r('__IVQ__',json.dumps({'n':qn,'s':Z['qs'],'i':Z['qi'],'d':base64.b64encode(AESGCM(pb(Z['qs'])).encrypt(base64.b64decode(Z['qi']),qb,None)).decode()}))
assert CODE not in h
r('__VER__',V);(O/'version.txt').write_text(V);shutil.copy(R/'apercu.png',O)
(O/'zx').mkdir(exist_ok=True);N=R/'npm/node_modules/zxing-wasm'
shutil.copy(N/'dist/iife/reader/index.js',O/'zx/zxing.js');shutil.copy(N/'dist/reader/zxing_reader.wasm',O/'zx/zxing_reader.wasm');shutil.copy(N/'LICENSE',O/'zx/LICENSE-zxing-wasm.txt')
# la page n'accepte que son propre script, et ne parle qu'à ces adresses
import re
js=re.search(r'<script>(.*)</script>',h,re.S).group(1);sh=base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()
CSP="default-src 'none'; script-src 'self' 'sha256-"+sh+"' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; font-src data:; img-src 'self' data: blob: https://webapi-prod.technogym.com https://gym80.de https://www.lifefitness.com https://assets.jhtbrand.co https://i.ytimg.com https://images.openfoodfacts.org; media-src 'self' blob:; connect-src 'self' https://api.open-meteo.com https://geocoding-api.open-meteo.com https://api.met.no https://world.openfoodfacts.org; frame-src https://www.youtube-nocookie.com; worker-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'"
r('<meta charset="utf-8">','<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+CSP+'"><meta name="robots" content="noindex,nofollow,noarchive">')
(O/'index.html').write_text(h)
(O/'sw.js').write_text("""const C='4thewin-gh-13',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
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
if(/\\/(img|zx)\\//.test(u.pathname)){e.respondWith(keep('img-4tw-1',u.origin+u.pathname,e.request));return}
e.respondWith(fetch(e.request,nav?{cache:'no-cache'}:undefined).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(nav?root:e.request,k))}return r}).catch(()=>caches.match(nav?root:e.request).then(r=>r||Response.error())))});""")
(O/'.nojekyll').write_text('')
print('ok',len(h)//1024,'Ko', 'netlify' in h)
