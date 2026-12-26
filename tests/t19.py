import asyncio,json
from playwright.async_api import async_playwright
U='http://localhost:8199/4thewin/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block',has_touch=True);g=await c.new_page();await g.add_init_script("if(!localStorage['4thewin_v2'])localStorage['4thewin_v2']='{}'");er=[]
    g.on('pageerror',lambda e:er.append(str(e)[:300]))
    im=open('/tmp/yt.jpg','rb').read()
    await c.route(lambda u:'localhost' not in u,lambda r:r.fulfill(status=200,body=im,headers={'content-type':'image/jpeg'}))
    ev=g.evaluate
    async def shot(n):await g.wait_for_timeout(250);await g.screenshot(path=f'/tmp/p_{n}.png')
    prog=lambda:ev("JSON.stringify(D.prog.map(s=>[s.n,s.t,s.b.map(b=>[b.x.map((e,j)=>e+':'+nk(b,j)).join('+'),b.r])]))")
    def ok(n,v):print(('OK ' if v else 'KO ')+n)
    # ancien format, avec historique et séance prévue
    await g.goto(U);await g.wait_for_timeout(500)
    await ev("""()=>{const o=fresh();o.prog.forEach(s=>delete s.id);delete o.pn;delete o.wel;delete o.progs;const t=tod();o.ses=[{id:1,date:plus(t,-2),at:NOW()-2*864e5,pi:1,n:'Pull A',t:'pull',dur:40,ex:[{e:'rap',s:[{w:50,r:10}]}],pr:[]},{id:2,date:plus(t,-3),at:NOW()-3*864e5,pi:0,n:'Push A',t:'push',dur:40,ex:[{e:'dim',s:[{w:40,r:10}]}],pr:[]}];o.cal={[plus(t,1)]:4};localStorage.setItem(KEY,JSON.stringify(o))}""")
    await g.reload();await g.wait_for_timeout(500)
    ok('migration',await ev("D.prog.every(s=>s.id)&&D.ses[0].sid===D.prog[1].id&&D.pn==='Push Pull Leg'"))
    await g.get_by_role('button',name='Programme',exact=True).click();await shot('prog')
    await g.locator('.pc').first.click();await shot('edit')
    await g.locator('[data-sn]').fill('Pecs lourds');await g.keyboard.press('Enter');await g.wait_for_timeout(400)
    ok('nom',await ev("D.prog[0].n")=='Pecs lourds')
    await g.locator('[data-a=nb][data-n="1"]').first.click()
    ok('séries par exercice',json.loads(await prog())[0][2][0][0]=='dim:5+elp:4')
    await g.locator('[data-a=split]').first.click()
    ok('séparer',[x[0] for x in json.loads(await prog())[0][2]][:2]==['dim:5','elp:4']);await shot('split')
    await g.locator('[data-a=join]').first.click()
    ok('superset',json.loads(await prog())[0][2][0][0]=='dim:5+elp:4')
    await g.locator('.toast [data-a=undo]').click();ok('annuler',len(json.loads(await prog())[0][2])==4)
    await g.locator('.xr .em').first.click();await shot('xset')
    await g.locator('[data-a=xg][data-g="5-8"]').click();await g.fill('#xhi','9');await g.locator('#xw').fill('62,5');await g.locator('#xt').fill('Siège cran 4');await g.keyboard.press('Enter');await g.wait_for_timeout(100)
    ok('réglages',await ev("JSON.stringify(D.prog[0].b[0].o)")=='{"dim":{"g":"5-9","w":62.5,"t":"Siège cran 4"}}')
    await g.get_by_role('button',name='C’est bon').click();await shot('edit2')
    # ajout multiple
    await g.get_by_role('button',name='Ajouter des exercices').click();await shot('add')
    n=len(json.loads(await prog())[0][2])
    await g.locator('[data-a=pkadd]').nth(0).click();await g.locator('[data-a=pkadd]').nth(1).click()
    await g.locator('[data-a=pair][data-n="1"]').click()
    await g.locator('[data-a=pkadd]').nth(3).click();await g.locator('[data-a=pkadd]').nth(4).click();await shot('add2')
    await g.locator('#pbar button').click();q=json.loads(await prog())[0][2]
    ok('ajout multiple',len(q)==n+3 and '+' in q[-1][0])
    await g.locator('.xr .em').first.click();await g.get_by_role('button',name='Le mettre en superset').click();await shot('xsup');await g.locator('[data-a=xsupk]').nth(1).click();q=json.loads(await prog())[0][2];ok('superset avec un autre '+q[0][0],q[0][0].count('+')>=1)
    # ordre par glisser
    await g.get_by_role('button',name='Changer l’ordre').click();await shot('ordre')
    a=[x[0] for x in json.loads(await prog())[0][2]];h=await g.locator('.gp').nth(0).bounding_box()
    await g.mouse.move(h['x']+20,h['y']+30);await g.mouse.down();await g.mouse.move(h['x']+20,h['y']+80);await g.mouse.move(h['x']+20,h['y']+30+74*2);await shot('drag');await g.mouse.up()
    z=[x[0] for x in json.loads(await prog())[0][2]];ok('glisser',z[2]==a[0] and z[0]==a[1]);await g.get_by_role('button',name='C’est bon').click()
    # options, couleur, dupliquer, supprimer
    await g.get_by_role('button',name='Options de la séance').click();await g.locator('[data-a=scol][data-k=c5]').click();await g.locator('[data-a=srest][data-n="60"]').click();await shot('sopt')
    await g.get_by_role('button',name='Dupliquer cette séance').click()
    q=json.loads(await prog());ok('dupliquer',len(q)==7 and q[1][0]=='Pecs lourds copie' and q[1][1]=='c5')
    ok('historique relié',await ev("D.ses[0].pi===2&&D.ses[1].pi===0&&Object.values(D.cal)[0]===5"))
    await g.get_by_role('button',name='Options de la séance').click();await g.get_by_role('button',name='Supprimer cette séance').click()
    ok('supprimer',len(json.loads(await prog()))==6 and await ev("D.ses[0].pi===1&&Object.values(D.cal)[0]===4"))
    await g.get_by_role('button',name='Nouvelle séance').click();await g.fill('#nsn','Bras');await shot('snew');await g.locator('[data-a=snewok]').first.click();await shot('vide')
    ok('nouvelle',await ev("D.prog[6].n==='Bras'&&V.ed===6&&plan(60)&&Object.values(plan(60)).every(p=>p.pi!==6)"))
    await g.get_by_role('button',name='Retour').click()
    await g.get_by_role('button',name='Mes jours').click();await g.locator('[data-a=ryj][data-n="0"]').click();await g.locator('[data-a=ryj][data-n="3"]').click();await g.locator('[data-rys="0"]').select_option(label='Leg A');await shot('ry')
    ok('jour fixé',await ev("(()=>{const P=plan(40);return Object.keys(P).filter(d=>wd(d)===0&&d>tod()).every(d=>D.prog[P[d].pi].n==='Leg A')})()"))
    await g.get_by_role('button',name='Fermer').last.click()
    await g.locator('[data-a=progs]').click();await shot('progs');await g.locator('[data-a=pgnew][data-k=v]').click()
    ok('programme vide',await ev("D.prog.length===1&&D.progs.length===1&&D.ses[0].pi===-1"));await g.wait_for_timeout(100)
    await g.get_by_role('button',name='Aujourd’hui').click();await shot('homevide')
    await g.get_by_role('button',name='Programme',exact=True).click();await g.locator('[data-a=progs]').click();await g.locator('[data-a=pguse]').click()
    ok('retour au programme',await ev("D.prog.length===7&&D.ses[0].pi===1&&D.pn==='Push Pull Leg'"))
    await ev("V.t='home';V.ed=null;D.ry={m:'on',n:2,d:[0]};D.cal={[tod()]:0};D.ses.forEach(s=>s);render()");await g.locator('[data-a=edhome]').scroll_into_view_if_needed();await shot('homemod');await g.locator('[data-a=edhome]').click();await g.get_by_role('button',name='Retour').click();ok('retour accueil',await ev("V.t==='home'"))
    # séance en cours
    await ev("D.ry={m:'on',n:2,d:[0]};V.t='home';begin(0,'0','ok')");await shot('ses')
    await ev("D.cur.i=D.cur.b.findIndex(b=>b.x.includes('dim'));D.cur.inp=pre(D.cur,nxt(D.cur));render()");await shot('ses2')
    ok('charge fixée',await ev("(()=>{const c=D.cur;const i=c.b.findIndex(b=>b.x.includes('dim'));return pre(c,{i,j:c.b[i].x.indexOf('dim'),e:'dim'}).w})()")==62.5)
    await g.locator('[data-a=sesmenu]').click();await shot('menu');await g.locator('[data-a=sset][data-n="1"]').click();await g.locator('[data-a=ssplit]').count()
    m=await g.locator('[data-a=ssplit]').count();
    if m:await g.locator('[data-a=ssplit]').click()
    else:await g.locator('[data-a=slink]').click();await g.locator('[data-a=slinkok]').first.click()
    await g.wait_for_timeout(200)
    # finir toutes les séries
    r=await ev("""()=>{let k=0;while(nxt(D.cur)&&k<200){D.cur.inp={w:20,r:9,i:null};log();k++}return[k,nSet(D.cur.b)]}""");ok(f'toutes les séries {r}',r[0]==r[1])
    await shot('fin');await g.locator('[data-a=finish]').click();await shot('vfin');ok('proposer de garder',await g.locator('[data-a=keepb]').count()==1)
    await g.locator('[data-a=keepb]').click();await g.get_by_role('button',name='Fermer',exact=True).click();await shot('home')
    ok('ses liée',await ev("D.ses[0].sid===D.prog[0].id&&D.prog[0].b.every(b=>!b.s)"))
    # au hasard : 3000 modifications, rien ne casse
    r=await ev("""()=>{const R=n=>Math.floor(Math.random()*n),K=Object.keys(EX),bad=[];const chk=t=>{for(const s of D.prog)for(const b of s.b){if(!b.x.length||new Set(b.x).size!==b.x.length||b.k!==Math.max(...b.x.map((_,j)=>nk(b,j)))||(b.o&&Object.keys(b.o).some(e=>!b.x.includes(e))))bad.push([t,JSON.stringify(b)])}for(const s of D.ses)if(s.sid&&s.pi!==D.prog.findIndex(p=>p.id===s.sid))bad.push([t,'pi'])};
      V.t='prog';for(let q=0;q<3000&&bad.length<3;q++){V.ed=R(D.prog.length);const s=ES(),i=R(s.b.length||1),b=s.b[i],j=b?R(b.x.length):0;XS={i,j};let t='';try{
       const o=['xdel','xsolo','join','split','nb','rb','xmvok','sdup','sdel','undo','addx','omove','xsupk','repl','pgnew','pguse','xfirst','somove'];t=o[R(o.length)];
       if(['xdel','xsolo','split','nb','rb','xmvok','xsupk','repl','xfirst'].includes(t)&&!b)t='addx';
       if(t==='addx')ch(()=>ES().b.push(newb(K[R(K.length)])),'');else if(t==='omove'){OR='b';if(s.b.length)omove(i,R(s.b.length))}else if(t==='somove'){OR='s';omove(V.ed,R(D.prog.length));V.ed=null}
       else if(t==='repl')ch(()=>repl(b,b.x[j],K[R(K.length)]),'');else if(t==='join'){if(s.b[i+1])A.join({i})}else if(t==='split'||t==='xfirst'||t==='xsolo'){if(b.x.length>1&&j)A[t]({i,j})}
       else if(t==='xsupk'){const k=R(s.b.length);if(k!==i&&!s.b[k].x.some(e=>b.x.includes(e))&&s.b[k].x.length+b.x.length<6)A.xsupk({k})}else if(t==='xmvok'){const k=R(D.prog.length);if(k!==V.ed)A.xmvok({k,n:R(2)?1:''})}
       else if(t==='pgnew'){if(D.progs.length<3)A.pgnew({k:'vcd'[R(3)]})}else if(t==='pguse'){if(D.progs.length)A.pguse({i:R(D.progs.length)})}else if(t==='sdup'){if(D.prog.length<9)A.sdup()}else A[t]({i,j,n:R(2)?1:-1});
       chk(t);if(q%40===0){V.t='home';V.ed=null;render();V.t='prog';render()}}catch(e){bad.push([t,''+e+e.stack.slice(0,300)])}}return bad}""");ok('3000 modifications au hasard '+json.dumps(r)[:900],not r)
    w=await ev("(()=>{V.t='prog';V.ed=0;closeS();render();return document.documentElement.scrollWidth})()");ok(f'largeur {w}',w<=390)
    print('erreurs',er);await b.close()
asyncio.run(main())
