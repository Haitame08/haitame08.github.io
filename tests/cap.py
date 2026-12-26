import asyncio,sys,json,datetime
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
import importlib.util
SEEDJS="""()=>{D.nom='Alex';Object.assign(D.pr,{ok:1,poids:78,taille:180,age:25,obj:'prise'});const E=D.prog;let k=0;for(let i=34;i>=1;i--){if(i%3===0)continue;const s=E[k%6],d=plus(tod(),-i);D.ses.unshift({id:i,date:d,at:pd(d).getTime()+18*36e5,es:50,pi:k%6,n:s.n,t:s.t,sid:s.id,dur:48+i%9,ex:s.b.flatMap(b=>b.x).map((e,q)=>({e,s:Array.from({length:3},(_,z)=>({w:30+q*5+(34-i>>3)*2.5,r:10+z%3,i:1}))})),pr:[]});k++}
D.pos=k%6;D.food[tod()]=[{n:'Flocons d’avoine',q:80,k:297,p:10.8,g:47,l:5.6,m:0},{n:'Skyr nature',q:200,k:126,p:20,g:8,l:.4,m:0},{n:'Blanc de poulet cuit',q:180,k:297,p:55,g:0,l:6.5,m:1},{n:'Riz blanc cuit',q:200,k:260,p:5,g:56,l:.6,m:1}];D.food[plus(tod(),-1)]=[{n:'Whey',q:30,k:120,p:24,g:2,l:1.5,m:2}];for(let i=20;i>=0;i-=3)D.wt[plus(tod(),-i)]=78.6-i*.05;D.j[tod()]={t:[{x:'Préparer mon sac'},{x:'Acheter du skyr',ok:1}]};D.hab=[{id:'h1',n:'Créatine'}];D.adj=0;save();
MT={k:D.loc.la+','+D.loc.lo,at:NOW(),t:6,f:4,c:2,day:1,v:8,h:Array.from({length:20},(_,i)=>({t:tod()+'T'+pad(Math.min(23,i+8))+':00',x:5+i%4,p:i*4,c:[0,2,3,61][i%4],n:0})),d:Array.from({length:7},(_,i)=>({d:plus(tod(),i),c:[2,3,61,73,0,1,2][i],hi:8-i%3,lo:-1+i%4,p:i*12,up:'08:14',dn:'16:59'}))};render()}"""
async def ctx(b,w=390,h=844):
  im=open('/tmp/mach.jpg','rb').read()
  c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,user_agent=IP,has_touch=True,service_workers='block',timezone_id='Europe/Paris',locale='fr-FR')
  async def rt(r):
    if any(x in r.request.url for x in('open-meteo','met.no','openfoodfacts')):await r.abort()
    else:await r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg','access-control-allow-origin':'*'})
  await c.route(lambda u:'localhost' not in u,rt);await c.add_init_script('Object.defineProperty(navigator,"standalone",{get:()=>true});'+"if(!localStorage.s0){localStorage.s0=1;localStorage['4thewin_v2']=JSON.stringify({v:2,wel:1,ses:[],loc:{n:'Grenoble',la:45.19,lo:5.72}})}")
  g=await c.new_page();g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)[:300]));g.on('console',lambda m:g.er.append(m.text[:300]) if m.type=='error' else None)
  await g.clock.install(time=datetime.datetime(2026,12,26,11,0));await g.goto(U);await g.clock.run_for(800);await g.wait_for_timeout(200);await g.evaluate(SEEDJS);return g
async def main():
  P=sys.argv[1]
  async with async_playwright() as p:
    b=await p.chromium.launch();g=await ctx(b)
    async def s(n,full=True):
      await g.wait_for_timeout(250);await g.clock.run_for(100);await g.screenshot(path=f'/tmp/{P}_{n}.png',full_page=full)
    await s('home');await g.evaluate("D.cal[tod()]=0;delete D.food[plus(tod(),-1)];render()");await s('push');await g.evaluate("D.cal[tod()]=2;V.xo=1;render()");await s('leg');await g.evaluate("D.cal[tod()]=1;V.xo=0;render()");await s('pull');
    for t in('prog','food','stats'):await g.evaluate(f"A.tab({{k:'{t}'}})");await s(t)
    await g.evaluate("A.tab({k:'prog'});A.edit({i:0})");await s('edit');await g.evaluate("V.ed=null;V.t='home';render();A.settings()");await s('regl',False)
    await g.evaluate("closeS();begin(0,'0','ok')");await s('ses',False);await g.evaluate("log();D.cur&&nxt(D.cur)&&(D.cur.inp={w:40,r:10,i:null},log())");await s('rest',False)
    print(g.er[:5]);await b.close()
if __name__=='__main__':asyncio.run(main())
