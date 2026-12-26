import re
s=open('app.js').read();P=open('prog14.js').read()
def r(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a[:160]);s=s.replace(a,b)
def cutf(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);i=s.index(a);j=s.index(b,i);s=s[:i]+s[j:]
cutf("function vHome(){","// choses à faire :")
cutf("/* ciel : couleur, soleil","/* frise de la semaine et mois */")
cutf("function body(side,rc){","/* une couleur et un petit corps")
r("// les supersets d'une séance, chaque exercice se touche pour le changer\nconst sup=","// \nconst sup0=")
r("\nfunction chartIn(e){",P+"\nfunction chartIn(e){")
r("""<div style="padding-top:22px">${plate(236,n,'séries',Math.round(s.dur),'min')}</div><h1 class="mt2" style="font-size:36px;font-stretch:122%">${esc(s.n)}, c’est plié</h1>""","""<div class="card sc fin"><div class="sct" style="margin:0"><div class="f"><h1>${esc(s.n)}</h1><p class="sub">Séance terminée</p><div class="fst"><b class="num">${fr(n)}</b> séries<br><b class="num">${Math.round(s.dur)}</b> min</div></div>${mfig({b:s.ex.map(y=>({x:[y.e]}))})}</div></div>""")
# programme
i=s.index('<div class="pcs mt2">${D.prog.map(');j=s.index("</div>\n",i)
s=s[:i]+"""<div class="pcs mt2">${D.prog.map((s,i)=>`<button class="card sc pc ${s.t}" data-a="edit" data-i="${i}"><span class="f"><b class="pn">${esc(s.n)}</b><span class="sub">${esc(s.f||mlist(s))}</span><span class="st num">${s.b.length?`${pl(nSet(s.b),'série')}, ${mins(s.b)} min`:'À remplir'}</span></span>${s.b.length?mfig(s):''}</button>`).join('')}"""+s[j:]
r("""<h2>Séries par muscle et par cycle</h2><p class="g s" style="margin-bottom:14px">Une série compte pour moitié sur les muscles secondaires.</p>""","""<h2>Séries par muscle et par cycle</h2><p class="g s" style="margin-bottom:12px">Une série compte pour moitié sur les muscles secondaires.</p><div class="card">""")
r("""<b class="num" style="width:34px;text-align:right">${fr(c[m]||0)}</b></div>`).join('')}`}""","""<b class="num" style="width:34px;text-align:right">${fr(c[m]||0)}</b></div>`).join('')}</div>`}""")
# repas
i=s.index("""<h2 style="margin:22px 0 0">${cap(nice(d))}</h2>""");j=s.index("""<div class="row mt" style="gap:10px"><button class="btn p" data-a="addfood">""",i)
s=s[:i]+"""<section class="card"><div class="ch1"><h2>${cap(nice(d))}</h2><span class="g s num">${T?`${fr(e.k,0)} sur ${fr(T.k,0)} kcal`:''}</span></div>${T?nut(e,T):`<div class="big num">${fr(e.k,0)} kcal</div><p class="g s">${fr(e.p,0)} g de protéines</p><button class="btn sm mt" data-a="profile">Calculer mes besoins</button>`}</section>
  """+s[j:]
r("""</button></div><button class="btn idb mt" data-a="idees"><span aria-hidden="true">👨‍🍳</span>Trouver une idée de repas</button>""","""</button></div><button class="btn sm mt1b" data-a="idees">Trouver une idée de repas</button>""")
r("""<h2>Pour finir la journée</h2><p class="g s" style="margin-bottom:8px">Il te manque ${fr(lf.p,0)} g de protéines. Une de ces portions t’en rapproche :</p><div class="list">""","""<section class="card"><div class="ch1"><h2>Pour finir la journée</h2></div><p class="g s">Il te manque ${fr(lf.p,0)} g de protéines. Une de ces portions t’en rapproche :</p><div class="list">""")
r("""<b class="num">+${fr(f[2]*q/100,0)} g</b></button>`).join('')}</div>`:''}""","""<b class="num">+${fr(f[2]*q/100,0)} g</b></button>`).join('')}</div></section>`:''}""")
r("""return q.length?`<h2 class="row sp"><span>${m}</span>""","""return q.length?`<section class="card ml"><h2 class="row sp"><span>${m}</span>""")
r("""data-a="keep" data-n="${i}">Garder ce repas pour le remettre d’un geste</button>`:''}`:''}""","""data-a="keep" data-n="${i}">Garder ce repas</button>`:''}</section>`:''}""")
r("""<button class="lnk" data-a="keep\"""","""<button class="tx" data-a="keep\"""")
# progrès : tout dans des cartes
r("""<h2 style="margin:18px 0 0">Tout le corps</h2><div id="wb" data-m="all">""","""<section class="card"><div class="ch1"><h2>Tout le corps</h2></div><div id="wb" data-m="all">""")
r("""</button>`).join('')}</div>${ws.length<2?'<p class="g s mt">C’est ta première semaine. La courbe se trace dès la deuxième.</p>':''}
  <h2>Chaque muscle</h2>""","""</button>`).join('')}</div>${ws.length<2?'<p class="g s mt">C’est ta première semaine. La courbe se trace dès la deuxième.</p>':''}</section>
  <h2>Chaque muscle</h2>""")
r("""text-align:right${W.met==='for'&&e""","""text-align:right;white-space:nowrap${W.met==='for'&&e""")
r('<meta name="theme-color" content="#191b20">','<meta name="theme-color" content="#121317">',0)
open('app.js','w').write(s)
c=open('app.css').read()
i=c.index(':root{');j=c.index('\n',i)
c=c[:i]+':root{--fond:#121317;--acier:#1d1f25;--acier2:#2a2d35;--trait:#30333c;--craie:#f3f2ef;--gris:#9da1ab;--rouge:#e5484d;--bleu:#3f7bf0;--jaune:#eab22f;--vert:#4cc38a;--c:var(--rouge);--ci:#fff;--k:#ff6a6e;--sb:env(safe-area-inset-bottom,0px);--st:env(safe-area-inset-top,0px)}'+c[j:]
c+=open('v14.css').read()
open('app.css','w').write(c)
b=open('../build.py').read().replace('#191b20','#121317');open('../build.py','w').write(b)
