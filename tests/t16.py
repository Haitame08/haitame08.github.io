import asyncio
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block');g=await c.new_page();await g.add_init_script("if(!localStorage['4thewin_v2'])localStorage['4thewin_v2']='{}'");er=[]
    g.on('pageerror',lambda e:er.append(str(e)[:200]))
    im=open('/tmp/yt.jpg','rb').read()
    await c.route(lambda u:'localhost' not in u,lambda r:r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg'}))
    await g.goto(U);await g.wait_for_timeout(1000)
    r=await g.evaluate("""()=>{let n=0,ko=[];for(const k in EX){try{const h=fiche(k),m=mini(k);n++;const v=mdl(k),br=(EX[k][7]||{}).br;if(br&&!/class="rp"/.test(m))ko.push('vignette '+k);if(br&&!/class="(vid|mph)/.test(h))ko.push('fiche '+k);if(v&&v.v&&/Comment faire/.test(h))ko.push('redondant '+k);if(br&&/gm pt/.test(h))ko.push('dessin '+k)}catch(e){ko.push(k+' '+e)}}return[n,ko.length,ko.slice(0,10)]}""")
    print(r,er)
    for n,e in enumerate(['mg_hacksquat','tgS900_chestpress','ecp','dcs','hi_inclinepress','dch']):
      await g.evaluate(f"A.fiche({{e:'{e}'}})");await g.wait_for_timeout(500);await g.screenshot(path=f'/tmp/v{n}.png')
    print(er);await b.close()
asyncio.run(m())
