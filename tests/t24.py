import asyncio,json,http.server,threading,ssl
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844});im=open('/tmp/mach.jpg','rb').read();n=[0]
    async def rt(r):
      n[0]+=1
      if any(x in r.request.url for x in('meteo','met.no')):await r.abort()
      else:await r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg'})
    await c.route(lambda u:'localhost' not in u,rt);await c.add_init_script("if(!localStorage.s0){localStorage.s0=1;localStorage['4thewin_v2']=JSON.stringify({v:2,wel:1,ses:[],loc:null})}")
    g=await c.new_page();await g.goto(U);await g.wait_for_timeout(1500);await g.reload();await g.wait_for_timeout(1500);await g.evaluate("prefetch()");await g.wait_for_timeout(6000)
    k=await g.evaluate("(async()=>{const c=await caches.open('pho-4tw-2');return(await c.keys()).length})()");print('photos gardées',k,'requêtes',n[0])
    await c.set_offline(True);await c.unroute_all();await g.reload();await g.wait_for_timeout(1500)
    print('hors réseau',await g.evaluate("[!!document.querySelector('.hd1')||!!document.querySelector('.ses'),[...document.querySelectorAll('.mi img.rp')].map(i=>i.naturalWidth)]"))
    u=await g.evaluate("(async()=>{const c=await caches.open('pho-4tw-2');const u=(await c.keys())[0].url;navigator.serviceWorker.controller.postMessage({rm:u});await new Promise(r=>setTimeout(r,300));return !(await c.match(u))})()");print('image abîmée oubliée',u);await b.close()
asyncio.run(main())
