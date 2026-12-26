import asyncio,json
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();er=[];im=open('/tmp/yt.jpg','rb').read()
    def ok(n,v):print(('OK ' if v else 'KO ')+n)
    async def ctx(ua=IP,sa=False,w=390,h=844,seed=None):
      c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,user_agent=ua,has_touch=True,service_workers='block');await c.grant_permissions(['clipboard-read','clipboard-write'])
      async def rt(r):
        if 'geocoding' in r.request.url:await r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps({'results':[{'name':'Lyon','latitude':45.75,'longitude':4.85,'admin1':'Rhône','country':'France'}]}))
        elif 'open-meteo' in r.request.url:await r.abort()
        else:await r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg'})
      await c.route(lambda u:'localhost' not in u,rt)
      await c.add_init_script(('Object.defineProperty(navigator,"standalone",{get:()=>true});' if sa else '')+'delete Navigator.prototype.share;'+(f"if(!localStorage['4thewin_v2'])localStorage['4thewin_v2']={json.dumps(seed or json.dumps(dict(v=2,wel=0,iok=1,inv='AAAAAAAAAA',ses=[],loc=None)))};" if 1 else ''))
      g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));return g
    async def shot(g,n):await g.wait_for_timeout(250);await g.screenshot(path=f'/tmp/w_{n}.png',full_page=True)
    # celui qui partage : appli existante, sans réglage "wel", avec exercice perso, charge et note privées
    old=json.dumps({'v':2,'inv':'AAAAAAAAAA','nom':'Alex','ses':[],'cx':{'c99':['Presse "maison" <b>','qua',[],'machine','8-12',5,'',{'u':1,'v':[]}]}})
    g=await ctx(sa=True,seed=old);await g.goto(U);await g.wait_for_timeout(500)
    ok('ancien utilisateur : pas d’accueil, Grenoble gardé',await g.evaluate("D.wel===1&&D.loc.n==='Grenoble'&&!document.querySelector('.wel')&&D.nom==='Alex'"))
    await g.evaluate("D.prog[0].n='Pecs & <épaules>';D.prog[0].b[0].o={dim:{n:2,g:'6-9',w:99,t:'secret'}};D.prog[0].b.push({k:4,x:['c99~u'],r:0});D.pn='Le mien';save()")
    await g.get_by_role('button',name='Réglages').click();await shot(g,'regl');await g.get_by_role('button',name='Partager l’appli').click();await shot(g,'part')
    await g.get_by_role('button',name='Inviter avec mon programme').click();await g.wait_for_timeout(200);link=await g.evaluate("navigator.clipboard.readText()");print('longueur',len(link))
    ok('rien de privé',await g.evaluate("t=>{const s=d64(/[#&]p=(.*)$/.exec(t)[1]);return !/secret|99,|\"w\"|Alex/.test(s.replace('c99',''))}",link))
    url=link[link.index('http'):].replace('https://haitame08.github.io/',U)
    # le proche ouvre dans Safari
    h=await ctx();await h.goto(url);await h.wait_for_timeout(500);await shot(h,'inst');ok('écran d’installation',await h.locator('.stl li').count()==4);await h.locator('[data-a=cpprog]').click();cp=await h.evaluate("navigator.clipboard.readText()");ok('copie du programme','&p=' in cp)
    i2=await ctx(ua=IP.replace('Version/26.0','CriOS/140'));await i2.goto(U);await i2.wait_for_timeout(400);ok('hors Safari',await i2.locator('[data-a=cplink]').count()==1);await shot(i2,'chrome')
    # puis dans l'appli installée
    k=await ctx(sa=True);await k.goto(U);await k.wait_for_timeout(500);await shot(k,'bienv')
    await k.fill('#nom','Sam');await k.fill('#vil','Lyo');await k.wait_for_timeout(700);await k.locator('[data-a=vset]').first.click();await k.wait_for_timeout(200)
    ok('ville et prénom gardés',await k.evaluate("D.loc.n==='Lyon'&&D.nom==='Sam'&&!D.wel"))
    await k.get_by_role('button',name='Coller un programme').click();await k.fill('#rcv',cp);await shot(k,'coller');await k.locator('[data-a=rcvok]').click();await shot(k,'bienv2')
    await k.get_by_role('button',name='C’est parti').click();await shot(k,'debut')
    r=await k.evaluate("JSON.stringify([D.pn,D.prog.length,D.prog[0].n,D.prog[0].b[0],D.prog[0].b.at(-1).k,xn(D.prog[0].b.at(-1).x[0]),D.ry,D.wel])");print(r);r=json.loads(r)
    ok('programme reçu',r[0]=='Le mien' and r[1]==6 and r[2]=='Pecs & <épaules>' and r[3]['o']['dim']=={'n':2,'g':'6-9'} and 'maison' in r[5])
    await k.reload();await k.wait_for_timeout(400);ok('plus d’accueil ensuite',await k.locator('.wel').count()==0)
    # full body et programme vide
    for mode in 'fdv':
      q=await ctx(sa=True,w=320,h=568);await q.goto(U);await q.wait_for_timeout(400);await q.locator(f'[data-a=wp][data-k={mode}]').click();await q.get_by_role('button',name='C’est parti').click();await shot(q,'d'+mode)
      print(mode,await q.evaluate("[D.pn,D.prog.map(s=>mins(s.b)),document.documentElement.scrollWidth,Object.values(plan(8)).map(p=>p.pi)]"))
      if mode=='f':
        await q.evaluate("begin(0,'0','ok')");n=await q.evaluate("(()=>{let k=0;while(nxt(D.cur)&&k<99){D.cur.inp={w:20,r:9,i:null};log();k++}A.finish({});return[k,D.ses.length]})()");ok(f'séance full body {n}',n[1]==1)
    # reçu quand on a déjà l'appli
    await g.evaluate("t=>{location.hash='#p='+/[#&]p=(.*)$/.exec(t)[1]}",cp);await g.wait_for_timeout(300);await shot(g,'recu');n0=await g.evaluate("D.ses.length");await g.locator('[data-a=rcvu][data-n="1"]').click();ok('utiliser puis annuler',await g.evaluate("D.progs.length===1&&(A.undo(),D.progs.length===0)"))
    # liens abîmés ou piégés
    bad=await g.evaluate("""()=>{const mk=o=>'#p='+b64(JSON.stringify(o));const T=['','coucou','#p=AAAAAAAAAAAA',mk({v:2}),mk({v:1,s:[]}),mk({v:1,s:[['x','push','',[[90,[['__proto__',3],['constructor',3],['toString~2',3],[5,1],null]]]]]}),mk(null)];const r=T.map(unpack);
      const p=unpack(mk({v:1,n:'<img src=x onerror=alert(1)>',r:['j',99,[9,'a']],s:[['<script>','leg"onx','<i>',[[9e9,[['dim~99u',999,'99-1'],['zz"><img>',3,'1-5']]]]]],c:{'zz"><img>':['<img src=x onerror=boom()>','qua','machine','1-5',2,9]}}));return[r.every(x=>x===null),JSON.stringify(p&&[p.s[0].t,p.s[0].b,p.ry])]}""");print(bad);ok('liens piégés',bad[0])
    await g.evaluate("SHP=unpack('#p='+b64(JSON.stringify({v:1,n:'<img src=x onerror=boom()>',s:[['<img src=x onerror=boom()>','leg','<img src=x onerror=boom()>',[[90,[['z',3]]]]]],c:{z:['<img src=x onerror=boom()>','qua','machine','1-5',2,1]}})));A.rcvs()");await g.wait_for_timeout(200);await g.locator('[data-a=rcvu][data-n="1"]').click();await g.evaluate("V.t='prog';V.ed=0;render()");await g.wait_for_timeout(300);ok('pas de code injecté',not any('boom' in e for e in er))
    # tout effacer -> accueil
    await g.evaluate("V.ed=null;A.wipeok()");ok('tout effacer ramène à l’accueil',await g.locator('.wel').count()==1)
    # mise à jour automatique
    u=await ctx(sa=True,seed='{}');await u.goto(U);await u.wait_for_timeout(500);await u.route('**/version.txt',lambda r:r.fulfill(status=200,body='01/01/2030 abcdef'))
    await u.evaluate("window.__t=1;begin(0,'0','ok');UPT=0;upd()");await u.wait_for_timeout(500);ok('pas de rechargement en séance',await u.evaluate("window.__t===1"))
    await u.evaluate("D.cur=null;save();render();UPT=0;upd()");await u.wait_for_timeout(900);ok('mise à jour seule',await u.evaluate("window.__t===undefined"));await u.evaluate("window.__t=2;UPT=0;upd()");await u.wait_for_timeout(500);ok('une seule fois',await u.evaluate("window.__t===2"))
    print('erreurs',er);await b.close()
asyncio.run(main())
