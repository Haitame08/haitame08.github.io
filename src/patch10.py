import re
s=open('app.v9.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
# images : l'ancien bloc Wikimedia disparaît
i=s.index("/* ---------- vraies photos (Wikimedia Commons)");j=s.index("async function credits()");j=s.index("\n",j)+1
s=s[:i]+open('photo10.js').read()+open('scan.js').read()+s[j:]
i=s.index("const mini=e=>{");j=s.index("const real=e=>")
s=s[:i]+"""const mini=e=>{const b=bs(e),m=mus(e),p=vth(e),d=mini0(e);return PH[b]?`<span class="mi" style="--m:${MC[m]}"><img src="${PH[b]}" alt="">${fig(m,'xs')}</span>`:p||d?`<span class="mi${p?' '+p.k:''}" style="--m:${MC[m]}">${d||'<i></i>'}${p?`<img class="rp" loading="lazy" decoding="async" src="${esc(p.p)}" alt=""${p.y?` data-y="${p.y}"`:''} onerror="phx(this)">`:''}${fig(m,'xs')}</span>`:fig(m,'mi0')};
"""+s[j:]
i=s.index("const real=e=>");j=s.index("\n",i)
s=s[:i]+"""const real=e=>{const x=X0(bs(e)),o=xo(e),m=MD[bs(e)];return'https://www.google.com/search?udm=2&q='+encodeURIComponent(m?`${m[0].startsWith(o.br.split(' ')[0])?'':o.br+' '}${m[0].replace(/ \\((pecs|épaules)\\)/,'')} ${m[1]} machine`:`${x[0]} musculation ${x[3]==='disques'?'machine':x[3]}`)};"""+s[j:]
r("p=PH[b],q=mp(e);if(!p&&q)setTimeout(crshow,60);return","p=PH[b],q=mdl(e);return")
i=s.index("  ${p?`<img class=\"ph1\" src=\"${p}\"");j=s.index("  <h3 class=\"mt2\">Ce que ça travaille</h3>",i)
s=s[:i]+"""  ${p?`<img class="ph1" src="${p}" alt="Ta photo de la machine">`:''}${q?mview(q):''}
  <div class="row mt" style="gap:8px">${q&&!q.st?`<a class="btn sm f" href="${esc(q.u)}" target="_blank" rel="noopener">${esc(q.br==='Hammer Strength'?'Hammer':q.br)} ↗</a>`:q?'':`<a class="btn sm f" href="${esc(real(e))}" target="_blank" rel="noopener">Plus de photos ↗</a>`}<label class="btn sm f" style="margin:0;color:inherit;cursor:pointer">${p?'Changer ma photo':'Ma photo'}<input class="sr" type="file" accept="image/*" data-mph="${esc(b)}"></label>${p?`<button class="ar" aria-label="Supprimer ma photo" data-a="mphdel" data-e="${esc(e)}"><svg viewBox="0 0 24 24">${I.del}</svg></button>`:''}</div>
"""+s[j:]
r("${g?`<h3 class=\"mt2\">Comment faire</h3>${g.im?","${g&&!(q&&q.v)?`<h3 class=\"mt2\">Comment faire</h3>${g.im&&(!q||q.st)?")
r("<b>Comment faire l’exercice</b>","<b>Voir la machine et l’exercice</b>")
r("mphdel(d){","mplay(d,e){mplay(e.target.closest('button'))},\nmphdel(d){")
r("`${cap(o.f)}. ${o.br}, gamme ${esc(o.tg)}`:matl(y[3])","`${cap(o.f)}. ${o.br}${(MD[bs(e)]||[])[1]?', référence '+esc(MD[bs(e)][1]):''}, ${y[3]==='disques'?'à disques':'à poids guidés'}`:matl(y[3])")
# scanner
r("function closeS(){","function closeS(){scstop();")
r("function sheet(t,h){","function sheet(t,h){scstop();")
r("sheet('Ajouter un aliment',`<label for=\"fq\">","sheet('Ajouter un aliment',`<button class=\"btn p scb\" data-a=\"scan\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7.500 8v8M10.500 8v8M13.500 8v8M16.500 8v8\"/></svg>Scanner un code-barres</button><label for=\"fq\" class=\"mt2\">")
r("Valeurs moyennes. Si tu as l’étiquette du produit, crée l’aliment avec ses chiffres.","Valeurs moyennes. Pour les chiffres exacts d’un produit emballé, scanne son code-barres.")
r("<button class=\"btn p mt\" data-a=\"addfood\">Ajouter un aliment</button>","<div class=\"row mt\" style=\"gap:10px\"><button class=\"btn p\" data-a=\"addfood\">Ajouter un aliment</button><button class=\"btn wh sq\" data-a=\"scan\" aria-label=\"Scanner un code-barres\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7.500 8v8M10.500 8v8M13.500 8v8M16.500 8v8\"/></svg></button></div>")
r("function fqty(){const{f,q}=FS;sheet(f[0],`<label for=\"fg\">","const n100=f=>`<div class=\"n4\">${[['kcal',fr(f[1],0),''],['protéines',fr(f[2]),'p'],['glucides',fr(f[3]),'g'],['lipides',fr(f[4]),'l']].map(([n,v,c])=>`<span class=\"${c}\"><b class=\"num\">${v}${c?' g':''}</b>${n}</span>`).join('')}</div>`;\nfunction fqty(){const{f,q}=FS,im=f[8]&&/^https:\\/\\/images\\.openfoodfacts\\.org\\//.test(f[8]);sheet(f[0],`<div class=\"fh\">${im?`<img class=\"pi\" src=\"${esc(f[8])}\" alt=\"\" onerror=\"this.remove()\">`:fph(f[0],' xl')}<div class=\"f\"><p class=\"g s\" style=\"margin-bottom:6px\">Pour 100 g</p>${n100(f)}</div></div>${f[9]?`<p class=\"g s\" style=\"margin-bottom:12px\">Code ${esc(f[9])}${im||FS.neu?', <a href=\"https://fr.openfoodfacts.org/produit/'+esc(f[9])+'\" target=\"_blank\" rel=\"noopener\">fiche Open Food Facts</a>. Remplie par des volontaires : compare avec l’étiquette.':''}</p>`:''}<label for=\"fg\">")
r("FS.i!=null?a[FS.i]=o:a.push(o);save();","FS.i!=null?a[FS.i]=o:a.push(o);if(FS.neu){D.mine=D.mine.filter(z=>z[9]!==f[9]);D.mine.unshift(f);toast('Ajouté. Le prochain scan sera immédiat, même sans réseau.')}save();")
r("fnew(){sheet(","fnew(){SCN=null;sheet(")
r("num(val('q'))||100,'1 portion'];D.mine.unshift(f);","num(val('q'))||100,'1 portion'];if(SCN){f.push(null,SCN.im,SCN.c);SCN=null}D.mine.unshift(f);")
r("addfood:fsheet,","addfood:fsheet,scan(){const h=new Date(NOW()).getHours();if(!$('.ov'))FM=h<11?0:h<15?1:h<18?2:3;scan()},scre(d){product(d.c)},sccode(){const g=gtin($('#cc').value);g?product(g):toast('Ce numéro n’est pas complet, ou un chiffre est faux.')},sclight(){const t=SC&&SC.st&&SC.st.getVideoTracks()[0];if(t){SC.on=!SC.on;t.applyConstraints({advanced:[{torch:SC.on}]}).catch(()=>{})}},")
r("if('mph'in d&&e.target.files[0])","if('scf'in d&&e.target.files[0])scfile(e.target.files[0]);if('mph'in d&&e.target.files[0])")
r("document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(tod()!==dayS)","document.addEventListener('visibilitychange',()=>{if(document.hidden){if($('#cam'))scstop();return}if($('#cam')&&!SC&&!$('#cam.off'))sccam();if(tod()!==dayS)")
r("if(e.key==='Enter'&&e.target.dataset.in)","if(e.key==='Enter'&&e.target.id==='cc')A.sccode();if(e.key==='Enter'&&e.target.dataset.in)")
# préchargement hors ligne : images d'aliments et lecteur de codes
i=s.index("const P=await caches.open('pho-4tw-1')");j=s.index("}catch(e){}},5e3);",i)
s=s[:i]+"caches.delete('pho-4tw-1');for(const u of[...new Set(FA)].map(n=>IB+'a/'+n+'.webp').concat(ZB+'zxing.js',ZB+'zxing_reader.wasm'))if(!await c.match(u)){const r=await fetch(u);if(r.ok&&/image|script|wasm/.test(r.headers.get('content-type')))await c.put(u,r)}"+s[j:]
for bad in('MP[','PF[','FP[','mth(','fth(','fem('):assert bad not in s,bad
open('app.js','w').write(s)
c=open('app.v9.css').read()+"""
.fe{background:none;width:52px;height:52px;border-radius:0;overflow:visible}.fe>img{object-fit:contain;background:none}.fe>img.pr{border-radius:10px;background:#fff}.fe>svg{width:26px}
.fe.xl{width:92px;height:92px}.rq{overflow:visible;width:78px;height:62px}
.rq.n3>img:nth-child(1),.rq.n2>img:nth-child(1){right:auto;left:0;top:0;width:68%;height:82%}.rq.n2>img:nth-child(2){left:42%;top:30%;width:58%;height:70%}.rq.n3>img:nth-child(2){left:50%;top:0;width:50%;height:56%}.rq.n3>img:nth-child(3){left:38%;top:44%;width:56%;height:56%}
.rh .rq{border-radius:0}
.mi>.rp{object-position:50% 45%}.mi.ph{background:#fff;border-radius:13px}.mi.ph>.rp{object-fit:contain;background:#fff}.li .mi.yt{width:112px;height:67px}.li .mi.ph{width:112px;height:84px}.mi.zz>.rp{transform:scale(1.9)}.mph{margin:0 0 10px;border-radius:18px;overflow:hidden;background:#fff}.mph img{display:block;width:100%;height:270px;object-fit:contain}.mph.g img{height:auto;aspect-ratio:8/5;object-fit:cover}.vid img.of{object-fit:contain;background:#fff}.mi.yt .fig,.mi.ph .fig{width:26px;height:26px;border-radius:8px}
.vid{position:relative;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#0f1114;margin-bottom:10px}.vid img,.vid iframe,.vid button{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}.vid img{object-fit:cover}.vid span{position:absolute;left:12px;right:12px;bottom:14px;text-align:center;color:#f4f2ed;font-weight:600}.vid i{position:absolute;left:50%;top:50%;width:66px;height:66px;margin:-33px;border-radius:50%;background:#191b20d9}.vid i:after{content:"";position:absolute;left:26px;top:20px;border:13px solid transparent;border-left:20px solid #f4f2ed;border-right:0}
.cam{position:relative;aspect-ratio:4/3;border-radius:20px;overflow:hidden;background:#0f1114}.cam video{width:100%;height:100%;object-fit:cover}.cam .vz{position:absolute;inset:22% 9%;border-radius:16px;box-shadow:0 0 0 999px #0f111480,inset 0 0 0 3px var(--craie)}.cam p{position:absolute;left:12px;right:12px;bottom:10px;text-align:center;font-weight:650;font-size:15px}.cam .chip{position:absolute;right:10px;top:10px;min-height:44px}.cam.off{aspect-ratio:auto;padding:22px 12px}.cam.off video,.cam.off .vz{display:none}.cam.off p{position:static}
.scb{display:flex;align-items:center;justify-content:center;gap:10px}.scb svg,.sq svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}.btn.sq{width:58px;flex:none;padding:0;display:grid;place-items:center}
.fh{display:flex;align-items:center;gap:16px;margin-bottom:16px}.pi{width:92px;height:112px;object-fit:contain;border-radius:14px;background:#fff;padding:6px;flex:none}
.n4{display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;font-size:14px;color:var(--gris)}.n4 b{display:block;font-size:20px;line-height:1.15;color:var(--craie)}
.ld{display:grid;place-items:center;gap:14px;padding:46px 0}.ld i{width:44px;height:44px;border-radius:50%;border:5px solid var(--acier2);border-top-color:var(--c);animation:ldr 1s linear infinite}@keyframes ldr{to{transform:rotate(1turn)}}
"""
open('app.css','w').write(c)
