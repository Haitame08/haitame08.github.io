import asyncio,json,sys
from playwright.async_api import async_playwright
from cap import ctx
AX=open('/tmp/axe/node_modules/axe-core/axe.min.js').read()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();g=await ctx(b);seen={}
    for n,js in [('home','D.cal[tod()]=0;render()'),('prog',"A.tab({k:'prog'})"),('edit',"A.edit({i:0})"),('food',"A.tab({k:'food'})"),('stats',"A.tab({k:'stats'})"),('ex',"A.stat({k:'ex'})"),('corps',"A.stat({k:'corps'})"),('hist',"A.stat({k:'hist'})"),('regl',"A.settings()"),('pick',"closeS();V.t='home';render();A.pickex({p:0,i:0,j:0})"),('fiche',"A.fiche({e:'dcm'})"),('addfood',"fsheet()"),('ses',"closeS();begin(0,'0','ok')"),('rest',"log();D.cur.inp={w:40,r:9,i:null};log()"),('lock',"D.cur=null;LK={c:'x'};LOCKED=1;render()")]:
      await g.evaluate(js);await g.wait_for_timeout(150);await g.evaluate("s=>{(0,eval)}",0) if 0 else None
      if n=='home':await g.add_script_tag(content=AX) if 0 else await g.evaluate(AX+';window.axe=axe;0')
      r=await g.evaluate("async()=>{const r=await axe.run(document,{resultTypes:['violations'],runOnly:['wcag2a','wcag2aa','wcag21aa','best-practice']});return r.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes.slice(0,2).map(n=>n.html.slice(0,140)+' || '+(n.any[0]||{}).message)])}")
      for v in r:print(n,v[0],v[1],v[2],*(v[3] if v[0] not in seen or v[0]=='color-contrast' else []),sep=' | ');seen[v[0]]=1
    await b.close()
asyncio.run(main())
