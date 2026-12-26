import asyncio,json
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
AN='Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=user-gesture-required']);er=[];im=open('/tmp/mach.jpg','rb').read();hits=[]
    def ok(n,v,x=''):print(('OK ' if v else 'KO ')+n,x if not v else '')
    async def ctx(ua=IP,sw='block',route=True):
      c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,user_agent=ua,has_touch=True,is_mobile=True,service_workers=sw,accept_downloads=True,locale='fr-FR')
      async def rt(r):
        hits.append(r.request.url)
        if any(x in r.request.url for x in('meteo','met.no','openfood')):await r.abort()
        else:await r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg'})
      if route:await c.route(lambda u:'localhost' not in u,rt)
      await c.add_init_script("Object.defineProperty(navigator,'standalone',{get:()=>true});delete Navigator.prototype.share;delete Navigator.prototype.canShare;if(!localStorage.s0){localStorage.s0=1;localStorage['4thewin_v2']=JSON.stringify({v:2,wel:1,ses:[],loc:null})}")
      g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('console',lambda m:er.append(m.text[:200]) if 'Content Security' in m.text else None);await g.goto(U);await g.wait_for_timeout(500);return c,g
    async def shot(g,n):await g.wait_for_timeout(250);await g.screenshot(path=f'/tmp/n_{n}.png')
    c,g=await ctx()
    ok('nouveautés une fois',await g.locator('.nws').count()==1);await shot(g,'news');await g.locator('[data-a=newsok]').click();await g.reload();await g.wait_for_timeout(300);ok('puis plus',await g.locator('.nws').count()==0)
    # note de réglage + note de séance
    await g.evaluate("D.snd=2;save();begin(0,'0','ok')");await shot(g,'ses');await g.locator('.nto').click();await g.fill('#xnt','Siège cran 4 <b>');await g.locator('[data-a=exnok]').click();ok('note affichée','Siège cran 4 <b>' in await g.locator('.nto').inner_text())
    # machine prise
    await g.locator('[data-a=pris]').click();await shot(g,'pris');n=await g.locator('[data-a=prisok]').count();e0=await g.evaluate("D.cur.b[0].x[0]");await g.locator('[data-a=prisok]').first.click();e1=await g.evaluate("[D.cur.b[0].x[0],D.prog[0].b[0].x[0]]");ok('remplacée juste aujourd’hui',n>=3 and e1[0]!=e0 and e1[1]==e0,(n,e0,e1))
    await g.locator('[data-a=pris]').click();await g.locator('[data-a=prisgo]').first.click();ok('faire autre chose',await g.evaluate("nxt(D.cur).i")>0)
    # sonnerie
    for i in range(3):
      if await g.locator('#rest').count():break
      await g.evaluate("D.cur.inp={w:40,r:10,i:null};render(1)");await g.wait_for_timeout(700);await g.locator('[data-a=ok]').click()
    await g.wait_for_timeout(500);s=await g.evaluate("[!RA.paused,Math.round(RA.duration),D.cur.rest.tot,RA.currentTime>0]");ok('piste du repos',s[0] and abs(s[1]-s[2]-1)<=1 and s[3],s)
    await g.locator('[data-a=radd][data-n="15"]').click();await g.wait_for_timeout(300);ok('+15 s',await g.evaluate("RA.duration-D.cur.rest.tot")<2);await g.locator('[data-a=rend]').click();ok('reprise : silence',await g.evaluate("RA.paused"))
    pk=await g.evaluate("(async()=>{const a=new Int16Array(await wavr(3).arrayBuffer(),44);let m=0,n=0;for(let i=0;i<a.length;i++){if(i<23900)m=Math.max(m,Math.abs(a[i]));else n=Math.max(n,Math.abs(a[i]))}return[m,n,a.length/8000]})()");ok('silence puis sonnerie',pk[0]<=1 and pk[1]>9000,pk)
    await g.evaluate("D.cur.rest=null;finish();V.fin.note='Épaule un peu raide';save();A.finok()");await g.evaluate("D.cal[tod()]=0;D.ses[0].date=plus(tod(),-3);D.ses[0].at-=3*864e5;save();render()");await g.locator('[data-a=start]').click();ok('note de séance revenue','Épaule un peu raide' in await g.locator('.sh').inner_text());await shot(g,'depart')
    # tirer vers le bas
    s=await c.new_cdp_session(g);bx=await g.locator('.sh .hd').bounding_box();x,y=bx['x']+80,bx['y']+10
    async def drag(dist):
      await s.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
      for k in range(1,9):await s.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y+dist*k/8}]});await g.wait_for_timeout(35)
      await s.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});await g.wait_for_timeout(350)
    await drag(50);ok('petit geste : reste ouvert',await g.locator('.ov').count()==1);await drag(230);ok('tirer ferme',await g.locator('.ov').count()==0)
    # photos d'évolution
    await g.evaluate("A.tab({k:'stats'});A.stat({k:'corps'})");await g.set_input_files('[data-cph]','/tmp/mach.jpg');await g.wait_for_timeout(500);ok('photo ajoutée',await g.locator('.cpr img').count()==1)
    await g.evaluate("(async()=>{const v=CPB[tod()+'_f'];await cdb('readwrite',s=>s.put(v,'2026-10-02_f'));D.wt['2026-10-01']=80;D.wt[tod()]=78.5;save()})()");await g.reload();await g.wait_for_timeout(600);await g.evaluate("A.tab({k:'stats'});A.stat({k:'corps'})");ok('gardées',await g.locator('.cpr img').count()==2);await g.screenshot(path='/tmp/n_corps.png',full_page=True);await g.locator('[data-a=cpc]').click();await shot(g,'comp');ok('comparer',await g.locator('.cp2 img').count()==2);await g.evaluate("closeS()")
    j=await g.evaluate("JSON.stringify(bkall(),rnd)");ok('dans la sauvegarde','"corps":{' in j);await g.evaluate("A.wipeok()");await g.wait_for_timeout(400);ok('effacées aussi',await g.evaluate("(async()=>(await cdb('readonly',s=>s.getAllKeys())).length)()")==0);await g.evaluate("t=>importT(t)",j);await g.locator('[data-a=impok]').click();await g.wait_for_timeout(600);ok('restaurées avec la note',await g.evaluate("Object.keys(CP).length===2&&Object.values(D.nt)[0].startsWith('Siège')"))
    # tableaux
    await g.evaluate("D.ses[0].n='=HYPERLINK(1)';A.csv()");
    async with g.expect_download() as dl:await g.locator('[data-a=csv1]').click()
    t=open(await (await dl.value).path(),encoding='utf-8-sig').read();print(t[:330]);ok('csv',"'=HYPERLINK" in t and ';40;10;' in t)
    await g.evaluate("closeS();A.stat({k:'hist'})");await shot(g,'hist');await g.evaluate("A.settings()");await g.screenshot(path='/tmp/n_regl.png');await g.evaluate("errlog('essai');A.bug()");await g.fill('#bgt','Test');await g.evaluate("window.CT='';copyT=t=>{window.CT=t}") if 0 else None
    await g.context.grant_permissions(['clipboard-read','clipboard-write']);await g.locator('[data-a=bugok]').click();await g.wait_for_timeout(200);t=await g.evaluate("navigator.clipboard.readText()");print(t);await g.evaluate("closeS();A.tz()");await g.evaluate("closeS();A.tab({k:'home'})");await shot(g,'gros');ok('texte agrandi sans débord',await g.evaluate("document.documentElement.scrollWidth")<=390);await g.evaluate("begin(0,'0','ok')");await shot(g,'gros2')
    # Android : bouton retour
    c,a=await ctx(AN);await a.evaluate("A.settings()");await a.go_back();await a.wait_for_timeout(200);ok('retour ferme la feuille',await a.locator('.ov').count()==0 and await a.locator('.hd1').count()==1);await a.evaluate("A.tab({k:'food'})");await a.go_back();await a.wait_for_timeout(200);ok('retour vers l’accueil',await a.locator('.hd1').count()==1)
    print('erreurs',er);await b.close()
asyncio.run(main())
