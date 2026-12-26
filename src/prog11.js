/* ---------- programme entièrement modifiable ---------- */
Object.assign(I,{undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',link:'<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 6 6l1-1"/>',cutl:'<path d="M9 7H7a5 5 0 0 0 0 10h2M15 7h2a5 5 0 0 1 0 10h-2"/>',grip:'<path d="M5 9h14M5 15h14"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/>'});
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const SCOL=[['push','Rouge'],['pull','Bleu'],['leg','Jaune'],['c4','Vert'],['c5','Violet'],['c6','Orange'],['c7','Rose'],['c8','Turquoise']];
const sid=()=>'s'+NOW().toString(36)+Math.random().toString(36).slice(2,6),clone=o=>JSON.parse(JSON.stringify(o));
// un bloc = un exercice seul ou un superset ; on le découpe en morceaux pour le modifier, puis on le recolle
const parts=b=>b.x.map((e,j)=>({...bo(b,e),e,n:nk(b,j)}));
function mkb(ps,r){const k=Math.max(...ps.map(p=>p.n)),b={k,x:ps.map(p=>p.e),r},o={};ps.forEach(p=>{const q={};if(p.n!==k)q.n=p.n;['g','w','t'].forEach(z=>{if(p[z]!=null&&p[z]!=='')q[z]=p[z]});if(Object.keys(q).length)o[p.e]=q});if(Object.keys(o).length)b.o=o;return b}
function repl(b,old,e){if(old===e||b.x.includes(e)||!b.x.includes(old))return false;const s=b.s,n=mkb(parts(b).map(p=>p.e===old?{e,n:p.n,g:p.g}:p),b.r);delete b.o;Object.assign(b,n);if(s)b.s=s;return true}
const newb=e=>({k:3,x:[e],r:X(e)[4]===G?90:75});
// ce que travaille la séance : ton texte, sinon les muscles qui ont le plus de séries
function sf(s){if(s.f)return s.f;const c={};s.b.forEach(b=>b.x.forEach((e,j)=>c[mus(e)]=(c[mus(e)]||0)+nk(b,j)));const a=Object.entries(c).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([m],i)=>i?MU[m].toLowerCase():MU[m]);return a.length?a.join(', '):'Vide pour l’instant'}
// toute modification passe ici : on garde l'état d'avant pour pouvoir annuler, et l'historique reste relié aux bonnes séances
let UN=[],UK='',UT=0;
const snap=()=>JSON.stringify({prog:D.prog,pn:D.pn,progs:D.progs,cal:D.cal,pos:D.pos,ry:D.ry});
function keepU(key=''){if(!key||key!==UK||NOW()-UT>4e3){UN.push(snap());if(UN.length>40)UN.shift()}UK=key;UT=NOW()}
function reprog(fn){const ids=D.prog.map(s=>s.id),cal={},ps=ids[D.pos];for(const d in D.cal)cal[d]=typeof D.cal[d]==='number'?ids[D.cal[d]]:D.cal[d];fn();relink(cal,ps)}
function relink(cal,ps){const ix=id=>D.prog.findIndex(s=>s.id===id);D.ses.forEach(s=>{if(s.sid)s.pi=ix(s.sid)});D.cal={};for(const d in cal){if(cal[d]==='off')D.cal[d]='off';else{const i=ix(cal[d]);if(i>=0)D.cal[d]=i}}D.pos=Math.max(0,ix(ps));if(D.cur)D.cur.pi=ix(D.cur.sid)}
function ch(fn,msg,o={}){keepU(o.key);reprog(fn);if(V.ed!=null&&!D.prog[V.ed])V.ed=null;save();if(!o.open)closeS();render(1);if(msg)toast(msg,1)}
const busy=id=>D.cur&&D.cur.sid===id;
const ES=()=>D.prog[V.ed];

/* écran Programme */
function vProg(){const c={};D.prog.forEach(s=>s.b.forEach(b=>b.x.forEach((e,j)=>{const x=X(e),n=nk(b,j);c[x[1]]=(c[x[1]]||0)+n;x[2].forEach(m=>c[m]=(c[m]||0)+n/2)})));
  return`<div class="row sp"><h1>Programme</h1>${UN.length?ic('undo','Annuler la dernière modification','undo'):''}</div><button class="pnm mt" data-a="progs"><span class="f"><span class="g s">Programme en cours</span><br><b>${esc(D.pn)}</b></span>${svg('nx')}</button>
  <div class="row sp mt" style="gap:12px"><p class="g s f">${pl(D.prog.length,'séance')}, ${D.ry.m==='j'?'le '+D.ry.d.map(i=>JL[i].toLowerCase()).join(', '):D.ry.n===1?'un jour sur deux':D.ry.n+' jours d’entraînement puis 1 de repos'}</p><button class="btn o sm" style="flex:none" data-a="ry">Mes jours</button></div>
  <div class="pcs mt2">${D.prog.map((s,i)=>`<button class="pc ${s.t}" data-a="edit" data-i="${i}"><span class="row sp"><span class="f"><b class="pn">${esc(s.n)}</b><br><span class="s">${esc(sf(s))}</span></span><span class="s num" style="text-align:right;flex:none">${s.b.length?`${pl(nSet(s.b),'série')}<br>${mins(s.b)} min`:'à remplir'}</span></span>${s.b.length?figs(s):''}</button>`).join('')}</div>
  <div class="row mt" style="gap:10px"><button class="btn sm f" data-a="snew">Nouvelle séance</button>${D.prog.length>1?'<button class="btn sm f" data-a="ordre" data-k="s">Changer l’ordre</button>':''}</div>
  <button class="btn o mt" data-a="lib">Voir tous les exercices</button>
  <h2>Séries par muscle et par cycle</h2><p class="g s" style="margin-bottom:14px">Une série compte pour moitié sur les muscles secondaires.</p>${Object.keys(MU).filter(m=>c[m]||MU0.includes(m)).map(m=>`<div class="row s" style="margin-bottom:9px"><span style="width:118px">${MU[m]}</span><div class="track f"><i style="width:${Math.min(100,(c[m]||0)/20*100)}%;background:${MC[m]}"></i></div><b class="num" style="width:34px;text-align:right">${fr(c[m]||0)}</b></div>`).join('')}`}

/* écran d'une séance */
function vEdit(){const s=ES(),L=s.b.length;return`<div class="${s.t} edt"><div class="row sp">${ic('back','Retour','edback')}<div class="row" style="gap:8px">${UN.length?ic('undo','Annuler la dernière modification','undo'):''}${ic('more','Options de la séance','sopt')}</div></div>
  <label class="hcl"><span class="sr">Nom de la séance</span><input data-sn maxlength="40" autocomplete="off" enterkeyhint="done" value="${esc(s.n)}">${svg('pen')}</label>
  <p class="g mt">${esc(sf(s))}${L?`. ${pl(nSet(s.b),'série')}, environ ${mins(s.b)} min.`:'.'}</p>${busy(s.id)?'<p class="tipb s mt">Cette séance est en cours. Tes changements compteront la prochaine fois.</p>':''}
  <div class="mt">${s.b.map((b,i)=>`<section class="ss ed">${b.x.length>1?`<div class="ssh"><b>${b.x.length===2?'Superset':b.x.length===3?'Triset':'Circuit'}</b><span>enchaînés sans repos</span></div>`:''}
   ${b.x.map((e,j)=>`${j?`<div class="lk sep"><button data-a="split" data-i="${i}" data-j="${j}">${svg('cutl')}Séparer</button></div>`:''}<div class="xr"><button class="em" data-a="xset" data-i="${i}" data-j="${j}">${mini(e)}<span class="f"><b>${esc(xn(e))}</b><br>${tagm(e)}${bo(b,e).t?`<br><span class="g s">${esc(bo(b,e).t)}</span>`:''}</span><span class="dt">${svg('more')}</span></button>
    <div class="qr"><div class="ns"><button aria-label="Une série de moins, ${esc(xn(e))}" data-a="nb" data-i="${i}" data-j="${j}" data-n="-1">−</button><b class="num">${pl(nk(b,j),'série')}</b><button aria-label="Une série de plus, ${esc(xn(e))}" data-a="nb" data-i="${i}" data-j="${j}" data-n="1">+</button></div><button class="rp2 num" data-a="xset" data-i="${i}" data-j="${j}" aria-label="Changer les répétitions">${fmr(rg(b,e))} reps</button></div></div>`).join('')}
   <div class="qr rs"><span class="g s f">${b.x.length>1?'Repos après chaque tour':'Repos entre les séries'}</span><div class="ns"><button aria-label="Moins de repos" data-a="rb" data-i="${i}" data-n="-15">−</button><b class="num">${b.r} s</b><button aria-label="Plus de repos" data-a="rb" data-i="${i}" data-n="15">+</button></div></div></section>${i<L-1?`<div class="lk"><button data-a="join" data-i="${i}">${svg('link')}Mettre en superset</button></div>`:''}`).join('')}</div>
  ${L?'':'<p class="nop g">Cette séance est vide. Ajoute ton premier exercice.</p>'}
  <button class="btn p mt2" data-a="xadd">Ajouter des exercices</button>${L>1?'<button class="btn o mt" data-a="ordre" data-k="b">Changer l’ordre</button>':''}</div>`}

/* réglages d'un exercice */
let XS={i:0,j:0};
const tgl=(n,v,a,x='')=>`<div class="tg" style="--m:var(--craie)"><span class="f"><b>${n}</b></span><button aria-label="Moins, ${n.toLowerCase()}" data-a="${a}" ${x} data-n="-1">−</button><b class="num">${v}</b><button aria-label="Plus, ${n.toLowerCase()}" data-a="${a}" ${x} data-n="1">+</button></div>`;
const lia=(a,n,g='',x='')=>`<button class="li" data-a="${a}" ${x}><span class="f"><b>${n}</b>${g?`<br><span class="g s">${g}</span>`:''}</span></button>`;
function xsheet(){const s=ES(),{i,j}=XS,b=s&&s.b[i],e=b&&b.x[j];if(!e)return closeS();const o=bo(b,e),y=$('#xs')?$('.sh').scrollTop:0,r=rg(b,e),[lo,hi]=r.split('-'),P=[['5-8'],['8-12'],['10-15'],['12-20']],m=b.x.length>1;
  sheet(xn(e),`<div id="xs">${tgl('Séries',nk(b,j),'xn')}${tgl(m?'Repos du superset':'Repos',b.r+' s','xr')}
  <p class="g s mt" style="margin-bottom:8px">Répétitions${side(e)?' par côté':''}</p><div class="chips eq">${P.map(([k])=>`<button class="chip num${r===k?' on':''}" style="padding:8px 2px" data-a="xg" data-g="${k}">${k.replace('-',' à ')}</button>`).join('')}</div>
  <div class="grid mt"><div><label for="xlo">De</label><input class="in num" id="xlo" inputmode="numeric" data-xg value="${lo}"></div><div><label for="xhi">À</label><input class="in num" id="xhi" inputmode="numeric" data-xg value="${hi}"></div></div>
  <div class="mt"><label for="xw">Charge prévue, en ${bw(e)?'kg de lest':wlab(e).replace(', un côté',' pour un côté')}</label><input class="in num" id="xw" inputmode="decimal" data-xw placeholder="Vide : l’appli te propose la charge" value="${o.w!=null?fr(o.w,2):''}"></div>
  <div class="mt"><label for="xt">Ma note, affichée pendant la séance</label><input class="in" id="xt" maxlength="80" data-xt placeholder="Siège cran 4, coudes serrés" value="${esc(o.t||'')}"></div>
  <div class="list mt2">${lia('xrep','Remplacer l’exercice')}${lia('fiche','Voir la machine et le geste','',`data-e="${e}"`)}${m?lia('xsolo','Le faire seul','Le sortir du superset'):''}${m&&j?lia('xfirst','Le passer avant',esc(xn(b.x[j-1]))):''}${b.x.length<5?lia('xsup',m?'Ajouter un exercice au superset':'Le mettre en superset',m?'':'Avec un exercice de la séance ou un nouveau'):''}${D.prog.length>1?lia('xmove','Le mettre dans une autre séance','Copier ou déplacer'):''}<button class="li" data-a="xdel"><b class="f" style="color:#ff7b80">Supprimer de la séance</b></button></div>
  <button class="btn p mt2" data-a="close">C’est bon</button></div>`);$('.sh').scrollTop=y}
const xsv=(v)=>ch(()=>setp(ES(),XS.i,XS.j,v),'',{open:1}); // champ de texte : on enregistre sans redessiner la feuille
const xch=(f,msg,key)=>{ch(()=>f(ES()),msg,{open:1,key});xsheet()};
const setp=(s,i,j,v)=>{const p=parts(s.b[i]);Object.assign(p[j],v);s.b[i]=mkb(p,s.b[i].r)};
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));

/* changer l'ordre en faisant glisser */
let OR='s';
const oitems=()=>OR==='s'?D.prog.map(s=>[esc(s.n),esc(sf(s)),s.t]):ES().b.map(b=>[b.x.map(xn).map(esc).join(' + '),b.x.length>1?'Superset':pl(b.k,'série'),'']);
function osheet(){const y=$('#ol')?$('.sh').scrollTop:0,a=oitems();sheet('Changer l’ordre',`<p class="g s">Attrape une ligne par la droite et fais-la glisser.</p><div id="ol" class="mt">${a.map(([n,g,t],i)=>`<div class="or ${t}">${t?'<i class="dot"></i>':''}<span class="f"><b>${n}</b><br><span class="g s">${g}</span></span><button class="ar" aria-label="Monter" data-a="omv" data-i="${i}" data-n="-1"${i?'':' disabled'}>${svg('up')}</button><button class="ar" aria-label="Descendre" data-a="omv" data-i="${i}" data-n="1"${i<a.length-1?'':' disabled'}>${svg('dn')}</button><span class="gp" data-grip="${i}">${svg('grip')}</span></div>`).join('')}</div><button class="btn p mt2" data-a="close">C’est bon</button>`);$('.sh').scrollTop=y}
function omove(a,b){if(a===b)return osheet();ch(()=>{const l=OR==='s'?D.prog:ES().b;l.splice(b,0,l.splice(a,1)[0])},'',{open:1});osheet()}
let DG=null;
document.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('[data-grip]');if(!h||DG)return;e.preventDefault();const r=h.closest('.or'),a=[...r.parentNode.children];DG={id:e.pointerId,r,a,i:+h.dataset.grip,to:+h.dataset.grip,y:e.clientY,h:a.length>1?a[1].offsetTop-a[0].offsetTop:70,s:$('.sh').scrollTop};r.classList.add('dg');try{h.setPointerCapture(e.pointerId)}catch(_){}});
document.addEventListener('pointermove',e=>{if(!DG||e.pointerId!==DG.id)return;const S=$('.sh'),q=S.getBoundingClientRect();if(e.clientY>q.bottom-60)S.scrollTop+=9;else if(e.clientY<q.top+60)S.scrollTop-=9;const dy=e.clientY-DG.y+S.scrollTop-DG.s;DG.to=lim(Math.round(DG.i+dy/DG.h),0,DG.a.length-1);DG.r.style.transform=`translateY(${dy}px)`;DG.a.forEach((z,k)=>{if(z!==DG.r)z.style.transform=k>DG.i&&k<=DG.to?`translateY(-${DG.h}px)`:k<DG.i&&k>=DG.to?`translateY(${DG.h}px)`:''})});
const dgend=e=>{if(!DG||e.pointerId!==DG.id)return;const{i,to}=DG;DG=null;omove(i,e.type==='pointercancel'?i:to)};
document.addEventListener('pointerup',dgend);document.addEventListener('pointercancel',dgend);

/* ajouter plusieurs exercices d'affilée */
function padd(put,has,m){picker(null,m||'',null);PK.add=1;PK.c=0;PK.has=has;PK.pair=0;PK.cb=e=>{put(e,PK.pair&&PK.c%2===1);PK.c++;if(PK.det||!$('#pl')){PK.det=null;drawPk();$('.sh').scrollTop=PK.y||0}else{const b=document.querySelector(`[data-a=pkadd][data-e="${e}"]`);if(b)b.outerHTML=plusb(e);pbar()}};drawPk()}
const plusb=e=>`<button class="pl2${PK.has(e)?' ok':''}" data-a="pkadd" data-e="${e}" aria-label="Ajouter ${esc(X0(e)[0])}">${svg(PK.has(e)?'ok':'plus')}</button>`;
const pbar=()=>{const b=$('#pbar');if(b)b.innerHTML=`<button class="btn p" data-a="close">${PK.c?`Terminé, ${PK.c} ajouté${PK.c>1?'s':''}`:'Fermer'}</button>`};
const pnote=()=>`<div class="chips eq" style="margin-bottom:14px"><button class="chip${PK.pair?'':' on'}" data-a="pair" data-n="">Exercices seuls</button><button class="chip${PK.pair?' on':''}" data-a="pair" data-n="1">En superset, 2 par 2</button></div>`;

/* séance en cours */
const curb=(ps,r,s)=>{const b=mkb(ps,r);b.s=s;return b};
function sesok(msg){const c=D.cur;c.mod=1;c.b=c.b.filter(b=>b.x.length);if(c.i>=c.b.length)c.i=0;c.rest=null;const n=nxt(c);if(n)c.i=n.i;c.inp=n?pre(c,n):null;save();closeS();render();if(msg)toast(msg)}

Object.assign(A,{
undo(){const s=UN[UN.length-1];if(!s)return;const o=JSON.parse(s);if(D.cur&&!o.prog.some(p=>p.id===D.cur.sid))return toast('Termine d’abord ta séance en cours.');UN.pop();UK='';const op=$('.ov');
  const cal={};for(const d in o.cal)cal[d]=typeof o.cal[d]==='number'?(o.prog[o.cal[d]]||{}).id:o.cal[d];const ps=(o.prog[o.pos]||{}).id;Object.assign(D,o);relink(cal,ps);if(V.ed!=null&&!D.prog[V.ed])V.ed=null;save();if(op)closeS();render(1);toast('Annulé.')},
edit(d){V.t='prog';V.ed=+d.i;closeS();render()},edhome(d){V.bk=1;A.edit(d)},edback(){V.ed=null;if(V.bk){V.bk=0;V.t='home'}render()},
nb(d){const b=ES().b[d.i];if(+d.n<0&&nk(b,+d.j)<2)return toast('Pour l’enlever, touche l’exercice puis Supprimer.');ch(()=>setp(ES(),+d.i,+d.j,{n:lim(nk(b,+d.j)+ +d.n,1,12)}),'',{open:1,key:'n'+d.i+d.j})},
rb(d){ch(()=>{const b=ES().b[d.i];b.r=lim(b.r+ +d.n,0,600)},'',{open:1,key:'r'+d.i})},
join(d){const s=ES(),i=+d.i,a=s.b[i],b=s.b[i+1];if(a.x.some(e=>b.x.includes(e)))return toast('C’est le même exercice des deux côtés.');if(a.x.length+b.x.length>5)return toast('5 exercices au maximum dans un même enchaînement.');ch(()=>s.b.splice(i,2,mkb([...parts(a),...parts(b)],Math.max(a.r,b.r))),'Mis en superset.')},
split(d){const s=ES(),i=+d.i,j=+d.j,b=s.b[i],p=parts(b);ch(()=>s.b.splice(i,1,mkb(p.slice(0,j),b.r),mkb(p.slice(j),b.r)),'Séparés.')},
xset(d){XS={i:+d.i,j:+d.j};xsheet()},
xn(d){xch(s=>setp(s,XS.i,XS.j,{n:lim(nk(s.b[XS.i],XS.j)+ +d.n,1,12)}),'','n')},xr(d){xch(s=>{const b=s.b[XS.i];b.r=lim(b.r+15*d.n,0,600)},'','r')},xg(d){xch(s=>setp(s,XS.i,XS.j,{g:d.g}),'')},
xrep(){const b=ES().b[XS.i],o=b.x[XS.j];picker(e=>{if(b.x.includes(e))return toast('Il est déjà dans ce superset.');ch(()=>repl(ES().b[XS.i],o,e),'Exercice remplacé.')},X(o)[1],o)},
xsolo(){const s=ES(),{i,j}=XS,b=s.b[i],p=parts(b),q=p.splice(j,1);ch(()=>s.b.splice(i,1,mkb(p,b.r),mkb(q,b.r)),'Il est maintenant seul.')},
xfirst(){const j=XS.j;ch(()=>{const b=ES().b[XS.i],p=parts(b);[p[j-1],p[j]]=[p[j],p[j-1]];ES().b[XS.i]=mkb(p,b.r)},'Ordre changé.')},
xsup(){const s=ES(),{i,j}=XS,b=s.b[i];sheet('En superset avec',`<p class="g">${esc(b.x.map(xn).join(' + '))}</p><div class="list mt"><button class="li" data-a="xsupn"><span class="pl2">${svg('plus')}</span><b class="f">Un nouvel exercice</b></button>${s.b.map((q,k)=>k===i||q.x.length+b.x.length>5||q.x.some(e=>b.x.includes(e))?'':`<button class="li" data-a="xsupk" data-k="${k}">${mini(q.x[0])}<b class="f">${esc(q.x.map(xn).join(' + '))}</b></button>`).join('')}</div>`)},
xsupn(){const b=ES().b[XS.i];picker(e=>{if(b.x.includes(e))return toast('Il est déjà dans ce superset.');ch(()=>{const c=ES().b[XS.i];ES().b[XS.i]=mkb([...parts(c),{e,n:c.k}],c.r)},'Mis en superset.')},'',null)},
xsupk(d){const k=+d.k,i=XS.i;ch(()=>{const s=ES(),a=s.b[i],b=s.b[k];s.b[i]=mkb([...parts(a),...parts(b)],Math.max(a.r,b.r));s.b.splice(k,1)},'Mis en superset.')},
xmove(d={}){const mv=!!d.n,e=ES().b[XS.i].x[XS.j];sheet('Dans quelle séance ?',`<div class="chips eq"><button class="chip${mv?'':' on'}" data-a="xmove" data-n="">Copier</button><button class="chip${mv?' on':''}" data-a="xmove" data-n="1">Déplacer</button></div><p class="g s mt">${esc(xn(e))}</p><div class="list mt">${D.prog.map((s,k)=>k===V.ed?'':`<button class="li ${s.t}" data-a="xmvok" data-k="${k}" data-n="${mv?1:''}"><i class="dot"></i><b class="f">${esc(s.n)}</b></button>`).join('')}</div>`)},
xmvok(d){const{i,j}=XS,to=D.prog[+d.k];ch(()=>{const s=ES(),b=s.b[i],p=parts(b),q=p[j];to.b.push(mkb([clone(q)],b.r));if(d.n){p.splice(j,1);p.length?s.b[i]=mkb(p,b.r):s.b.splice(i,1)}},(d.n?'Déplacé dans ':'Copié dans ')+to.n+'.')},
xdel(){const{i,j}=XS;ch(()=>{const s=ES(),b=s.b[i],p=parts(b);p.splice(j,1);p.length?s.b[i]=mkb(p,b.r):s.b.splice(i,1)},'Exercice supprimé.')},
xadd(){const s=ES(),l=s.b[s.b.length-1];padd((e,pair)=>ch(()=>{const q=ES().b,z=q[q.length-1];if(pair&&z&&z.x.length===1&&z.x[0]!==e)q[q.length-1]=mkb([...parts(z),{e,n:z.k}],z.r);else q.push(newb(e))},xn(e)+' ajouté.',{open:1}),e=>ES().b.some(b=>b.x.some(z=>cut(z).b===e)),l?mus(l.x[0]):'')},
pkadd(d){PK.cb(d.e)},pair(d){PK.pair=d.n?1:0;PK.c=0;$('#pn').innerHTML=pnote()},
ordre(d){OR=d.k;osheet()},omv(d){omove(+d.i,+d.i+ +d.n)},
/* la séance elle-même */
sopt(){const s=ES();sheet('Options de la séance',`<label for="sf1">Ce qu’elle travaille</label><input class="in" id="sf1" data-sf maxlength="60" placeholder="${esc(sf({...s,f:''}))}" value="${esc(s.f||'')}"><p class="g s mt" style="margin-bottom:8px">Couleur</p><div class="sws">${SCOL.map(([k,n])=>`<button class="${k}${s.t===k?' on':''}" aria-label="${n}" aria-pressed="${s.t===k}" data-a="scol" data-k="${k}"></button>`).join('')}</div><p class="g s mt">Le planning évite deux séances de la même couleur deux jours de suite.</p>${s.b.length>1?`<p class="g s mt2" style="margin-bottom:8px">Même repos partout</p><div class="chips eq">${[45,60,75,90,120].map(n=>`<button class="chip num${s.b.every(b=>b.r===n)?' on':''}" style="padding:8px 2px" data-a="srest" data-n="${n}">${n} s</button>`).join('')}</div>`:''}<div class="list mt2">${lia('sdup','Dupliquer cette séance')}<button class="li" data-a="sdel"><b class="f" style="color:#ff7b80">Supprimer cette séance</b></button></div><button class="btn p mt2" data-a="close">C’est bon</button>`)},
scol(d){ch(()=>{ES().t=d.k},'',{open:1});A.sopt()},srest(d){ch(()=>ES().b.forEach(b=>b.r=+d.n),'',{open:1});A.sopt()},
sdup(){const s=clone(ES());s.id=sid();s.n=(s.n+' copie').slice(0,40);ch(()=>D.prog.splice(V.ed+1,0,s),'Séance dupliquée.');V.ed++;render()},
sdel(){const s=ES();if(D.prog.length<2)return toast('C’est ta seule séance. Crée-en une autre avant.');if(busy(s.id))return toast('Termine d’abord cette séance, elle est en cours.');const i=V.ed;V.ed=null;ch(()=>D.prog.splice(i,1),s.n+' supprimée.')},
snew(){sheet('Nouvelle séance',`<label for="nsn">Nom</label><input class="in" id="nsn" maxlength="40" autocomplete="off" placeholder="Bras, Full body, Dos lourd"><p class="g s mt2">Partir de</p><div class="list mt"><button class="li" data-a="snewok" data-i=""><span class="pl2">${svg('plus')}</span><b class="f">Une séance vide</b></button>${D.prog.map((s,i)=>`<button class="li ${s.t}" data-a="snewok" data-i="${i}"><i class="dot"></i><span class="f"><b>Une copie de ${esc(s.n)}</b></span></button>`).join('')}</div>`)},
snewok(d){const n=$('#nsn').value.trim(),c=d.i!==''?clone(D.prog[+d.i]):null,u=D.prog.map(s=>s.t),t=c?c.t:(SCOL.find(([k])=>!u.includes(k))||SCOL[0])[0];ch(()=>D.prog.push({id:sid(),n:n||(c?(c.n+' copie').slice(0,40):'Séance '+(D.prog.length+1)),t,f:c?c.f:'',b:c?c.b:[]}),'');V.ed=D.prog.length-1;render();toast('Séance créée.',1)},
/* plusieurs programmes */
progs(){sheet('Mes programmes',`<label for="pgn">Programme en cours</label><input class="in" id="pgn" data-pgn maxlength="40" autocomplete="off" value="${esc(D.pn)}">${D.progs.length?`<p class="g s mt2">Les autres. Touche pour l’utiliser.</p><div class="list mt">${D.progs.map((p,i)=>`<div class="li"><button class="f" data-a="pguse" data-i="${i}" style="min-height:44px"><b>${esc(p.n)}</b><br><span class="g s">${esc(p.b.map(s=>s.n).join(', '))}</span></button><button class="ar" aria-label="Supprimer ${esc(p.n)}" data-a="pgdel" data-i="${i}">${svg('del')}</button></div>`).join('')}</div>`:''}<p class="g s mt2">Créer un programme. L’actuel reste gardé ici.</p><div class="list mt">${lia('pgnew','Vide','Je construis tout moi-même','data-k="v"')}${lia('pgnew','Une copie de l’actuel','Pour essayer des changements','data-k="c"')}${lia('pgnew','Push, Pull, Leg de départ','Les 6 séances d’origine','data-k="d"')}</div>`)},
pgnew(d){if(D.cur)return toast('Termine d’abord ta séance en cours.');const k=d.k;ch(()=>{D.progs.unshift({n:D.pn,b:D.prog});D.prog=k==='v'?[{id:sid(),n:'Séance 1',t:'push',f:'',b:[]}]:k==='c'?clone(D.prog):mkProg();D.pn=k==='v'?'Nouveau programme':k==='c'?(D.pn+' copie').slice(0,40):'Push Pull Leg'},'Programme créé.')},
pguse(d){if(D.cur)return toast('Termine d’abord ta séance en cours.');const p=D.progs[+d.i];ch(()=>{D.progs.splice(+d.i,1);D.progs.unshift({n:D.pn,b:D.prog});D.prog=p.b;D.pn=p.n},p.n+' est ton programme.')},
pgdel(d){const n=D.progs[+d.i].n;ch(()=>D.progs.splice(+d.i,1),n+' supprimé.',{open:1});A.progs()},
/* depuis l'accueil et la bibliothèque */
pickex(d){const i=+d.i,p=+d.p,o=D.prog[p].b[i].x[+d.j];picker(e=>{if(D.prog[p].b[i].x.includes(e))return toast('Il est déjà dans ce superset.');ch(()=>repl(D.prog[p].b[i],o,e),'Exercice remplacé.')},X(o)[1],o)},
libok(d){const s=D.prog[+d.i];ch(()=>s.b.push(newb(d.e)),'Ajouté à '+s.n+'.')},
/* pendant la séance */
sadd(){const c=D.cur;padd((e,pair)=>{const z=c.b[c.b.length-1];if(pair&&z&&z.x.length===1&&z.x[0]!==e&&!z.s[0].length)c.b[c.b.length-1]=curb([...parts(z),{e,n:z.k}],z.r,[z.s[0],[]]);else c.b.push({...newb(e),s:[[]]});c.mod=1;const n=nxt(c);if(n&&!c.inp){c.i=n.i;c.inp=pre(c,n)}save();render(1);toast(xn(e)+' ajouté.')},e=>c.b.some(b=>b.x.some(z=>cut(z).b===e)),'')},
ssplit(){const c=D.cur,i=nxt(c).i,b=c.b[i],p=parts(b);c.b.splice(i,1,...p.map((q,j)=>curb([q],b.r,[b.s[j]])));c.i=i;sesok('Chaque exercice se fait seul.')},
srm(){const c=D.cur,n=nxt(c),b=c.b[n.i],p=parts(b),d=b.s[n.j].filter(okS);if(d.length)c.extra.push({e:n.e,s:d});const s=b.s.filter((_,j)=>j!==n.j);p.splice(n.j,1);if(p.length)c.b[n.i]=curb(p,b.r,s);else c.b.splice(n.i,1);sesok('Exercice enlevé de la séance.')},
slink(){const c=D.cur,i=nxt(c).i,b=c.b[i];sheet('En superset avec',`<div class="list">${c.b.map((q,k)=>k===i||bdone(q)||q.x.length+b.x.length>5||q.x.some(e=>b.x.includes(e))?'':`<button class="li" data-a="slinkok" data-k="${k}">${mini(q.x[0])}<b class="f">${esc(q.x.map(xn).join(' + '))}</b></button>`).join('')||'<p class="g mt">Plus d’autre exercice à faire. Ajoutes-en un d’abord.</p>'}</div>`)},
slinkok(d){const c=D.cur,i=nxt(c).i,k=+d.k,a=c.b[i],b=c.b[k];c.b[i]=curb([...parts(a),...parts(b)],Math.max(a.r,b.r),[...a.s,...b.s]);c.b.splice(k,1);c.i=k<i?i-1:i;sesok('Mis en superset.')},
sset(d){const c=D.cur,n=nxt(c),b=c.b[n.i],v=nk(b,n.j)+ +d.n;if(v<Math.max(1,b.s[n.j].length+(+d.n<0?1:0)))return toast('Pour l’enlever, touche « Enlever cet exercice ».');const p=parts(b);p[n.j].n=Math.min(12,v);c.b[n.i]=curb(p,b.r,b.s);c.mod=1;save();render(1);A.sesmenu()},
srs(d){const c=D.cur,b=c.b[nxt(c).i];b.r=lim(b.r+15*d.n,0,600);c.mod=1;save();A.sesmenu()},
sesmenu(){const c=D.cur,n=nxt(c),b=c.b[n.i],m=b.x.length>1,y=$('#sm')?$('.sh').scrollTop:0;sheet(xn(n.e),`<div id="sm">${tgl('Séries',nk(b,n.j),'sset')}${tgl('Repos',b.r+' s','srs')}<div class="list mt">${lia('swapin','Changer d’exercice')}${m?lia('ssplit','Séparer le superset','Faire chaque exercice seul'):''}${lia('slink',m?'Ajouter un exercice au superset':'Le mettre en superset')}${m?lia('addround','Ajouter un tour',pl(b.k,'tour')+' prévus')+lia('rmround','Enlever un tour'):''}${lia('srm','Enlever cet exercice','Pour aujourd’hui')}${lia('sadd','Ajouter des exercices à la séance')}${lia('info','Voir la machine et le geste')}${lia('ache','Ça tire à l’articulation','Alléger ou remplacer')}${lia('sets','Corriger une série','',`data-i="${n.i}"`)}${lia('skip','Sauter cette série')}</div><button class="btn o mt2" data-a="finask">Terminer la séance maintenant</button></div>`);$('.sh').scrollTop=y},
keepb(){const k=V.keep;V.keep=null;const i=D.prog.findIndex(s=>s.id===k.sid);if(i<0)return render(1);ch(()=>{D.prog[i].b=k.b},'Programme mis à jour.')}
});
document.addEventListener('focusin',e=>{const d=e.target.dataset;if('sn'in d||'pgn'in d||'sf'in d)keepU()});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset,v=t.value.trim();if('sn'in d&&v){ES().n=v;if(busy(ES().id))D.cur.n=v;save()}if('pgn'in d&&v){D.pn=v;save()}if('sf'in d){ES().f=v;save()}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if('sn'in d){t.value=ES().n;if(!$('.ov'))setTimeout(()=>{if(V.ed!=null&&!$('.ov')&&document.activeElement.dataset.sn==null)render(1)},250)}if('pgn'in d){t.value=D.pn;render(1)}if('sf'in d)render(1);
  if('xg'in d){let a=Math.round(num($('#xlo').value)),b=Math.round(num($('#xhi').value));if(a<1&&b<1)return;a=lim(a||b,1,100);b=lim(b||a,1,100);if(b<a)t.id==='xlo'?b=a:a=b;$('#xlo').value=a;$('#xhi').value=b;document.querySelectorAll('#xs [data-a=xg]').forEach(c=>c.classList.toggle('on',c.dataset.g===a+'-'+b));xsv({g:a+'-'+b})}
  if('xw'in d){const w=num(t.value);xsv({w:w>0?Math.min(999,w):null})}if('xt'in d)xsv({t:t.value.trim()});
  if('rys'in d){keepU();D.ry.s={...(D.ry.s||{}),[d.rys]:t.value};save();render(1)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('[data-sn],[data-pgn],[data-sf],[data-xg],[data-xw],[data-xt],#nsn'))e.target.blur()});
