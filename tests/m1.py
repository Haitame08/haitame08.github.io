import asyncio,json,random,sys,datetime
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
SEED=int(sys.argv[1]);N=int(sys.argv[2])
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
JS="""()=>{const T=document.body.innerText;const bad=(T.match(/.{0,40}(undefined|NaN|\\[object|Infinity|null).{0,40}/)||[])[0]||'';let vals=[...document.querySelectorAll('input,textarea')].map(i=>i.value).filter(v=>/undefined|NaN|\\[object|null/.test(v));
const ls=localStorage['4thewin_v2'];const same=ls===undefined||ls===JSON.stringify(D,rnd);let sw=document.documentElement.scrollWidth;
const pb=[];D.prog.forEach(s=>s.b.forEach(b=>{if(!(b.k>=1)||!b.x.length||new Set(b.x).size!==b.x.length||b.x.some((e,j)=>!(nk(b,j)>=1&&nk(b,j)<=b.k)))pb.push('bloc '+JSON.stringify(b))}));if(D.cur){D.cur.b.forEach(b=>{if(b.s.length!==b.x.length)pb.push('cur s '+JSON.stringify(b))});}
D.ses.forEach(s=>{if(!(s.dur>=0)||!s.ex.length||s.ex.some(y=>!y.s.length||y.s.some(z=>!(z.r>0)||!(z.w>=0))))pb.push('ses '+JSON.stringify(s).slice(0,300))});
return{bad,vals,same,sw,pb}}"""
async def main():
  random.seed(SEED)
  async with async_playwright() as p:
    b=await p.chromium.launch();er=[];im=open('/tmp/yt.jpg','rb').read()
    c=await b.new_context(viewport={'width':390,'height':844},user_agent=IP,has_touch=True,service_workers='block',timezone_id='Europe/Paris',locale='fr-FR')
    async def rt(r):
      u=r.request.url
      if 'open-meteo' in u or 'openfoodfacts' in u or 'met.no' in u:await r.abort()
      else:await r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg'})
    await c.route(lambda u:'localhost' not in u,rt)
    await c.add_init_script('Object.defineProperty(navigator,"standalone",{get:()=>true});if(!localStorage.s0){localStorage.s0=1;localStorage["4thewin_v2"]=JSON.stringify({v:2,wel:0,iok:1,ses:[],loc:null})}')
    g=await c.new_page();last=[]
    g.on('pageerror',lambda e:er.append((str(e)[:200],(e.stack or '')[:300],list(last[-6:]))))
    await g.clock.install(time=datetime.datetime(2026,12,26,8,0));await g.goto(U);await g.clock.run_for(500)
    seen=set();pr=[]
    for k in range(N):
      r=None
      if random.random()<.72:
        r=await g.evaluate("""([w])=>{if(document.querySelector('.ov'))return null;if(!D.cur&&V.t==='home'&&!V.day){const s=document.querySelector('[data-a=start]');if(s&&w>60){s.click();document.querySelector('[data-a=_go]').click();return'DEPART'}return null}if(!D.cur||V.t!=='ses')return null;const f=document.querySelector('.ses [data-a=finish]');if(f&&!document.querySelector('[data-a=ok]')){f.click();return'FIN'}const i=document.querySelector('#iw');if(i&&!num(i.value)){i.value=w;i.dispatchEvent(new Event('input',{bubbles:true}))}const e=document.querySelector('[data-a=rend]')||document.querySelector('[data-a=ok]');if(!e)return null;e.click();return'SERIE'}""",[random.choice([10,20,40,62.5,80])])
      if r is None:r=await g.evaluate("""([a,b,c0])=>{const top=document.querySelector('.ov')||(document.querySelector('#rest'))||document.querySelector('#app');const q=[...document.querySelectorAll('.toast button'),...top.querySelectorAll('[data-a],[data-tab],input:not([type=file]),textarea,select')].filter(e=>!['bugok','csv1','csv2','csv3','wipe','wipeok','lkwipe','lkwipe2','secon','secchg','secoff','secface','expgo','expsh','decgo','sendapp','sendprog','export','cpprog','cplink','mplay','geo','rcvp'].includes(e.dataset.a)&&e.getClientRects().length&&!e.disabled);if(!q.length)return'RIEN';
        const w=q.map(e=>['ok','start','_go','finish','rend','fadd','fsel','radd2','weighok','addfood','finok','pk','pkadd','xset'].includes(e.dataset.a)?6:['tab','d','close'].includes(e.dataset.a)?.7:1);let t=a*w.reduce((x,y)=>x+y,0),i=0;while((t-=w[i])>0&&i<q.length-1)i++;const e=q[i];
        if(/INPUT|TEXTAREA/.test(e.tagName)){e.focus();const v=['','0','12','82,5','1 200','abc','-5','180','25','Séance <b>x</b>','7.25','30','999999'][Math.floor(b*13)];e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));e.blur();return 'IN '+(e.id||JSON.stringify(e.dataset))+'='+v}
        if(e.tagName==='SELECT'){e.selectedIndex=Math.floor(b*e.options.length);e.dispatchEvent(new Event('change',{bubbles:true}));return'SEL'}
        const l=e.dataset.a+JSON.stringify({...e.dataset});e.dispatchEvent(new MouseEvent("click",{bubbles:true}));return l}""",[random.random(),random.random(),0])
      last.append(r);seen.add(r.split('{')[0])
      await g.clock.fast_forward(random.choice([700,700,1500,30000,95000]))
      if random.random()<.012:await g.clock.run_for(1000);await g.clock.fast_forward(random.choice([4,12,24,72])*3600*1000);last.append('SAUT')
      if random.random()<.006:await g.reload();await g.clock.run_for(500);last.append('RECHARGE')
      s=await g.evaluate(JS)
      for x in ([('txt',s['bad'])] if s['bad'] else [])+[('val',v) for v in s['vals']]+([('sauvegarde différente','')] if not s['same'] else [])+([('largeur',s['sw'])] if s['sw']>390 else [])+[('data',v) for v in s['pb'][:1]]:
        key=(x[0],str(x[1])[:60])
        if key not in [z[0] for z in pr]:pr.append((key,x,list(last[-5:])))
      if len(pr)>8:break
    n=await g.evaluate("[D.ses.length,Object.keys(D.food).length,localStorage['4thewin_v2'].length]")
    print(SEED,'fait',k+1,n,'actions',len(seen));
    for e in er[:6]:print('ERR',e)
    for x in pr:print('PB',x)
    await b.close()
asyncio.run(main())
