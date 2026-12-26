import asyncio,json,subprocess,os
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
# paquet filmé : un vrai EAN-13 posé un peu de travers, avec du bruit et du flou
os.makedirs('/tmp/sc',exist_ok=True)
subprocess.run(['node','-e',"const b=require('/home/claude/ftw/npm/node_modules/bwip-js/dist/bwip-js-node.js');const f=require('fs');(async()=>{f.writeFileSync('/tmp/sc/a.png',await b.toBuffer({bcid:'ean13',text:'3017620422003',scale:4,height:22,includetext:true,backgroundcolor:'FFFFFF',padding:10}))})()"],check=True)
subprocess.run("ffmpeg -y -loglevel error -f lavfi -i color=c=0x7a5a3a:s=1280x720:r=15:d=3 -loop 1 -i /tmp/sc/a.png -filter_complex \"[1]scale=620:-1,format=rgba,rotate=7*PI/180:c=none:ow=rotw(7*PI/180):oh=roth(7*PI/180)[b];[0][b]overlay=(W-w)/2+20*sin(t*3):(H-h)/2,gblur=1.3,noise=alls=14:allf=t\" -t 3 -pix_fmt yuv420p /tmp/sc/cam.y4m",shell=True,check=True)
P={'code':'3017620422003','status':1,'product':{'product_name_fr':'Nutella','product_name':'Nutella','brands':'Ferrero,Nutella','quantity':'400 g','serving_quantity':'15','nutriments':{'energy-kcal_100g':539,'proteins_100g':6.3,'carbohydrates_100g':57.5,'fat_100g':30.9},'image_front_small_url':'https://images.openfoodfacts.org/images/products/301/762/042/2003/front_fr.200.jpg'}}
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-video-capture=/tmp/sc/cam.y4m'])
    c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block',permissions=['camera']);g=await c.new_page();await g.add_init_script("if(!localStorage['4thewin_v2'])localStorage['4thewin_v2']='{}'");er=[];q=[]
    g.on('pageerror',lambda e:er.append(str(e)[:200]))
    mode={'v':'ok'}
    async def off(r):
      q.append(r.request.url)
      if mode['v']=='ok':await r.fulfill(json=P,headers={'access-control-allow-origin':'*'})
      elif mode['v']=='no':await r.fulfill(status=404,json={'status':0},headers={'access-control-allow-origin':'*'})
      elif mode['v']=='part':await r.fulfill(json={'status':1,'product':{'product_name':'Truc <img src=x onerror=alert(1)>','brands':'','nutriments':{'energy-kj_100g':1000}}},headers={'access-control-allow-origin':'*'})
      else:await r.abort()
    await c.route('https://world.openfoodfacts.org/**',off);await c.route('https://images.openfoodfacts.org/**',lambda r:r.fulfill(status=200,body=open('/home/claude/ftw/icone-192.png','rb').read(),headers={'content-type':'image/png'}))
    await c.route('https://i.ytimg.com/**',lambda r:r.abort());await c.route('**/api.open-meteo.com/**',lambda r:r.abort())
    await g.goto(U);await g.wait_for_timeout(900)
    await g.evaluate("A.scan()");await g.wait_for_timeout(500);await g.screenshot(path='/tmp/s1.png')
    try:await g.wait_for_selector('.n4',timeout=20000)
    except Exception as e:print('PAS LU',await g.locator('#cm').inner_text())
    await g.wait_for_timeout(400);await g.screenshot(path='/tmp/s2.png');print('titre',await g.locator('.sh h2').first.inner_text(),'|',await g.locator('#fs').inner_text(),'| caméra coupée',await g.evaluate('SC===null'))
    await g.locator('[data-a=fadd]').click();await g.wait_for_timeout(300);print('mine',await g.evaluate("JSON.stringify(D.mine[0])"))
    n=len(q);await g.evaluate("A.scan()");await g.wait_for_selector('.n4',timeout=20000);print('2e scan sans réseau',len(q)==n)
    await g.locator('[data-a=close]').first.click()
    for md,code in(('no','4006381333931'),('part','5449000000996'),('ko','3228857000166')):
      mode['v']=md;await g.evaluate("A.scan()");await g.wait_for_timeout(50);await g.evaluate(f"product('{code}')");await g.wait_for_timeout(700);print(md,'→',await g.locator('.sh h2').first.inner_text(),'| nom',await g.locator('#nn').input_value(),'| kcal',await g.locator('#nk').input_value())
      if md=='no':
        await g.fill('#nn','Mon produit');await g.fill('#nk','200');await g.fill('#np','20');await g.locator('[data-a=fnewok]').click();await g.wait_for_timeout(300);print(' créé',await g.evaluate("JSON.stringify(D.mine[0])"));await g.locator('[data-a=close]').first.click()
    print('clé fausse refusée',await g.evaluate("gtin('3017620422004')===''"),'upc',await g.evaluate("gtin('012345678905')"),'gs1',await g.evaluate("gtin('https://id.gs1.org/01/03017620422003/10/AB')"),'ean8',await g.evaluate("gtin('96385074')"))
    print('erreurs',er);await b.close()
asyncio.run(m())
