import asyncio,json,datetime,time
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
def met():
  t0=datetime.datetime(2026,12,26,6);T=[]
  for i in range(60):
    T.append({'time':(t0+datetime.timedelta(hours=i)).strftime('%Y-%m-%dT%H:00:00Z'),'data':{'instant':{'details':{'air_temperature':2+i%5,'wind_speed':3}},'next_1_hours':{'summary':{'symbol_code':'lightrain' if 4<i<9 else 'partlycloudy_day'},'details':{'precipitation_amount':.5 if 4<i<9 else 0}}}})
  for i in range(60,220,6):T.append({'time':(t0+datetime.timedelta(hours=i)).strftime('%Y-%m-%dT%H:00:00Z'),'data':{'instant':{'details':{'air_temperature':1.0,'wind_speed':3}},'next_6_hours':{'summary':{'symbol_code':'snow'},'details':{'precipitation_amount':2}}}})
  return json.dumps({'properties':{'timeseries':T}})
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();er=[];im=open('/tmp/yt.jpg','rb').read()
    def ok(n,v,x=''):print(('OK ' if v else 'KO ')+n,x if not v else '')
    async def ctx(seed=None,metok=False,init=''):
      c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,user_agent=IP,has_touch=True,service_workers='block',timezone_id='Europe/Paris',locale='fr-FR')
      async def rt(r):
        u=r.request.url
        if 'met.no' in u and metok:await r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=met())
        elif 'open-meteo' in u or 'met.no' in u or 'openfoodfacts' in u:await r.abort()
        else:await r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg'})
      await c.route(lambda u:'localhost' not in u,rt)
      await c.add_init_script('Object.defineProperty(navigator,"standalone",{get:()=>true});'+init+(f"if(!localStorage['s0']){{localStorage['s0']=1;localStorage['4thewin_v2']={json.dumps(seed)}}};" if seed else ''))
      g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));return c,g
    async def shot(g,n):await g.wait_for_timeout(200);await g.screenshot(path=f'/tmp/x_{n}.png')
    # 1. données de l'ancienne version, puis séance
    old=json.dumps({'v':2,'nom':'Alex','wel':1,'loc':{'n':'Grenoble','la':45.19,'lo':5.72},'ses':[]})
    c,g=await ctx(old,metok=True)
    await g.clock.install(time=datetime.datetime(2026,12,26,9,0,tzinfo=datetime.timezone.utc));await g.goto(U);await g.clock.run_for(1500);await g.wait_for_timeout(500);await g.clock.run_for(600)
    ok('météo de secours',await g.evaluate("!!MT&&MT.src==='met'&&MT.d.length>=6"),await g.evaluate("JSON.stringify(MT).slice(0,300)"));await shot(g,'home');await g.locator('.wx').click();await shot(g,'meteo');await g.evaluate("closeS()")
    print('soleil',await g.evaluate("[sun(45.19,5.72,'2026-12-26'),sun(45.19,5.72,'2026-06-21')].map(s=>hm(s.up)+' '+hm(s.dn)).join(' / ')"))
    await g.locator('[data-a=start]').click();await g.locator('[data-a=_go]').click();await g.fill('#iw','60');await g.locator('[data-a=ok]').click();await g.evaluate("document.querySelector('[data-a=ok]')&&document.querySelector('[data-a=ok]').click()")
    ok('double appui ignoré',await g.evaluate("D.cur.b.flatMap(b=>b.s.flat()).length")==1);
    for i in range(5):
      await g.clock.run_for(1000)
      if await g.locator('#rest').count():break
      if not await g.locator('#iw').input_value():await g.fill('#iw','40')
      await g.locator('[data-a=ok]').click()
    await shot(g,'repos');await g.locator('.rcx').click();await g.fill('#nw','55');await g.fill('#nr','11');await g.locator('[data-a=edsetok]').click();ok('corriger pendant le repos',await g.evaluate("D.cur.b[D.cur.lst[0]].s[D.cur.lst[1]][D.cur.lst[2]].w===55&&!!document.querySelector('#rest')"))
    # série oubliée : fermeture pendant 9 h
    await g.locator('[data-a=rend]').click();await shot(g,'seance');await g.locator('[data-a=leave]').click();await g.clock.fast_forward(9*3600*1000);await g.evaluate("render()");await shot(g,'oubli');await g.get_by_role('button',name='L’enregistrer telle quelle').click();ok('durée réelle',await g.evaluate("D.ses[0].dur<10"),await g.evaluate("D.ses[0].dur"));await g.locator('[data-a=finok]').click()
    # corriger une séance terminée
    await g.locator('[data-a=seance]').click();await shot(g,'corr');n=await g.evaluate("D.ses[0].ex.length");await g.locator('.sx .pls').first.click();await g.fill('#nw','70');await g.fill('#nr','8');await g.locator('[data-a=sevok]').click();ok('série ajoutée',await g.evaluate("D.ses[0].ex[0].s.at(-1).w")==70)
    await g.get_by_role('button',name='Ajouter un exercice oublié').click();await g.locator("[data-a=pkd]").nth(40).click();await g.locator('[data-a=pk]').click();await g.fill('#nw','30');await g.fill('#nr','12');await g.locator('[data-a=sevok]').click();ok('exercice ajouté',await g.evaluate("D.ses[0].ex.length")==n+1)
    await g.locator('[data-a=sdat]').click();await g.fill('#sda','2026-12-24');await g.fill('#sdu','62');await g.locator('[data-a=sdatok]').click();ok('date changée',await g.evaluate("[D.ses[0].date,D.ses[0].dur,ds(new Date(D.ses[0].at))].join()")=='2026-12-24,62,2026-12-24')
    await g.locator('[data-a=sesdel]').click();await g.locator('[data-a=sesdelok]').click();ok('supprimée',await g.evaluate("D.ses.length")==0);await g.locator('[data-a=undo1]').click();ok('suppression annulée',await g.evaluate("D.ses.length")==1)
    # repas d'hier
    await g.evaluate("D.food[plus(tod(),-1)]=[{n:'Skyr nature',q:200,k:126,p:20,g:8,l:.4,m:0},{n:'Riz blanc cuit',q:200,k:260.33333333,p:5,g:56,l:.6,m:1}];save();V.t='food';render()");await shot(g,'food');await g.locator('[data-a=yest]').first.click();ok('repas d’hier',await g.evaluate("D.food[tod()].length")==1);await shot(g,'food2')
    # passage de minuit sur l'onglet Repas
    await g.clock.fast_forward(10*3600*1000);await g.clock.run_for(21000);await g.wait_for_timeout(300);ok('nouveau jour affiché tout seul',await g.locator('.li[data-a=editfood]').count()==0 and 'Aujourd' in await g.locator('h2').first.inner_text())
    # copies, effacement, restauration
    await g.evaluate("A.copies()");await g.wait_for_timeout(300);await shot(g,'copies');k=await g.locator('[data-a=cpuse]').count();ok('copies du jour',k>=2,k)
    await g.evaluate("closeS();D.ses=[];save()");await g.evaluate("A.copies()");await g.wait_for_timeout(300);await g.locator('[data-a=cpuse]').last.click();await g.wait_for_timeout(200);print(await g.locator('.sh').inner_text());await g.locator('[data-a=impok]').click()
    # pesée
    await g.evaluate("D.wt={'2026-12-20':78,'2026-12-24':87};save();A.weigh()");await shot(g,'pesee');await g.locator('[data-a=wtdel]').first.click();ok('pesée supprimée',await g.evaluate("Object.keys(D.wt).length")==1);await g.locator('[data-a=undo1]').click();ok('pesée remise',await g.evaluate("Object.keys(D.wt).length")==2)
    # photo dans la sauvegarde
    r=await g.evaluate("""async()=>{PHR['dcm']=new Uint8Array(20000).map((_,i)=>i*7).buffer;const x={...D,pho:phexp()},t=JSON.stringify(x,rnd);delete PHR.dcm;PK=JSON.parse(t);A.impok();await new Promise(r=>setTimeout(r,0));return[!!D.pho,t.length]}""");
    for i in range(10):await g.clock.run_for(50);await g.wait_for_timeout(50)
    ok('photo restaurée',await g.evaluate("PHR.dcm&&PHR.dcm.byteLength===20000&&!!PH.dcm&&new Uint8Array(PHR.dcm)[100]===700%256"),r)
    # 2. un an et demi d'usage, limite de stockage de l'iPhone
    lim="(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){let n=0;for(let i=0;i<this.length;i++){const q=this.key(i);if(q!==k)n+=q.length+this.getItem(q).length}if(n+k.length+String(v).length>2.6e6)throw new DOMException('x','QuotaExceededError');return o.call(this,k,v)}})();"
    c2,h=await ctx(old,init=lim);await h.goto(U);await h.wait_for_timeout(600)
    sz=await h.evaluate("""()=>{const E=D.prog;for(let k=1;k<540;k++){const d=plus(tod(),-k);if(k%3){const s=E[k%6];D.ses.push({id:k,date:d,at:pd(d).getTime()+18*36e5,es:60,pi:k%6,n:s.n,t:s.t,sid:s.id,dur:61.234567,ex:s.b.flatMap(b=>b.x).map(e=>({e,s:Array.from({length:4},(_,i)=>({w:40+((540-k)/20|0)*2.5,r:8+i%4,i:1}))})),pr:[]})}D.food[d]=Array.from({length:12},(_,i)=>({n:FOOD[(k+i)%300][0],q:150,k:123.45678901234,p:12.3456789012,g:22.3456789012,l:3.3456789012,m:i%4}));D.wt[d]=78.3}prs();const t0=performance.now();save();const t1=performance.now();render();const t2=performance.now();V.t='stats';render();const t3=performance.now();V.t='food';render();const t4=performance.now();V.t='home';return[JSON.stringify(D).length,JSON.stringify(D,rnd).length,...[t1-t0,t2-t1,t3-t2,t4-t3].map(Math.round),BIG]}""");print('un an et demi :',sz)
    # on grossit jusqu'à dépasser
    await h.evaluate("()=>{for(let k=0;k<2600;k++)D.food['2023-'+String(k)]=D.food[plus(tod(),-5)];D.nom='Gros';save()}");await h.wait_for_timeout(800);print('gros',await h.evaluate("[JSON.stringify(D,rnd).length,BIG,memOnly]"))
    await h.evaluate("D.nom='Apres';save()");await h.wait_for_timeout(400);await h.reload();await h.wait_for_timeout(1200);ok('rien de perdu au-delà de la limite',await h.evaluate("D.nom+D.ses.length+Object.keys(D.food).length+BIG"),await h.evaluate("D.nom+D.ses.length"));print(await h.evaluate("[D.nom,D.ses.length,Object.keys(D.food).length,BIG,memOnly]"))
    # 3. localStorage vidé par le téléphone
    c3,q=await ctx(old);await q.goto(U);await q.wait_for_timeout(500);await q.evaluate("D.nom='Garde';D.ses.push({id:1,date:tod(),at:NOW(),pi:0,n:'x',t:'push',dur:5,ex:[{e:'dcm',s:[{w:20,r:8}]}],pr:[]});save()");await q.wait_for_timeout(900);await q.evaluate("localStorage.removeItem('4thewin_v2')");await q.reload();await q.wait_for_timeout(900);ok('retrouvé après vidage',await q.evaluate("D.nom")=='Garde',await q.evaluate("D.nom"))
    await q.evaluate("A.wipeok()");await q.wait_for_timeout(900);await q.reload();await q.wait_for_timeout(900);ok('effacer efface vraiment',await q.locator('.wel').count()==1)
    print('erreurs',er);await b.close()
asyncio.run(main())
