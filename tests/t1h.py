import asyncio,datetime as d
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True,locale='fr-FR',timezone_id='Europe/Paris')
    g=await c.new_page();await g.add_init_script("if(!localStorage['4thewin_v2'])localStorage['4thewin_v2']='{}'");er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda x:er.append(x.text) if x.type=='error' else None)
    await g.clock.install(time=d.datetime(2026,12,25,10,0));await g.goto('http://localhost:8199/4thewin/')
    n=0
    async def shot(k,full=False):await g.screenshot(path=f'/home/claude/ftw/s_{k}.png',full_page=full)
    async def tap(a,i=0):await g.locator(f'[data-a="{a}"]').nth(i).click()
    await shot('home0',True)
    async def session(k,short=False):
      await g.locator('main [data-a=start]').first.click()
      if k==0: await shot('start')
      if short and await g.locator('[data-a=_t]').count()>1: await g.locator('[data-a=_t]').nth(1).click()
      await tap('_go');i=0
      while await g.locator('[data-a=ok]').count():
        await g.clock.fast_forward(700)
        w=await g.locator('#iw').input_value()
        if w in('','0'):
          nm=await g.locator('.ab.on b').first.inner_text()
          if 'Relevés' not in nm: await g.fill('#iw','42,5')
        if k==0 and i==1: await shot('set')
        if i==2: await tap('rir',1)
        await tap('ok');i+=1
        if await g.locator('#rest').count():
          await g.clock.fast_forward(20000)
          if k==0 and i==2: await g.wait_for_timeout(300); await shot('rest')
          if i%4==0:
             await g.clock.fast_forward(100000); await g.wait_for_timeout(50)
             assert await g.locator('#rest').count()==0,'auto end'
          else: await tap('rend')
      await tap('finish');
      if k in(0,6): await shot(f'fin{k}',True)
      await tap('finok');return i
    out=[]
    for k in range(9):
      out.append(await session(k,k==4))
      st=await g.evaluate("D.pos+' '+D.ses[0].n+' '+Math.round(D.ses[0].dur)+' '+(doneOn(tod())?'done':'?')+' > '+D.prog[nextUp(1).pi].n+' '+nextUp(1).d");out.append(st)
      await g.clock.fast_forward(86400000*(2 if k%2 else 1));await g.reload()
    print(out);await shot('home9',True)
    print(await g.evaluate("JSON.stringify(advice().map(a=>a.t+' | '+a.p))"))
    await tap('tab',1);await shot('prog',True);await tap('edit',0);await shot('edit',True)
    await tap('tab',2);await tap('profile');
    for k,v in(('poids','78'),('taille','180'),('age','25')):await g.fill('#p'+k,v)
    await tap('pf',2);await shot('profil');await tap('pfok')
    await tap('addfood');await g.fill('[data-fq]','poulet');await shot('foodsearch');await tap('fsel');await shot('foodqty');await tap('fadd')
    for q in('riz','oeuf','skyr','banane'):
      await tap('addfood');await g.fill('[data-fq]',q);await tap('fsel');await tap('fadd')
    await shot('food',True)
    await tap('tab',3);await shot('mus9',True);await tap('stat',1);await shot('stats',True);await tap('chart');await g.wait_for_timeout(300);await shot('chart')
    await tap('close');await tap('stat',2);await shot('corps',True);await tap('stat',3);await shot('hist',True)
    # options en séance
    await tap('tab',0);await g.locator('main [data-a=start]').first.click();await tap('_go')
    await tap('swapin',1);await g.wait_for_timeout(300);await shot('swap');await tap('pkd');await g.wait_for_timeout(100);await g.locator('[data-a=pk]').count() and await tap('pk');await tap('sesmenu');await g.wait_for_timeout(300);await shot('menu');await g.locator('.sh [data-a=ache]').click();await tap('light')
    await tap('ok') if (await g.locator('#iw').input_value()) not in('','0') else (await g.fill('#iw','30'),await tap('ok'))
    await tap('sesmenu');await g.locator('.sh [data-a=skip]').click();await g.locator('[data-a=rend]').count() and await tap('rend')
    await tap('goblk',2);await tap('leave');await g.reload();await shot('resume');await tap('resume');await tap('sesmenu');await tap('finask');await tap('finish');await tap('finok')
    print(await g.evaluate("JSON.stringify(D.ses[0].ex)+' pos '+D.pos"))
    ov=await g.evaluate("document.documentElement.scrollWidth");print('largeur',ov,'erreurs',er)
    await b.close()
asyncio.run(m())
