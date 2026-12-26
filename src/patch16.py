s=open('app.js').read();P=open('prog16.js').read()
def r(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a[:170]);s=s.replace(a,b)
r("wel:0,iok:0,inv:'',","wel:0,iok:0,inv:'',nt:{},tz:0,nv:0,")
r("\nfunction chartIn(e){",P+"\nfunction chartIn(e){")
# notes
r("""${bo(b,e).t?`<p class="s hint"><b>Ma note :</b> ${esc(bo(b,e).t)}</p>`:''}""","""<button class="nto s" data-a="exnote" data-e="${esc(e)}">${nte(b,e)?`<b>Ma note :</b> ${esc(nte(b,e))}`:'Ajouter une note de réglage'}</button>""")
r("""<div class="row mt" style="gap:8px"><button class="chip f" data-a="info">Voir le geste</button><button class="chip f" data-a="ache">Ça tire</button><button class="chip f" data-a="skip">Passer</button></div>""","""<div class="act4 mt"><button class="chip" data-a="pris">C’est pris</button><button class="chip" data-a="info">Le geste</button><button class="chip" data-a="ache">Ça tire</button><button class="chip" data-a="skip">Passer</button></div>""")
r("A._s=()=>sheet(P.n,`<p class=\"g s\" style=\"margin-bottom:8px\">Ton temps</p>","A._s=()=>sheet(P.n,`${lastn(P)?`<div class=\"nop\" style=\"margin-bottom:16px\"><p class=\"g s\">Ta note de la dernière fois</p><p>${esc(lastn(P))}</p></div>`:''}<p class=\"g s\" style=\"margin-bottom:8px\">Ton temps</p>")
r("""<h3 class="mt2">Ce que ça travaille</h3>""","""<button class="nto s" data-a="exnote" data-e="${esc(e)}">${D.nt[b]?`<b>Ma note :</b> ${esc(D.nt[b])}`:'Ajouter une note de réglage'}</button><h3 class="mt2">Ce que ça travaille</h3>""")
# sonnerie
r("else{c.inp=null;c.rest=null}save();render()}","else{c.inp=null;c.rest=null}save();render();c.rest?raon():raoff()}")
r("r.tot=Math.max(r.tot,(r.end-NOW())/1e3);save();tick()}","r.tot=Math.max(r.tot,(r.end-NOW())/1e3);save();tick();raon()}")
r("rend(){OKT=NOW();audio();","rend(){OKT=NOW();audio();raoff();")
r("if(!D.snd||!actx)return;","if(!D.snd||!actx||(D.snd===2&&RA&&!RA.paused&&!RA.ended))return;")
r("const unlock=()=>{","const unlock=()=>{raoff();")
r("goblk(d){const c=D.cur,i=+d.i;","goblk(d){raoff();const c=D.cur,i=+d.i;")
i=s.index("snd(){D.snd=D.snd?0:1;");j=s.index("export:exportD",i);s=s[:i]+s[j:]
r("${li('snd','Son à la fin du repos',D.snd?'activé':'coupé')}","${li('snd','Son à la fin du repos',['coupé','activé','même verrouillé'][D.snd]||'activé')}${li('tz','Texte plus grand',D.tz?'activé':'désactivé')}")
# progrès
r("""data-a="stat" data-k="${k}">${n}</button>`).join('')}</div>${h}`}""","""data-a="stat" data-k="${k}">${n}</button>`).join('')}</div>${S==='hist'&&D.ses.length?regu()+'<div style="height:12px"></div>':''}${h}${S==='corps'?cpcard():''}`}""")
# nouveautés sur l'accueil
r("""  ${ad.length?card('Le coach',""","""  ${to&&(D.nv||0)<NV?card('Nouveau dans l’appli',`<ul class="nws">${NEWS.map(t=>`<li>${t}</li>`).join('')}</ul><button class="btn sm mt" data-a="newsok">C’est vu</button>`):''}
  ${ad.length?card('Le coach',""")
r("D.wel=1;D.pos=0;","D.wel=1;D.nv=NV;D.pos=0;")
# réglages : aide et tableaux
r("<div class=\"list mt\">${li('credits','Crédits photos')}</div>","${h('Aide')}<div class=\"list\">${li('bug','Signaler un problème')}${li('credits','Crédits photos')}</div>")
r("${li('copies','Copies automatiques','5 derniers jours')}","${li('copies','Copies automatiques','5 derniers jours')}${li('csv','Exporter vers Excel ou Numbers')}")
# sauvegarde complète
r("JSON.stringify(Object.keys(PHR).length&&!FR?{...D,pho:phexp()}:D,rnd)","JSON.stringify(bkall(),rnd)")
r("lockf(JSON.stringify(Object.keys(PHR).length?{...D,pho:phexp()}:D,rnd),p)","lockf(JSON.stringify(bkall(),rnd),p)")
r("const ph=j.pho,wl=j.wel,lc='loc'in j;j=clean(j);if(ph)j.pho=ph;","const ph=j.pho,co=j.corps,lc='loc'in j;j=clean(j);if(ph)j.pho=ph;if(co)j.corps=co;")
r("const j=PK,ph=j.pho;delete j.pho;","const j=PK,ph=j.pho,co=j.corps;delete j.pho;delete j.corps;")
r("if(ph&&typeof ph==='object')phimp(ph)}","if(ph&&typeof ph==='object')phimp(ph);if(co&&typeof co==='object')cpimp(co);big()}")
r("q!=='pho'&&!KO","q!=='pho'&&q!=='corps'&&!KO")
r("o.cur=null;o.v=2;","o.cur=null;o.v=2;{const z={};if(isO(o.nt))for(const k in o.nt)if(typeof o.nt[k]==='string'&&o.nt[k])z[k]=o.nt[k].slice(0,160);o.nt=z;o.snd=[0,1,2].includes(o.snd)?o.snd:1}")
r("séances, repas, poids, photos de machines. Garde-le","séances, repas, poids et photos. Garde-le")
r("phdb('readwrite',s=>s.clear()).catch(()=>{});","phdb('readwrite',s=>s.clear()).catch(()=>{});cdb('readwrite',s=>s.clear()).catch(()=>{});for(const k in CP)URL.revokeObjectURL(CP[k]);CP={};CPB={};try{localStorage.removeItem(ERK)}catch(e){}")
r("\nphload();","\nphload();cpload();big();")
# image abîmée : le cache l'oublie
r("if(i.tagName!=='IMG')return;const k=i.dataset.er;","if(i.tagName!=='IMG')return;try{if(/^https:/.test(i.src)&&navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage({rm:i.src})}catch(_){}const k=i.dataset.er;")
# accessibilité
r("""<b class="hsn">${esc(c.n)}</b>""","""<h1 class="hsn">${esc(c.n)}</h1>""")
r("""return`<section class="rest ${c.t}" id="rest"><div>""","""return`<section class="rest ${c.t}" id="rest" role="region" aria-label="Repos"><div>""")
r("""return`<div class="${s.t} edt"><div class="row sp">""","""return`<div class="${s.t} edt"><h1 class="sr">Modifier ${esc(s.n)}</h1><div class="row sp">""")
# glisser pour ranger, texte agrandi compris
r("const dy=e.clientY-DG.y+S.scrollTop-DG.s;","const dy=(e.clientY-DG.y)/(D.tz?1.12:1)+S.scrollTop-DG.s;")
open('app.js','w').write(s)
c=open('app.css').read()
for a,b in [('--rouge:#e5484d','--rouge:#d63b41'),('--bleu:#3f7bf0','--bleu:#2f6de4'),('.push{--c:#e5484d','.push{--c:#d63b41'),('.pull{--c:#3f7bf0','.pull{--c:#2f6de4'),('.c4{--c:#2fa56c','.c4{--c:#1f8456'),('.c5{--c:#8060e8','.c5{--c:#7a59e2'),('.c7{--c:#dc4f93','.c7{--c:#c93a80'),('.c8{--c:#23a19f','.c8{--c:#17807e')]:
    assert c.count(a)==1,a;c=c.replace(a,b)
c+='''
/* version 16 */
.bq{opacity:1}h1.hsn{margin:0;line-height:1.2}.ses .stp button{height:70px}.ses .stp input{font-size:38px}.hs1 .blk button{min-height:46px}.nto{display:block;width:100%;min-height:36px;padding:7px 2px;margin-bottom:-6px;color:var(--gris);text-align:left;line-height:1.35}.nto b{color:var(--craie)}
.act4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.act4 .chip{padding:8px 2px;font-size:14px}
.nws{padding-left:18px;display:grid;gap:7px;font-size:14.5px;line-height:1.4}.nws li::marker{color:var(--k)}
.reg+.row{align-items:flex-start}.reg{display:grid;grid-template-columns:repeat(12,1fr);gap:5px}.reg div{display:grid;gap:5px}.reg i{display:block;aspect-ratio:1;border-radius:5px;background:var(--acier2)}.reg .push,.reg .pull,.reg .leg,.reg [class^=c]{background:var(--k)}.reg .fu{background:none;box-shadow:inset 0 0 0 1px var(--trait)}.reg span{font-size:11px;color:var(--gris);height:14px;white-space:nowrap}
.cpr{display:flex;gap:10px;overflow-x:auto;margin:14px -16px 0;padding:0 16px;scrollbar-width:none}.cpr button{flex:none;width:112px}.cpr img{display:block;width:112px;height:150px;object-fit:cover;border-radius:14px;background:var(--acier2);margin-bottom:6px}.cpr .s{color:var(--gris);font-size:13px}.cpx{display:block;width:100%;max-height:66dvh;object-fit:contain;border-radius:18px;background:#0c0d10}.cp2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cp2 img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:16px;margin-top:10px;background:var(--acier2)}.cp2 p{text-align:center;margin-top:6px;font-weight:650}.cp2 .in{font-size:15px;padding:8px 10px}
.sh{overscroll-behavior:contain}.sh:before{content:"";display:block;width:38px;height:5px;border-radius:3px;background:var(--trait);margin:-8px auto 10px}
.gd #app,.gd #sheet{zoom:1.12}.gd .ses,.gd .lock{min-height:calc(100dvh/1.12)}.gd .sh{max-height:calc(90dvh/1.12)}
'''
open('app.css','w').write(c)
