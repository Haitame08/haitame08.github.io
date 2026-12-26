s=open('app.js').read();P=open('prog13.js').read()
def r(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a[:160]);s=s.replace(a,b)
# nombres avec espace des milliers
r("const n=parseFloat(String(v??'').replace(',','.'))","const n=parseFloat(String(v??'').replace(/\\s/g,'').replace(',','.'))")
# enregistrement
i=s.index("function save(){try{");j=s.index("\n",i)
s=s[:i]+"""let BIG=0,IDOK=0;try{BIG=+localStorage.getItem(KEY+'_big')||0}catch(e){}
const rnd=(k,v)=>typeof v==='number'&&!Number.isInteger(v)?Math.round(v*100)/100:v;
function save(){D.sv=Math.max(NOW(),(D.sv||0)+1);const t=JSON.stringify(D,rnd);if(!BIG){if(t.length<21e5)try{localStorage.setItem(KEY,t);memOnly=false}catch(e){try{localStorage.removeItem(KEY+'_bak');localStorage.setItem(KEY,t);memOnly=false}catch(_){BIG=1}}else BIG=1;if(BIG)try{localStorage.setItem(KEY+'_big','1')}catch(e){}}mirror(t)}"""+s[j:]
r("load();mig();try{if(localStorage.getItem(KEY))localStorage.setItem(KEY+'_bak',JSON.stringify(D))}catch(e){}","load();mig();const HAD=(()=>{try{return!!localStorage.getItem(KEY)}catch(e){return false}})();")
r("render();boot2();\nmeteo();","if(BIG)$('#app').innerHTML='<main class=\"w\"></main>';else{render();boot2()}\nboot3(D.sv||0,HAD).then(()=>{if(BIG){render();boot2()}});\nmeteo();")
# séance : vraie durée, double appui, série à corriger
r("c.b[n.i].s[n.j].push(s);after(n)}","c.b[n.i].s[n.j].push(s);c.la=NOW();c.lst=[n.i,n.j,c.b[n.i].s[n.j].length-1];after(n)}")
r("at:c.date?pd(c.date).getTime()+18*36e5:NOW()","at:c.date?pd(c.date).getTime()+18*36e5:c.la||NOW()")
r("Math.min(240,(NOW()-c.at)/6e4)","Math.max(1,Math.min(240,((c.la||NOW())-c.at)/6e4))")
r("ok(){audio();log()}","ok(){if(NOW()-OKT<600)return;OKT=NOW();audio();log()}")
r("rend(){D.cur.rest=null;","rend(){OKT=NOW();audio();D.cur.rest=null;")
r("const A={\n","let OKT=0;\nconst A={\n")
r("if(l<=0){c.rest=null;save();beep();render()}","if(l<=0){c.rest=null;OKT=NOW();save();if(l>-8)beep();render()}")
r("k.textContent=mmss((NOW()-c.at)/1e3)","{const t=(NOW()-c.at)/1e3;k.textContent=t<36e3?mmss(t):cap(nice(ds(new Date(c.at))))}")
r("""<div class="row"><button class="btn" data-a="radd" data-n="-15">""","""${c.lst&&c.b[c.lst[0]]&&okS((c.b[c.lst[0]].s[c.lst[1]]||[])[c.lst[2]])?`<button class="btn sm rcx" data-a="edset" data-i="${c.lst[0]}" data-j="${c.lst[1]}" data-k="${c.lst[2]}">Noté : ${setT(c.b[c.lst[0]].x[c.lst[1]],c.b[c.lst[0]].s[c.lst[1]][c.lst[2]])}. Corriger</button>`:''}<div class="row"><button class="btn" data-a="radd" data-n="-15">""")
r("""<div class="goal"><div><span>${dn.length?'Série d’avant':'Dernière fois'}</span>""","""<div class="goal"><div${dn.length?` role="button" tabindex="0" data-a="sets" data-i="${n.i}"`:''}><span>${dn.length?'Série d’avant, corriger':'Dernière fois'}</span>""")
r("edsetok(d){const r=Math.round(num(val('r')));if(r<1)return toast('Indique au moins 1 répétition.');","edsetok(d){const r=Math.round(num(val('r'))),w1=num(val('w'));if(r<1||r>500)return toast('Vérifie les répétitions.');if(w1<0||w1>999||(!w1&&!bw(D.cur.b[d.i].x[d.j])))return toast('Vérifie la charge.');")
r("if(r<1)return toast('Indique au moins 1 répétition.');if(w===0","if(r<1||r>500)return toast('Vérifie les répétitions.');if(w<0||w>999)return toast('Vérifie la charge.');if(w===0")
# séance oubliée ouverte
r("""<h2>${esc(D.cur.n)}</h2><p class="g">En cours, tout est gardé.</p></div></div><button class="btn p ${D.cur.t}" data-a="resume">Reprendre la séance</button>""","""<h2>${esc(D.cur.n)}</h2><p class="g">${NOW()-(D.cur.la||D.cur.at)>108e5&&!D.cur.date?'Commencée '+nice(ds(new Date(D.cur.at)))+', jamais terminée.':'En cours, tout est gardé.'}</p></div></div>${NOW()-(D.cur.la||D.cur.at)>108e5&&!D.cur.date&&D.cur.b.some(b=>b.s.flat().some(okS))?`<button class="btn p ${D.cur.t}" data-a="finish">L’enregistrer telle quelle</button><button class="btn o mt" data-a="resume">La reprendre</button>`:`<button class="btn p ${D.cur.t}" data-a="resume">Reprendre la séance</button>`}""")
# coach : la bonne charge
r("const up=nx.b.flatMap(b=>b.x.filter(e=>sugb(b,e).up));","const up=nx.b.flatMap(b=>b.x.filter(e=>sugb(b,e).up).map(e=>[e,sugb(b,e).w]));")
r("up.map(e=>`${xn(e)} : ${fr(sug(e).w,2)} kg`)","up.map(([e,w])=>`${xn(e)} : ${fr(w,2)} kg`)")
# objectifs en brouillon
r("function profile(){const p=D.pr,","let PF={};function profile(){const p=PF={...D.pr},")
# annuler, sur n'importe quelle suppression
r("${u?'<button data-a=\"undo\">Annuler</button>':''}</div>`;","${u?`<button data-a=\"${typeof u==='function'?'undo1':'undo'}\">Annuler</button>`:''}</div>`;if(typeof u==='function')UF=u;")
# historique complet
r("D.ses.slice(0,80).map((s,i)=>","D.ses.slice(0,V.hn||80).map((s,i)=>")
r("""${Math.round(s.dur)} min</span></button>`).join('')}</div>`:'<p class="g">Aucune séance""","""${Math.round(s.dur)} min</span></button>`).join('')}</div>${D.ses.length>(V.hn||80)?'<button class="btn o mt" data-a="hmore">Voir les plus anciennes</button>':''}`:'<p class="g">Aucune séance""")
# repas : un « + » par repas, et le repas d'hier d'un geste
r("addfood:fsheet,scan()","addfood(d){fsheet();if(d&&d.n!=null)FM=+d.n},scan()")
r("""<h2 class="row sp"><span>${m}</span><span class="g s num">${fr(sumF(q.map(z=>z[0])).k,0)} kcal</span></h2>""","""<h2 class="row sp"><span>${m}</span><span class="row" style="gap:10px"><span class="g s num">${fr(sumF(q.map(z=>z[0])).k,0)} kcal</span><button class="ar" aria-label="Ajouter à ce repas : ${m}" data-a="addfood" data-n="${i}"><svg viewBox="0 0 24 24">${I.plus}</svg></button></span></h2>""")
r("${sg.length?`<h2>Pour finir la journée</h2>","${(()=>{const y=D.food[plus(d,-1)]||[],z=M.map((m,i)=>[m,i,y.filter(x=>x.m===i)]).filter(([,i,q])=>q.length&&!a.some(x=>x.m===i));return z.length&&d<=tod()?`<p class=\"g s mt2\" style=\"margin-bottom:8px\">Remettre comme la veille</p><div class=\"hs\">${z.map(([m,i,q])=>`<button class=\"chip\" data-a=\"yest\" data-n=\"${i}\">${m}, ${fr(sumF(q).k,0)} kcal</button>`).join('')}${!a.length&&z.length>1?'<button class=\"chip\" data-a=\"copyday\">Toute la journée</button>':''}</div>`:''})()}\n  ${sg.length?`<h2>Pour finir la journée</h2>")
r("""${(D.food[plus(d,-1)]||[]).length&&!a.length?`<button class="btn o mt" data-a="copyday">Copier la veille</button>`:''}`}""","`}")
# météo : secours, soleil calculé
r("const ab=new AbortController(),to=setTimeout(()=>ab.abort(),12e3);let ok=0;","const ab=new AbortController(),to=setTimeout(()=>ab.abort(),8e3);let ok=0;")
r("(!force&&MT&&NOW()-MT.at<30*6e4)","(!force&&MT&&NOW()-MT.at<(MT.src==='met'?180:30)*6e4)")
r("ok=1}catch(e){}clearTimeout(to);if(ok)redraw();mtBusy=0}","ok=1}catch(e){}clearTimeout(to);if(!ok&&(!MT||NOW()-MT.at>108e5)){const m=await meteo2(k);if(m&&D.loc&&k===D.loc.la+','+D.loc.lo){MT=m;try{localStorage.setItem(MK,JSON.stringify(MT))}catch(e){}ok=1}}mtBusy=0;if(ok)redraw();else if(D.loc&&k!==D.loc.la+','+D.loc.lo)meteo()}")
r("up=q?hh(q.up):7.5,dn=q?hh(q.dn):18.5;","S0=sun(D.loc?D.loc.la:46.5,D.loc?D.loc.lo:2.5,day),up=q?hh(q.up):S0.up,dn=q?hh(q.dn):S0.dn;")
r("r=h.find(x=>x.p>=60)","r=h.find(x=>x.p>=60||x.r)")
r("${WT(MT.c)[0]}, ressenti ${Math.round(MT.f)}°, vent","${WT(MT.c)[0]}${MT.f==null?'':`, ressenti ${Math.round(MT.f)}°`}, vent")
r("""Données <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>, mises""","""Données ${MT.src==='met'?'<a href="https://www.met.no/en" target="_blank" rel="noopener">MET Norway</a> (CC BY 4.0)':'<a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>'}, mises""")
r("Seule ta ville part vers Open-Meteo pour la météo.","Seule la position de ta ville part vers Open-Meteo, ou MET Norway en secours, pour la météo.")
r("Seule ta ville part vers Open-Meteo, pour la météo. Tes photos de machines ne sont pas dans la sauvegarde.","Seule la position de ta ville part vers Open-Meteo, ou MET Norway en secours, pour la météo.")
r("return d?`Entre ${Math.round(d.lo)}° et ${Math.round(d.hi)}° aujourd’hui.`:''}","const e=MT.d.find(x=>x.d===plus(tod(),1));if(e&&(MT.src==='met'&&new Date(NOW()).getHours()>=12||!d||Math.round(d.lo)===Math.round(d.hi)))return`Demain, de ${Math.round(e.lo)}° à ${Math.round(e.hi)}°.`;return d?`Entre ${Math.round(d.lo)}° et ${Math.round(d.hi)}° aujourd’hui.`:''}")
# changement de jour
r("if(tod()!==dayS){dayS=tod();V.day=null;V.wk=null}redraw();meteo()","newday();redraw();meteo()")
r("if(document.hidden){if($('#cam'))scstop();return}","if(document.hidden){AWAY=NOW();flush();if($('#cam'))scstop();return}")
# sauvegarde avec photos, copies automatiques
r("function exportD(){const t=JSON.stringify(D),","function exportD(){const t=JSON.stringify(Object.keys(PHR).length&&!FR?{...D,pho:phexp()}:D,rnd),")
r("k.forEach((x,i)=>PH[x]=","k.forEach((x,i)=>PHR[x]=v[i]);k.forEach((x,i)=>PH[x]=")
r("await phdb('readwrite',st=>st.put(a,id));","await phdb('readwrite',st=>st.put(a,id));PHR[id]=a;")
r("URL.revokeObjectURL(PH[b]);delete PH[b];","URL.revokeObjectURL(PH[b]);delete PH[b];delete PHR[b];")
r("${li('paste','Coller une sauvegarde')}<button class=\"li\" data-a=\"wipe\">","${li('copies','Copies automatiques','5 derniers jours')}${li('paste','Coller une sauvegarde')}<button class=\"li\" data-a=\"wipe\">")
r("Séances, repas et réglages seront supprimés de ce téléphone.","Séances, repas, réglages, photos et copies automatiques seront supprimés de ce téléphone.")
r("Il remplacera ce qui est sur ce téléphone.","Elle remplacera ce qui est sur ce téléphone.")
r("\nfunction chartIn(e){",P+"\nfunction chartIn(e){")
open('app.js','w').write(s)
c=open('app.css').read()
c+='''.sx{padding:13px 0;border-bottom:1px solid var(--trait)}.done .pls{min-width:46px;text-align:center;justify-content:center;font-weight:800}.rcx{width:100%;margin-bottom:10px}.goal [data-a]{cursor:pointer}
'''
open('app.css','w').write(c)
