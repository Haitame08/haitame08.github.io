import re
s=open('app.js').read();P=open('prog15.js').read()
def r(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a[:160]);s=s.replace(a,b)
r("wel:0,loc:null,","wel:0,iok:0,inv:'',loc:null,")
r("\nfunction chartIn(e){",P+"\nfunction chartIn(e){")
P2="if(o[k]===undefined||";r(P2,"if(o[k]===undefined||(typeof F[k]==='number'&&typeof o[k]!=='number')||")
# plus aucun gestionnaire écrit dans le HTML : la page peut refuser tout script étranger
s=s.replace('onerror="phx(this)"','data-er="x"').replace('onerror="this.parentNode.remove()"','data-er="p"').replace('onerror="this.remove()"','data-er="r"')
r("""onload="if(this.naturalWidth<130)vfb(this,'${q.v}')" onerror="vfb(this,'${q.v}')\"""","""data-er="v" data-v="${q.v}\"""")
assert not re.search(r'on(error|load|click)="',s)
r("'use strict';\n","""'use strict';
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;const k=i.dataset.er;if(k==='x')phx(i);else if(k==='p')i.parentNode.remove();else if(k==='r')i.remove();else if(k==='v')vfb(i,i.dataset.v)},true);
document.addEventListener('load',e=>{const i=e.target;if(i.tagName==='IMG'&&i.dataset.er==='v'&&i.naturalWidth<130)vfb(i,i.dataset.v)},true);
""")
# le code QR en clair disparaît
s=re.sub(r",QR='[^']*'","",s,1)
i=s.index("share(){sheet('Partager 4THEWIN'");j=s.index("sendapp(){send('Voici",i);s=s[:i]+s[j:]
# programme et invitation dans le lien
r("/#p=([\\w-]{8,60000})/.exec(t)","/[#&]p=([\\w-]{8,60000})/.exec(t)")
i=s.index("function boot2(){");j=s.index("\n",s.index("addEventListener('hashchange'",i))
s=s[:i]+"""function boot2(){setTimeout(upd,3e3);if(LOCKED)return;const h=location.hash;if(!/[#&][pi]=/.test(h))return;const p=/[#&]p=/.test(h)?unpack(h):null,c=icode(h);if(p){SHP=p;if(!D.wel)V.w='r'}
  const go=()=>{if(p&&D.wel){render();A.rcvs()}else if(!D.wel)render()};if(!(IOS&&!inapp()))history.replaceState(null,'',location.pathname+location.search);if(c&&c!==D.inv)icheck(c).then(ok=>{if(ok){INV=c;if(!D.inv){D.inv=c;D.iok=1;save()}}go()});else go()}
addEventListener('hashchange',()=>{if(/[#&][pi]=/.test(location.hash))boot2()});"""+s[j:]
r("const vStart=()=>IOS&&","const vStart=()=>!D.iok?vGate():IOS&&")
r("""${SHP?`<div class="nop mt2"><p><b>Tu as reçu le programme « ${esc(SHP.n)} ».</b> Copie-le maintenant, tu le colleras à la première ouverture.</p><button class="btn sm mt" style="width:100%" data-a="cpprog">Copier le programme</button></div>`:''}""","""${D.inv?`<div class="nop mt2"><p><b>D’abord, copie ton invitation${SHP?` et le programme « ${esc(SHP.n)} »`:''}.</b> L’appli te la demandera à la première ouverture.</p><button class="btn p mt" data-a="cpprog">Copier l’invitation</button></div>`:''}""")
# verrou devant tout le reste
r("$('#app').innerHTML=V.how?","$('#app').innerHTML=LOCKED?vLock():V.how?")
r("function sheet(t,h){scstop();","function sheet(t,h,fo){if(LOCKED&&!fo)return;scstop();")
r("function closeS(){scstop();","function closeS(){NC=null;scstop();")
r("sessionStorage.setItem('maj',v);","sessionStorage.setItem('maj',v);if(LK&&!LOCKED)sessionStorage.setItem('ulk',NOW());")
r("let dayS=tod();","try{const u=+sessionStorage.getItem('ulk');sessionStorage.removeItem('ulk');if(LK&&u&&Math.abs(NOW()-u)<1e4)LOCKED=0}catch(e){}\nlet dayS=tod();")
r("async function boot3(bsv,has){let r=null;try{r=await dbx('readonly',s=>s.get('now'))}catch(e){}","async function boot3(bsv,has){let r=null;try{r=await dbx('readonly',s=>s.get('now'));if(!LK){const l=await dbx('readonly',s=>s.get('lk'));if(l&&l.h&&!LK){LK=l;LOCKED=1;try{localStorage.setItem(LKK,JSON.stringify(LK))}catch(e){}render()}}}catch(e){}")
r("filter(x=>x!=='now')","filter(x=>x!=='now'&&x!=='lk')")
r("load();mig();const HAD=","if(FR){document.body.textContent='Ouvre 4THEWIN directement, pas à l’intérieur d’un autre site.';throw new Error('cadre')}\nload();mig();const HAD=")
r("setTimeout(facego,350)}LKA=0}","setTimeout(facego,350)}LKA=0}\nif(LOCKED)setTimeout(()=>{if(LOCKED&&!document.hidden)facego()},600);")
# restauration : contrôle de forme, fichiers chiffrés
i=s.index("function importT(x){");j=s.index("\n",i)
s=s[:i]+"""function importT(x){try{let j=JSON.parse(x);if(j&&j.enc===1&&typeof j.d==='string'){EF=j;return sheet('Sauvegarde protégée',`<label for="dpw">Mot de passe du fichier</label><input class="in" id="dpw" type="password" autocomplete="current-password"><button class="btn p mt" data-a="decgo">Ouvrir</button>`)}if(j.v!==2||!Array.isArray(j.ses)||!Array.isArray(j.prog)||!j.prog.length)throw 0;const ph=j.pho,wl=j.wel,lc='loc'in j;j=clean(j);if(ph)j.pho=ph;if(!lc)delete j.loc;PK=j;ask('Remplacer tes données ?',`Cette sauvegarde contient ${pl(j.ses.length,'séance')}. Elle remplacera ce qui est sur ce téléphone.`,'Restaurer','impok')}catch(e){toast('Ce n’est pas une sauvegarde 4THEWIN.')}}"""+s[j:]
r("D=old(j);D.wel=1;mig();UN=[];UF=null;","const iv=D.inv;D=old(j);D.wel=1;D.iok=1;D.inv=D.inv||iv;mig();UN=[];UF=null;")
# réglages
r("${h('Tes données')}<div class=\"list\">","${h('Sécurité')}<div class=\"list\">${li('sec','Verrou et sécurité',LK?'activé':'désactivé')}</div>\n  ${h('Tes données')}<div class=\"list\">")
r("fais une sauvegarde avant. ","fais une sauvegarde avant. ")
open('app.js','w').write(s)
c=open('app.css').read()+'''
/* verrou */
.veil #app,.veil #sheet{visibility:hidden}.lock{min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:18px;max-width:420px;margin:auto;padding:calc(var(--st) + 48px) 24px calc(var(--sb) + 18px);text-align:center}.lock img{border-radius:22%;margin-bottom:16px}.lock h1{font-size:23px;margin-bottom:6px}.lock .tx{color:var(--gris);text-align:center}
.kd{display:flex;justify-content:center;gap:16px;margin:24px 0}.kd i{width:13px;height:13px;border-radius:50%;box-shadow:inset 0 0 0 1.8px var(--gris)}.kd .on{background:var(--craie);box-shadow:none}.kd.bad{animation:sk .32s}@keyframes sk{25%{transform:translateX(-9px)}75%{transform:translateX(9px)}}
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%;max-width:300px;margin:0 auto}.kp button{height:68px;border-radius:34px;background:var(--acier);font-size:27px;font-weight:500;text-align:center;display:grid;place-items:center}.sh .kp button{background:var(--acier2)}.kp button:active{background:var(--trait)}.kp .kx,.sh .kp .kx{background:none}.kp svg{width:30px;height:30px;fill:none;stroke:var(--craie);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tgs{width:50px;height:30px;border-radius:15px;background:var(--trait);position:relative;flex:none;transition:background .15s}.tgs:after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .15s}.tgs.on{background:var(--vert)}.tgs.on:after{transform:translateX(20px)}.li>svg{width:22px;height:22px;fill:none;stroke:var(--vert);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;flex:none}.li .plate,.li>svg[width]{stroke:unset}
@media(max-height:640px){.kp button{height:56px}.lock{padding-top:calc(var(--st) + 20px)}}
'''
c=c.replace(".li>svg{width:22px",".li>svg:not([width]){width:22px").replace(".li .plate,.li>svg[width]{stroke:unset}","")
c=c.replace('viewBox="10 2 80 202"','')
open('app.css','w').write(c)
