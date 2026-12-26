import re
s=open('app.js').read();P=open('prog11.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
def cutf(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);i=s.index(a);j=s.index(b,i);s=s[:i]+s[j:]
# modèle : réglages propres à chaque exercice dans b.o
r("({n,t,f,b:b.map(([k,...x])=>({k,x,r:x.some(e=>EX[e][4]===G)?90:75}))}));","({id:'d'+PROG0.findIndex(p=>p[0]===n),n,t,f,b:b.map(([k,...x])=>({k,x,r:x.some(e=>EX[e][4]===G)?90:75}))}));\nconst bo=(b,e)=>(b.o&&b.o[e])||{},nk=(b,j)=>bo(b,b.x[j]).n||b.k,rg=(b,e)=>bo(b,e).g||X(e)[4],fmr=g=>{const[a,z]=g.split('-');return a===z?a:a+' à '+z};\n// on change le nombre de séries de chaque exercice d'un bloc d'un coup\nfunction setk(b,f){const a=b.x.map((_,j)=>f(nk(b,j),j)),k=Math.max(...a);b.k=k;b.x.forEach((e,j)=>{const o={...bo(b,e)};if(a[j]===k)delete o.n;else o.n=a[j];if(Object.keys(o).length){b.o=b.o||{};b.o[e]=o}else if(b.o)delete b.o[e]})}")
r("prog:mkProg(),pos:0,","prog:mkProg(),pn:'Push Pull Leg',progs:[],pos:0,")
r("function save(){","function mig(){const u=new Set();D.prog.forEach((s,i)=>{if(!s.id||u.has(s.id))s.id=u.has('d'+i)||s.id?'m'+i+NOW().toString(36):'d'+i;u.add(s.id)});D.ses.forEach(s=>{if(!s.sid&&D.prog[s.pi])s.sid=D.prog[s.pi].id});if(D.cur&&!D.cur.sid&&D.prog[D.cur.pi])D.cur.sid=D.prog[D.cur.pi].id;if(!Array.isArray(D.progs))D.progs=[]}\nfunction save(){")
r("load();try{","load();mig();try{")
r("D=Object.assign(fresh(),PK);save();","D=Object.assign(fresh(),PK);mig();UN=[];save();")
r("wipeok(){D=fresh();","wipeok(){D=fresh();UN=[];")
# coach
r("function sug(e){\n  const[lo,hi]=rng(e)","function sug(e,g){\n  const[lo,hi]=g?g.split('-').map(Number):rng(e)")
r("const est=b=>b.reduce((a,x)=>a+x.k*(x.x.reduce((t,e)=>t+(side(e)?75:42),0)+x.r)+100,240)/60;","const sugb=(b,e)=>{const g=sug(e,rg(b,e)),w=bo(b,e).w;return w!=null?{w,r:g.w===w?g.r:+rg(b,e).split('-')[0],why:'Charge fixée dans ton programme.'}:g};\nconst est=b=>b.reduce((a,x)=>a+x.x.reduce((t,e,j)=>t+nk(x,j)*(side(e)?75:42),0)+x.k*x.r+100,240)/60;")
r("const nSet=b=>b.reduce((a,x)=>a+x.k*x.x.length,0);","const nSet=b=>b.reduce((a,x)=>a+x.x.reduce((t,_,j)=>t+nk(x,j),0),0);")
r("const up=nx.b.flatMap(b=>b.x).filter(e=>sug(e).up);","const up=nx.b.flatMap(b=>b.x.filter(e=>sugb(b,e).up));")
r("c+b.k*part(e,m),0)","c+nk(b,j)*part(e,m),0)");r("b.x.reduce((c,e)=>c+nk","b.x.reduce((c,e,j)=>c+nk")
# planning : séances vides ignorées, séance fixée à un jour
r("else if(c!=null&&D.prog[c])pi=c;","else if(c!=null&&D.prog[c])pi=c;")
r("a=D.prog.map((s,i)=>i).sort(","a=D.prog.map((s,i)=>i).filter(i=>D.prog[i].b.length).sort(")
r("??a[0]}}\n    o[d]","??a[0]??null;const fi=D.ry.m==='j'&&D.ry.s&&D.ry.s[wd(d)]?D.prog.findIndex(s=>s.id===D.ry.s[wd(d)]):-1;if(fi>=0&&D.prog[fi].b.length)pi=fi}}\n    o[d]")
# accueil
r("<b>${b.x.length>1?'Superset':'Exercice'} ${i+1}</b><span class=\"num\">${b.k} tours, ${b.r} s de repos</span>","<b>${b.x.length>1?'Superset':'Exercice'} ${i+1}</b><span class=\"num\">${b.x.length>1?pl(b.k,'tour'):pl(b.k,'série')}, ${b.r?b.r+' s de repos':'sans repos'}</span>")
r("${tagm(e)}<span class=\"g s\">, ${X(e)[4].replace('-',' à ')} reps${side(e)?' par côté':''}</span></span></button><button class=\"sw\" data-a=\"pickex\" data-p","${tagm(e)}<span class=\"g s\">, ${nk(b,j)!==b.k?pl(nk(b,j),'série')+', ':''}${fmr(rg(b,e))} reps${side(e)?' par côté':''}</span></span></button><button class=\"sw\" data-a=\"pickex\" data-p")
r("<p>${esc(Q.f)}${to","<p>${esc(sf(Q))}${to")
r("""${to?`<button class="btn go" data-a="start" data-i="${pi}">Commencer</button>`:''}""","""${!Q.b.length?`<button class="btn go" data-a="edhome" data-i="${pi}">Ajouter des exercices</button>`:to?`<button class="btn go" data-a="start" data-i="${pi}">Commencer</button>`:''}""")
r("""</div></div><h2>Les exercices</h2><p class="g s" style="margin:-6px 0 10px">Touche un exercice pour voir la machine et le geste. Les flèches le changent.</p>""","""</div></div><div class="row sp" style="margin:26px 0 12px"><h2 style="margin:0">Les exercices</h2><button class="btn sm" style="flex:none" data-a="edhome" data-i="${pi}">Modifier</button></div>""")
s=s.replace("<span class=\"g s\">${esc(s.f)}${l?","<span class=\"g s\">${esc(sf(s))}${l?")
# séance en cours
r("const bdone=b=>b.s.every(z=>z.length>=b.k);","const bdone=b=>b.s.every((z,j)=>z.length>=nk(b,j));")
r("if(b.s[j].length<=r)return","if(r<nk(b,j)&&b.s[j].length<=r)return")
r("const g=sug(n.e);return{w:g.w,r:g.r,i:null}","const g=sugb(b,n.e);return{w:g.w,r:g.r,i:null}")
cutf("function begin(pi,mode,mood,date){","  b.forEach(x=>x.s=x.x.map(()=>[]));D.cur=")
r("  b.forEach(x=>x.s=x.x.map(()=>[]));D.cur={pi,","""function begin(pi,mode,mood,date){const P=D.prog[pi],b=JSON.parse(JSON.stringify(P.b));if(!b.length){A.edhome({i:pi});return toast('Cette séance est vide. Ajoute des exercices.')}
  if(mood==='low'||D.dl>0)b.forEach(x=>setk(x,n=>Math.max(Math.min(2,n),n-1)));const ks=b.map(x=>x.k),k0=new Map(b.map((x,i)=>[x,ks[i]]));
  const mx=+mode||999;while(est(b)>mx){const m=b.reduce((a,x)=>x.k>=a.k?x:a);if(m.k>2){const k=m.k-1;setk(m,n=>Math.min(n,k))}else if(b.length>2)b.pop();else break}
  if(mx<999)for(;;){const l=b.filter(x=>x.k<Math.min(4,k0.get(x)));if(!l.length)break;const x=l.reduce((a,z)=>z.k<a.k?z:a);setk(x,n=>n+1);if(est(b)>mx){setk(x,n=>n-1);break}}
  b.forEach(x=>x.s=x.x.map(()=>[]));D.cur={sid:P.id,full:!+mode&&mood!=='low'&&!(D.dl>0),pi,""")
r("aria-label=\"Superset ${i+1}${bdone(q)","aria-label=\"${q.x.length>1?'Superset':'Exercice'} ${i+1}${bdone(q)")
r("q.s.every(z=>z.length>r)?'d':''","q.s.every((z,j)=>z.length>r||r>=nk(q,j))?'d':''")
r("g=sug(e),v=c.inp","g=sugb(b,e),v=c.inp")
r("Array.from({length:b.k},(_,r)=>{const z=b.s[j][r]","Array.from({length:nk(b,j)},(_,r)=>{const z=b.s[j][r]")
r("""  <div class="stp"><button data-a="st" data-f="w" data-n="-1\"""","""  ${bo(b,e).t?`<p class="s hint"><b>Ma note :</b> ${esc(bo(b,e).t)}</p>`:''}<div class="stp"><button data-a="st" data-f="w" data-n="-1\"""")
r("sur ${b.k}</span></button></div></main>","sur ${nk(b,n.j)}</span></button></div></main>")
r("<b>Superset ${i+1}</b><span>${bdone(q)","<b>${q.x.length>1?'Superset':'Exercice'} ${i+1}</b><span>${bdone(q)")
r("`${q.k} séries`}</span></span></button><button class=\"sw\"","pl(nk(q,j),'série')+', '+fmr(rg(q,z))+' reps'}</span></span></button><button class=\"sw\"")
r("</div>`).join('')}\n  <div class=\"bas\"><button class=\"btn p\" data-a=\"ok\">","</div>`).join('')}<button class=\"btn o\" data-a=\"sadd\">Ajouter des exercices</button>\n  <div class=\"bas\"><button class=\"btn p\" data-a=\"ok\">")
r("Enregistre la séance, ou ajoute un tour.</p></div><button class=\"btn o\" data-a=\"addround\">Ajouter un tour au dernier superset</button>","Enregistre la séance, ou continue.</p></div>${c.b.length?`<button class=\"btn o\" data-a=\"addround\">Une série de plus sur ${esc(xn(c.b[c.b.length-1].x[0]))}</button>`:''}<button class=\"btn o mt\" data-a=\"sadd\">Ajouter des exercices</button>")
r("c.rest=same||c.date?null","c.rest=same||c.date||!c.b[n.i].r?null")
r("dur:c.date?c.es||40","sid:c.sid,dur:c.date?c.es||40")
r("D.cur=null;save();unlock();V.t='home';V.fin=s;","V.keep=c.mod&&c.full&&D.prog[c.pi]&&c.b.length?{sid:c.sid,b:c.b.map(b=>mkb(parts(b),b.r))}:null;D.cur=null;save();unlock();V.t='home';V.fin=s;")
r("<div style=\"flex:1;min-height:24px\"></div><button class=\"btn p\" data-a=\"finok\">","${V.keep?'<div class=\"nop mt2\"><p>Tu as modifié la séance en route.</p><button class=\"btn sm mt\" style=\"width:100%\" data-a=\"keepb\">Garder ces changements dans mon programme</button></div>':''}<div style=\"flex:1;min-height:24px\"></div><button class=\"btn p\" data-a=\"finok\">")
r("while(b.s[n.j].length<b.k)","while(b.s[n.j].length<nk(b,n.j))")
r("c.b[i].k++;c.i=i;","if(!c.b[i])return;setk(c.b[i],n=>n+1);c.mod=1;c.i=i;")
r("b.k--;const q=nxt(c);","const k1=b.k-1;setk(b,(n,j)=>Math.max(b.s[j].length,1,Math.min(n,k1)));c.mod=1;const q=nxt(c);")
r("c.b[+d.i].k++;c.i=+d.i;","setk(c.b[+d.i],n=>n+1);c.mod=1;c.i=+d.i;")
r("sheet('Séries du superset '+(i+1),","sheet('Corriger une série',")
r("b.s[n.j]=dn.map(()=>({z:1}));b.x[n.j]=e;","b.s[n.j]=dn.map(()=>({z:1}));repl(b,old,e);c.mod=1;")
r("if(ever)D.prog[c.pi].b.forEach(q=>q.x=q.x.map(z=>z===old?e:z));","if(ever&&D.prog[c.pi]){keepU();D.prog[c.pi].b.forEach(q=>repl(q,old,e))}")
r("pswap(d){picker(e=>{D.prog.forEach(s=>s.b.forEach(b=>{if(!b.x.includes(e))b.x=b.x.map(z=>z===d.e?e:z)}));","pswap(d){picker(e=>{keepU();D.prog.forEach(s=>s.b.forEach(b=>repl(b,d.e,e)));")
# anciennes actions et anciens écrans
cutf("function vProg(){","function vFood(){")
cutf("sesmenu(){","info(){")
cutf("edit(d){V.ed","d(d){V.day")
cutf("libok(d){","\nseance(d){")
# choix d'exercice
r("closeS(){scstop();","closeS(){scstop();")
r("return`<button class=\"li\" data-a=\"pkd\" data-e=\"${e}\">${mini(e)}","const W=PK.add;return`${W?'<div class=\"li\">':''}<button class=\"${W?'em':'li'}\" data-a=\"pkd\" data-e=\"${e}\">${mini(e)}")
r("aria-hidden=\"true\">${I.nx}</svg></button>`}).join('')||'<p class=\"g mt\">Rien avec ces filtres.","aria-hidden=\"true\"${W?' style=\"display:none\"':''}>${I.nx}</svg></button>${W?plusb(e)+'</div>':''}`}).join('')||'<p class=\"g mt\">Rien avec ces filtres.")
r("${k?`<span class=\"g s\" style=\"text-align:right\">${k+1} façons</span>`:''}<svg width=\"18\"","${k&&!PK.add?`<span class=\"g s\" style=\"text-align:right\">${k+1} façons</span>`:''}<svg width=\"18\"")
r("sheet(lib?'Tous les exercices':cur?'Remplacer':'Choisir un exercice',","sheet(PK.add?'Ajouter des exercices':lib?'Tous les exercices':cur?'Remplacer':'Choisir un exercice',")
r("<div id=\"pn\">${note}</div>${cur&&","<div id=\"pn\">${PK.add?pnote():note}</div>${cur&&")
r("data-a=\"newex\">Créer un exercice</button>`);pkl()}","data-a=\"newex\">Créer un exercice</button>${PK.add?'<div class=\"bas\" id=\"pbar\"></div>':''}`);pkl();pbar()}")
r("${lib?'Ajouter à une séance':'Choisir cet exercice'}","${lib?'Ajouter à une séance':PK.add?'Ajouter cet exercice':'Choisir cet exercice'}")
# feuilles, message avec retour en arrière
r("<div class=\"sh ${D.cur?D.cur.t:''}\"","<div class=\"sh ${D.cur&&V.t==='ses'?D.cur.t:V.ed!=null&&D.prog[V.ed]?D.prog[V.ed].t:D.cur?D.cur.t:''}\"")
r("function toast(t){clearTimeout(tt);$('#toast').innerHTML=`<div class=\"toast\" role=\"status\">${esc(t)}</div>`;tt=setTimeout(()=>$('#toast').innerHTML='',2800)}","function toast(t,u){clearTimeout(tt);$('#toast').innerHTML=`<div class=\"toast\" role=\"status\"><span>${esc(t)}</span>${u?'<button data-a=\"undo\">Annuler</button>':''}</div>`;tt=setTimeout(()=>$('#toast').innerHTML='',u?5000:2800)}")
# rythme
r("[[2,'2 jours, 1 repos'],[3,'3 jours, 1 repos'],[1,'1 jour sur 2']]","[[1,'1 jour sur 2'],[2,'2 jours, 1 repos'],[3,'3 jours, 1 repos'],[4,'4 jours, 1 repos'],[5,'5 jours, 1 repos'],[6,'6 jours, 1 repos']]")
r("<p class=\"g s mt\">${r.m==='j'?pl(r.d.length","${r.m==='j'?`<div class=\"mt\">${r.d.map(i=>`<div class=\"row\" style=\"margin-bottom:8px\"><label for=\"ry${i}\" style=\"width:92px;margin:0;color:inherit\">${JL[i]}</label><select class=\"in f\" id=\"ry${i}\" data-rys=\"${i}\"><option value=\"\">Au choix de l’appli</option>${D.prog.map(s=>`<option value=\"${s.id}\"${(r.s||{})[i]===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></div>`).join('')}</div>`:''}<p class=\"g s mt\">${r.m==='j'?pl(r.d.length")
r("D.ry={m:'on',n:+d.n,d:D.ry.d}","D.ry={...D.ry,m:'on',n:+d.n}");r("D.ry={m:'j',n:D.ry.n,d:a.sort()}","D.ry={...D.ry,m:'j',d:a.sort()}")
r("function chartIn(e){",P+"\nfunction chartIn(e){")
r("${esc(xn(e))}, 3 séries à la fin de la séance.","${esc(xn(e))}, 3 séries à la fin de la séance. Tu pourras tout régler après.")
r("else scrollTo(0,0);tick()}","else scrollTo(0,0);const bk=$('.hs1 .blk'),bo1=bk&&bk.querySelector('.on');if(bo1)bk.scrollLeft=bo1.offsetLeft-bk.offsetLeft-bk.clientWidth/2+bo1.offsetWidth/2;tick()}")
open('app.js','w').write(s)
c=open('app.css').read()
c+='''.c4{--c:#23a566;--ci:#10231a}.c5{--c:#8b5cf6;--ci:#fff}.c6{--c:#f07a24;--ci:#1c1209}.c7{--c:#e64c93;--ci:#fff}.c8{--c:#1fb0ad;--ci:#08201f}
.pnm{display:flex;align-items:center;gap:12px;width:100%;padding:12px 16px;border-radius:16px;background:var(--acier);text-align:left}.pnm b{font-size:18px;overflow-wrap:anywhere}.pnm svg{width:20px;height:20px;fill:none;stroke:var(--gris);stroke-width:2;flex:none}
.pn,.hero2 h2,.hsn,.sh h2{overflow-wrap:anywhere}
.hcl{position:relative;display:block;margin:14px 0 0;color:inherit}.hcl input{width:100%;border:0;border-radius:16px;background:var(--c);color:var(--ci);font-size:26px;font-weight:850;font-stretch:118%;letter-spacing:-.03em;padding:12px 52px 13px 16px}.hcl input:focus{outline:3px solid var(--craie);outline-offset:2px}.hcl svg{position:absolute;right:16px;top:50%;margin-top:-11px;width:22px;height:22px;fill:none;stroke:var(--ci);stroke-width:2;stroke-linejoin:round;pointer-events:none}
.edt .ss.ed{margin:0;padding:4px 12px 10px}.xr{padding:6px 0 4px}.xr .em{width:100%}.xr .em b{font-size:16.5px;font-weight:650;line-height:1.25}.dt{width:28px;flex:none;color:var(--gris)}.dt svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;display:block}
.qr{display:flex;align-items:center;gap:8px;margin-top:4px}.ns{display:flex;align-items:center;border-radius:12px;background:var(--acier2);flex:none}.ns button{width:46px;height:46px;font-size:24px;font-weight:600;text-align:center}.ns b{min-width:74px;text-align:center;font-size:15px}.rp2{flex:1;min-height:46px;border-radius:12px;background:var(--acier2);font-size:15px;font-weight:650;text-align:center;padding:0 8px}
.qr.rs{margin-top:10px;padding-top:10px;border-top:1px solid var(--trait)}.qr.rs .ns{background:none}
.lk{display:flex;justify-content:center;padding:6px 0}.lk button{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;font-size:14px;font-weight:600;color:var(--gris)}.lk svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.lk.sep{padding:2px 0;border-top:1px solid var(--trait);margin-top:10px}
.or{display:flex;align-items:center;gap:6px;height:66px;margin-bottom:8px;padding:0 4px 0 12px;border-radius:14px;background:var(--acier);line-height:1.25;transition:transform .16s}.or .f{min-width:0}.or .f>span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.or b{font-size:15px;line-height:1.18;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.or br{display:none}.or .dot{margin-right:6px}.or .ar{width:38px}.or .ar:disabled{opacity:.25}.or.dg{transition:none;position:relative;z-index:2;background:var(--acier2);box-shadow:0 8px 24px rgb(0 0 0/.45)}
.gp{width:46px;height:62px;display:grid;place-items:center;touch-action:none;cursor:grab;flex:none}.gp svg{width:24px;height:24px;fill:none;stroke:var(--craie);stroke-width:2.6;stroke-linecap:round}
.pl2{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--acier2)}.pl2 svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.pl2.ok{background:var(--vert);color:#0d1f15}
.sws{display:flex;gap:10px;flex-wrap:wrap}.sws button{width:46px;height:46px;border-radius:50%;background:var(--c)}.sws .on{box-shadow:0 0 0 3px var(--fond),0 0 0 6px var(--craie)}
#toast,.toast,.toast button{pointer-events:auto}body:has(.ov) .toast,body:has(.ses) .toast{bottom:auto;top:calc(var(--st) + 10px);box-shadow:0 10px 30px rgb(0 0 0/.5)}.toast{display:flex;align-items:center;justify-content:space-between;gap:14px}.toast button{flex:none;min-height:44px;margin:-10px -6px -10px 0;padding:0 10px;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.pips{flex-wrap:wrap}.hs1 .blk{overflow-x:auto;scrollbar-width:none}.hs1 .blk button{flex:1 0 auto;min-width:54px}.tg b.num{min-width:58px;text-align:center}
'''
open('app.css','w').write(c)
