
/* ---------- version 13 : données protégées, séances corrigibles, météo de secours ---------- */
// deuxième exemplaire des données dans IndexedDB, plus une copie par jour : localStorage plafonne vers 2,5 millions de caractères sur iPhone
const dbx=(mode,f)=>new Promise((ok,ko)=>{const q=indexedDB.open('4thewin_data',1);q.onupgradeneeded=()=>q.result.createObjectStore('d');q.onerror=()=>ko(q.error);q.onsuccess=()=>{const t=q.result.transaction('d',mode),r=f(t.objectStore('d'));t.oncomplete=()=>{q.result.close();ok(r&&r.result)};t.onerror=t.onabort=()=>{q.result.close();ko(t.error)}}});
let MTX=null,MTO=0;
function mirror(t){MTX={sv:D.sv,t};if(memOnly||BIG)flush();else if(!MTO)MTO=setTimeout(flush,500)}
function flush(){clearTimeout(MTO);MTO=0;const m=MTX;MTX=null;if(!m)return Promise.resolve();return dbx('readwrite',s=>s.put(m,'now')).then(()=>{IDOK=1;if(BIG)memOnly=false}).catch(()=>{IDOK=0;if(BIG)memOnly=true})}
addEventListener('pagehide',()=>flush());
// au démarrage : si l'exemplaire IndexedDB est plus récent, ou s'il est le seul, c'est lui qu'on garde
async function boot3(bsv,has){let r=null;try{r=await dbx('readonly',s=>s.get('now'))}catch(e){}
  try{if(r&&r.t&&(!has||r.sv>bsv)&&!D.cur){const j=JSON.parse(r.t);if(j.v===2&&(j.ses.length||j.wel)){D=old(j);mig();if($('.ov'))closeS();save();render()}}}catch(e){}
  try{if(D.wel){const k='j'+tod(),ks=(await dbx('readonly',s=>s.getAllKeys())).filter(x=>x[0]==='j').sort();if(!ks.includes(k)){await dbx('readwrite',s=>s.put({t:JSON.stringify(D,rnd),n:D.ses.length},k));for(const o of ks.slice(0,-4))await dbx('readwrite',s=>s.delete(o))}
    if(!r){MTX={sv:D.sv||0,t:JSON.stringify(D,rnd)};await flush()}if(IDOK||r)localStorage.removeItem(KEY+'_bak')}}catch(e){}}
// records recalculés après une correction
const best1=y=>Math.max(...y.s.map(sc));
function prs(){const b={};[...D.ses].sort((x,y)=>x.at-y.at).forEach(s=>{s.pr=[];s.ex.forEach(y=>{const v=best1(y);if(b[y.e]!=null&&v>b[y.e]+.01)s.pr.push(y.e);b[y.e]=Math.max(b[y.e]||0,v)})})}
// lever et coucher du soleil, calculés sur le téléphone
function sun(la,lo,day){const d=pd(day),n=Math.round((d-new Date(d.getFullYear(),0,0))/864e5),r=Math.PI/180,g=2*Math.PI/365*(n-1),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),c=(Math.cos(90.833*r)-Math.sin(la*r)*Math.sin(de))/(Math.cos(la*r)*Math.cos(de)),h=Math.acos(Math.max(-1,Math.min(1,c)))/r,m=720-4*lo-eq-new Date(+d+432e5).getTimezoneOffset();return{up:(m-4*h)/60,dn:(m+4*h)/60}}
const hm=h=>pad(Math.floor(h))+':'+pad(Math.floor(h%1*60));
// météo de secours : institut norvégien, même forme que l'autre
const SYM=s=>/thunder/.test(s)?95:/snowshowers/.test(s)?85:/snow/.test(s)?73:/sleet/.test(s)?67:/showers/.test(s)?81:/rain/.test(s)?63:/fog/.test(s)?45:/^cloudy/.test(s)?3:/^partly/.test(s)?2:/^fair/.test(s)?1:0;
async function meteo2(k){const[la,lo]=k.split(',').map(Number),ac=new AbortController(),to=setTimeout(()=>ac.abort(),1e4);try{const r=await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${la}&lon=${lo}`,{signal:ac.signal});if(!r.ok)return null;const T=(await r.json()).properties.timeseries,day={},o=[];
  for(const x of T){const d=new Date(x.time),D1=ds(d),q=x.data,a=q.instant.details,z=q.next_1_hours||q.next_6_hours;if(!z)continue;const h=d.getHours(),s=sun(la,lo,D1),c=SYM(z.summary.symbol_code),w=c>50;if(q.next_1_hours)o.push({t:D1+'T'+pad(h)+':00',x:a.air_temperature,p:0,r:w&&z.details.precipitation_amount>=.2,c,n:h<s.up||h>s.dn});const y=day[D1]=day[D1]||{d:D1,hi:-99,lo:99,v:[],up:hm(s.up),dn:hm(s.dn),p:0};y.hi=Math.max(y.hi,a.air_temperature);y.lo=Math.min(y.lo,a.air_temperature);if(h>7&&h<21||!y.v.length)y.v.push(c)}
  const f=T[0].data,s0=sun(la,lo,tod()),h0=new Date(NOW()).getHours()+new Date(NOW()).getMinutes()/60;if(!o.length)return null;return{k,at:NOW(),src:'met',t:f.instant.details.air_temperature,f:null,c:o[0].c,day:h0>s0.up&&h0<s0.dn?1:0,v:f.instant.details.wind_speed*3.6,h:o,d:Object.values(day).slice(0,7).map(({v,...y})=>({...y,c:v.sort((a,b)=>v.filter(q=>q===b).length-v.filter(q=>q===a).length||b-a)[0]}))}}catch(e){return null}finally{clearTimeout(to)}}
// nouveau jour, ou retour après une longue absence : on revient à aujourd'hui, quel que soit l'écran
let AWAY=0;
function newday(){const ch=tod()!==dayS,aw=AWAY&&NOW()-AWAY>18e5;if(!ch&&(!aw||$('.ov')))return;if(ch&&V.t!=='ses'&&$('.ov'))closeS();const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)){if(!ch)return;a.blur()}AWAY=0;dayS=tod();if(ch)boot3(D.sv||0,1);if(!V.day&&!V.wk&&!ch)return;V.day=null;V.wk=null;if(D.wel&&V.t!=='ses'&&!V.fin&&V.ed==null)render(1)}
setInterval(()=>{if(!document.hidden)newday()},2e4);
document.addEventListener('pointerdown',()=>{if(!D.cur||V.t!=='ses')return;if(actx&&actx.state!=='running')audio();if(!wl||wl.released)lock()});

let SE=null,SX1=null,UF=null;
const mealk=['Le matin','Le midi','La collation','Le soir'];
Object.assign(A,{
undo1(){const f=UF;UF=null;if(!f)return;f();save();if($('.ov'))closeS();render(1);toast('Annulé.')},
// une séance terminée reste modifiable
seance(d){if(d&&d.i!=null)SE=D.ses[+d.i];const s=SE;if(!s)return closeS();const y=$('#sea')?$('.sh').scrollTop:0;sheet(s.n,`<div id="sea"><p class="g">${cap(nice(s.date))}, ${Math.round(s.dur)} min, ${fr(ton(s),0)} kg soulevés</p><p class="g s mt">Touche une série pour la corriger.</p><div class="mt">${s.ex.map((x,i)=>`<div class="sx"><b>${esc(xn(x.e))}</b><div class="done mt">${x.s.map((z,k)=>`<button data-a="sev" data-i="${i}" data-k="${k}">${setT(x.e,z)}</button>`).join('')}<button class="pls" aria-label="Ajouter une série, ${esc(xn(x.e))}" data-a="sev" data-i="${i}" data-k="">+</button></div></div>`).join('')}</div><button class="btn o mt" data-a="sexo">Ajouter un exercice oublié</button><div class="mt2"><label for="snt">Ma note</label><input class="in" id="snt" data-snt maxlength="200" value="${esc(s.note||'')}"></div><div class="list mt">${lia('sdat','Changer la date ou la durée')}<button class="li" data-a="sesdel"><b class="f" style="color:#ff7b80">Supprimer cette séance</b></button></div></div>`);$('.sh').scrollTop=y},
sev(d){const i=+d.i,x=SE.ex[i],k=d.k===''?null:+d.k,z=k==null?x.s[x.s.length-1]:x.s[k];SX1={i,k,e:x.e};A.sform(z)},
sform(z){const e=SX1.e;sheet(SX1.k==null?'Ajouter une série':'Corriger la série',`<p class="g" style="margin-bottom:12px">${esc(xn(e))}</p>`+inps([['w','Charge en '+wlab(e),z&&z.w!=null?fr(z.w,2):''],['r','Répétitions',z?z.r:'','numeric']])+`<button class="btn p mt2" data-a="sevok">Enregistrer</button>${SX1.k!=null?'<button class="btn o mt" data-a="sevdel">Supprimer cette série</button>':''}<button class="lnk mt" data-a="seance">Retour à la séance</button>`)},
sevok(){const w=num(val('w')),r=Math.round(num(val('r')));if(r<1||r>500)return toast('Vérifie les répétitions.');if(w<0||w>999)return toast('Vérifie la charge.');if(!w&&!bw(SX1.e))return toast('Indique la charge utilisée.');let x=SE.ex[SX1.i];if(!x){x={e:SX1.e,s:[]};SE.ex.push(x)}if(SX1.k==null)x.s.push({w,r});else x.s[SX1.k]={...x.s[SX1.k],w,r};prs();save();render(1);A.seance()},
sevdel(){const x=SE.ex[SX1.i];if(SE.ex.length===1&&x.s.length===1)return toast('C’est la seule série. Supprime plutôt la séance.');x.s.splice(SX1.k,1);if(!x.s.length)SE.ex.splice(SX1.i,1);prs();save();render(1);A.seance()},
sexo(){picker(e=>{const i=SE.ex.findIndex(x=>x.e===e);SX1={i:i<0?SE.ex.length:i,k:null,e};const g=sug(e);A.sform(g.w?{w:g.w,r:g.r}:{r:g.r})},'',null)},
sdat(){sheet('Date et durée',`<label for="sda">Jour</label><input class="in" id="sda" type="date" max="${tod()}" value="${SE.date}"><div class="mt"><label for="sdu">Durée en minutes</label><input class="in" id="sdu" inputmode="numeric" value="${Math.round(SE.dur)}"></div><button class="btn p mt2" data-a="sdatok">Enregistrer</button><button class="lnk mt" data-a="seance">Retour à la séance</button>`)},
sdatok(){const d=$('#sda').value,m=num($('#sdu').value);if(!/^\d{4}-\d\d-\d\d$/.test(d)||d>tod()||d<'2000')return toast('Choisis un jour passé ou aujourd’hui.');if(m<1||m>600)return toast('Vérifie la durée.');if(d!==SE.date){SE.at=pd(d).getTime()+Math.max(1,(SE.at-pd(SE.date).getTime())%864e5);SE.date=d}SE.dur=m;D.ses.sort((a,b)=>b.at-a.at);prs();save();render(1);A.seance()},
sesdel(){ask('Supprimer cette séance ?','Elle disparaîtra de tes courbes.','Supprimer','sesdelok')},
sesdelok(){const s=SE,i=D.ses.indexOf(s);if(i<0)return closeS();D.ses.splice(i,1);prs();save();closeS();render(1);toast('Séance supprimée.',()=>{D.ses.push(s);D.ses.sort((a,b)=>b.at-a.at);prs()})},
hmore(){V.hn=(V.hn||80)+80;render(1)},
// remettre un repas de la veille
yest(d){const k=V.day||tod(),m=+d.n,a=clone((D.food[plus(k,-1)]||[]).filter(x=>x.m===m)),n=(D.food[k]=D.food[k]||[]).length;D.food[k].push(...a);save();render(1);toast(mealk[m]+' d’hier est remis.',()=>D.food[k].splice(n,a.length))},
copyday(){const k=V.day||tod();D.food[k]=clone(D.food[plus(k,-1)]);save();render(1);toast('Journée d’hier remise.',()=>{delete D.food[k]})},
fdel(){const k=V.day||tod(),i=FS.i,x=D.food[k].splice(i,1)[0];save();closeS();render(1);toast(x.n+' supprimé.',()=>D.food[k].splice(i,0,x))},
tdel(d){if(d.h)return ask('Supprimer cette habitude ?','Elle disparaîtra de tous les jours.','Supprimer','hdel',`data-h="${d.h}"`);const t=D.j[d.d].t,i=+d.i,x=t.splice(i,1)[0];save();render(1);toast('Supprimé.',()=>t.splice(i,0,x))},
cancelok(){const c=D.cur;D.cur=null;save();closeS();unlock();V.t='home';render();toast('Séance abandonnée.',()=>{if(!D.cur)D.cur=c})},
// pesées : la liste permet d'effacer une erreur
weigh(){const k=Object.keys(D.wt).sort().reverse().slice(0,7);sheet('Me peser',inps([['w','Poids en kg',lastW()?fr(num(lastW())):'']])+`<button class="btn p mt2" data-a="weighok">Enregistrer pour aujourd’hui</button>${k.length?`<h3 class="mt2">Dernières pesées</h3><div class="list mt">${k.map(d=>`<div class="li"><span class="f">${cap(nice(d))}</span><b class="num">${fr(num(D.wt[d]))} kg</b><button class="ar" aria-label="Supprimer la pesée de ${nice(d)}" data-a="wtdel" data-d="${d}"><svg viewBox="0 0 24 24">${I.del}</svg></button></div>`).join('')}</div>`:''}`)},
wtdel(d){const v=D.wt[d.d];delete D.wt[d.d];save();render(1);A.weigh();toast('Pesée supprimée.',()=>{D.wt[d.d]=v})},
// copies automatiques
async copies(){let a=[];try{const k=(await dbx('readonly',s=>s.getAllKeys())).filter(x=>x!=='now').sort().reverse();for(const x of k)a.push([x,await dbx('readonly',s=>s.get(x))])}catch(e){}sheet('Copies automatiques',`<p class="g">Une copie par jour d’utilisation, les 5 dernières, sur ce téléphone. Elles servent si tu effaces quelque chose par erreur.</p><div class="list mt">${a.map(([k,c])=>`<button class="li" data-a="cpuse" data-k="${k}"><span class="f"><b>${k==='avant'?'Avant la dernière restauration':cap(nice(k.slice(1)))}</b></span><span class="g s">${pl(c.n||0,'séance')}</span></button>`).join('')||'<p class="g mt">Aucune copie pour l’instant.</p>'}</div><p class="g s mt2">Elles partent avec l’appli si tu supprimes l’icône. Pour ça, il faut le fichier de « Sauvegarder mes données ».</p>`)},
async cpuse(d){try{const c=await dbx('readonly',s=>s.get(d.k));importT(c.t)}catch(e){toast('Cette copie ne s’ouvre pas.')}},
impok(){const j=PK,ph=j.pho;delete j.pho;const c={t:JSON.stringify(D,rnd),n:D.ses.length};dbx('readwrite',s=>s.put(c,'avant')).catch(()=>{});D=old(j);D.wel=1;mig();UN=[];UF=null;MT=null;save();closeS();V={t:'home',stat:'mus',day:null,ed:null,wk:null};render();toast('Données restaurées.');meteo();if(ph&&typeof ph==='object')phimp(ph)},
wipeok(){clearTimeout(MTO);MTO=0;MTX=null;D=fresh();UN=[];UF=null;V.w=null;V.ed=null;V.day=null;MT=null;dbx('readwrite',s=>s.clear()).catch(()=>{});phdb('readwrite',s=>s.clear()).catch(()=>{});Object.keys(PH).forEach(k=>{URL.revokeObjectURL(PH[k]);delete PH[k];delete PHR[k]});try{[KEY,KEY+'_bak',KEY+'_big',MK].forEach(k=>localStorage.removeItem(k))}catch(e){}BIG=0;save();closeS();V.t='home';render()},
// brouillon : rien ne change tant qu'on n'enregistre pas
pf(d){['poids','taille','age'].forEach(k=>PF[k]=$('#p'+k).value);PF[d.k]=d.k==='act'?+d.v:d.v;document.querySelectorAll(`[data-a=pf][data-k=${d.k}]`).forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))},
pfok(){const p=num($('#ppoids').value),t=num($('#ptaille').value),a=num($('#page').value);if(p<35||p>250||t<130||t>230||a<14||a>99)return toast('Vérifie ton poids, ta taille et ton âge.');if(PF.obj!==D.pr.obj)D.adj=0;Object.assign(D.pr,PF,{poids:p,taille:t,age:a,ok:1});D.wt[tod()]=p;save();closeS();render(1)}
});
// photos de machines dans la sauvegarde
const PHR={};
const phexp=()=>{const o={};for(const k in PHR){const u=new Uint8Array(PHR[k]);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));o[k]=btoa(s)}return o};
async function phimp(p){let n=0;for(const k of Object.keys(p).slice(0,400)){if(!/^[\w-]{1,30}$/.test(k)||typeof p[k]!=='string'||p[k].length>3e6)continue;try{const a=Uint8Array.from(atob(p[k]),c=>c.charCodeAt(0)).buffer;await phdb('readwrite',s=>s.put(a,k));PHR[k]=a;if(PH[k])URL.revokeObjectURL(PH[k]);PH[k]=URL.createObjectURL(new Blob([a],{type:'image/jpeg'}));n++}catch(e){}}if(n)render(1)}
document.addEventListener('input',e=>{if('snt'in e.target.dataset&&SE){SE.note=e.target.value;save()}});
