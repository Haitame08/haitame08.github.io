'use strict';
/* 4PHASES, moteur : calculs purs, sans affichage. Un jour = nombre entier de jours depuis 1970. */
const toN=s=>Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))/864e5;
const toS=n=>new Date(n*864e5).toISOString().slice(0,10);
const isDay=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&toS(toN(s)||0)===s;
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const lim=(x,a,b)=>Math.min(b,Math.max(a,x));

/* Situations. cyc : le corps fait ses propres cycles. sd : incertitude de départ (jours), max : au-delà, cycle non suivi. lo-hi : durées habituelles. */
const SIT={
 nat:{n:'Cycle naturel',d:'Sans hormones : aucune contraception, préservatif ou stérilet au cuivre',cyc:1,sd:2.5,max:60,lo:21,hi:35},
 irr:{n:'Cycles irréguliers ou SOPK',d:'Durées très variables, ovaires polykystiques, règles espacées',cyc:1,sd:7,max:120,lo:21,hi:35},
 ado:{n:'Mes règles sont récentes',d:'Premières règles il y a moins de 3 ans',cyc:1,sd:6,max:90,lo:21,hi:45},
 pil:{n:'Pilule, patch ou anneau',d:'Œstroprogestatif, par plaquettes ou par semaines',h:1},
 pro:{n:'Implant, stérilet hormonal, progestatif',d:'Pilule sans œstrogènes, injection, implant ou stérilet hormonal',h:1},
 arr:{n:'J’ai arrêté une contraception',d:'Hormones arrêtées récemment, les cycles reviennent',cyc:1,sd:6,max:120,lo:21,hi:35},
 gro:{n:'Enceinte',d:'Suivi en semaines d’aménorrhée'},
 pos:{n:'Après un accouchement',d:'En attendant le retour de couches, avec ou sans allaitement',cyc:1,sd:8,max:120,lo:21,hi:35},
 per:{n:'Périménopause',d:'Vers la quarantaine ou la cinquantaine, règles qui se dérèglent',cyc:1,sd:8,max:180,lo:21,hi:35},
 men:{n:'Ménopause',d:'Plus de règles depuis au moins 12 mois'}};
const DEB='2000-01-01';
const DEF={L:28,P:5,lut:14};

/* Saignements : 1 spotting (n'ouvre jamais un cycle), 2 léger, 3 moyen, 4 abondant. */
function findCycles(days,a=-1/0,b=1/0){
  const g=[],x=Object.keys(days).filter(k=>isDay(k)&&days[k].flow>=2).map(toN).filter(n=>n>=a&&n<b).sort((p,q)=>p-q);
  for(const n of x){const c=g[g.length-1];
    if(c&&n-c.end<=2)c.end=n;                      // un jour de pause toléré
    else if(!c||n-c.start>=15)g.push({start:n,end:n,extra:[]});
    else c.extra.push(n)}                          // trop tôt pour être des règles
  g.forEach((c,i)=>{c.bleed=c.end-c.start+1;c.len=g[i+1]?g[i+1].start-c.start:null});
  return g}

/* Ovulation d'après les signes : 3 températures au-dessus des 6 précédentes, sinon test LH positif. */
function ovSign(days,start,stop){
  const t=[];let lh=null;
  for(let n=start;n<stop;n++){const x=days[toS(n)];if(!x)continue;const d=n-start+1;
    if(x.temp)t.push([d,x.temp]);if(x.lh==='pos'&&d>=6)lh=lh===null||d-lh>10?d:lh}   // après une fausse alerte, le pic suivant compte
  for(let i=6;i+2<t.length;i++){const m=Math.max(...t.slice(i-6,i).map(x=>x[1])),a=t.slice(i,i+3);
    if(t[i][0]-t[i-6][0]<=10&&a[2][0]-a[0][0]<=4&&a.every(x=>x[1]>m)&&a[2][1]>=m+.195)return{ov:t[i][0]-1,by:'temp',n:t.length}}
  return lh?{ov:lh+1,by:'lh',n:t.length}:{ov:null,by:null,n:t.length}}

const sitAt=(p,n)=>{let r=p.sit[0];for(const s of p.sit)if(toN(s.d)<=n)r=s;return r};

/* Plaquette, patch ou anneau : position du jour n. */
function pack(s,n){const act=s.act??21,tot=act+(s.pau??7),i=(((n-toN(s.d0))%tot)+tot)%tot+1;
  return{i,act,tot,pau:tot-act,on:i<=act,start:n-i+1}}

/* Loi normale discrète. */
const gauss=(n,m,s)=>Math.exp(-((n-m)**2)/(2*s*s));
function startLaw(m,s,from){ // probabilité que les règles commencent chaque jour, sachant qu'elles n'ont pas commencé
  let q=[],sum=0;const lo=Math.max(from,Math.floor(m-3.5*s)),hi=Math.ceil(m+3.5*s);
  for(let n=lo;n<=hi;n++){const v=gauss(n,m,s);q.push([n,v]);sum+=v}
  if(sum<.02){q=[];const w=Math.max(6,Math.round(3*s));for(let n=from;n<from+w;n++)q.push([n,1]);sum=w}
  return q.map(([n,v])=>[n,v/sum])}

function analyse(p,T){
  const days=p.days,set={...DEF,...p.set},S=sitAt(p,T),K=SIT[S.t],sd0=K.sd||3;
  // 1. périodes où le corps fait ses propres cycles
  const runs=[];p.sit.forEach((s,i)=>{const a=toN(s.d),b=p.sit[i+1]?toN(p.sit[i+1].d):1/0,k=SIT[s.t];if(!k.cyc)return;
    const l=runs[runs.length-1];if(l&&l.b===a&&s.t!=='pos'&&s.t!=='arr')l.b=b;else runs.push({a:s.t==='pos'?a+28:a,b,max:0,t:s.t});
    const r=runs[runs.length-1];r.max=Math.max(r.max,k.max)});
  runs.forEach(r=>r.cy=findCycles(days,r.a,Math.min(r.b,T+1)));
  const run=K.cyc?runs[runs.length-1]:null,cy=run?run.cy:[],past=runs.flatMap(r=>r.cy);
  // 2. ce que ses cycles nous apprennent : durée, variabilité, phase lutéale
  const src=run?cy:[],lens=src.map(c=>c.len).filter(x=>x&&x<=run.max).slice(-10);
  let w=1,sw=1.5,sx=1.5*set.L;const lw=[...lens].reverse().map(x=>{const r=[x,w];sw+=w;sx+=w*x;w*=.85;return r});
  const mu=sx/sw,avg=Math.round(mu);let v=1.5*sd0*sd0,vw=1.5;for(const[x,k]of lw){v+=k*(x-mu)**2;vw+=k}
  let sd=Math.max(1,Math.sqrt(v/vw));
  const signs=new Map(past.map(c=>[c,ovSign(days,c.start,c.len?c.start+c.len:T+1)]));
  const lu=past.filter(c=>c.len&&signs.get(c).ov).map(c=>c.len-signs.get(c).ov).filter(x=>x>=7&&x<=18).slice(-8);
  const lut=Math.round((lu.reduce((a,b)=>a+b,0)+2*set.lut)/(lu.length+2));
  const done=past.filter(c=>c.len||T-c.end>=2).map(c=>c.bleed).slice(-6),avgP=done.length?Math.round(mean(done)):set.P;
  // 3. découpage de chaque cycle en phases
  const mk=(start,L,P,sg)=>({start,L,P,ov:lim(lim(sg?.ov??L-lut,P+1,1/0),3,Math.max(3,L-1)),by:sg?.by||null});
  const segs=[];
  for(const r of runs)r.cy.forEach((c,i)=>{const sg=signs.get(c),last=i===r.cy.length-1;
    if(c.len)segs.push({...mk(c.start,c.len,c.bleed,sg),kind:c.len>r.max?'gap':'past',c});
    else if(r!==run)segs.push({...mk(c.start,Math.max(3,Math.min(60,r.b-c.start)),c.bleed,sg),kind:'cut',c});
    else if(last)segs.push({...mk(c.start,sg.ov?sg.ov+lut:avg,T-c.end>=2?c.bleed:Math.max(c.bleed,avgP),sg),kind:'now',c})});
  const now=segs.find(s=>s.kind==='now')||null;
  let day=null,next=null,late=0,etat=null,law=[],prob=new Map(),rg=0,stale=false,flou=false;
  if(now){day=T-now.start+1;stale=day>run.max;if(now.by)sd=Math.min(sd,1.8);
    rg=Math.max(1,Math.round(1.28*sd));next=now.start+now.L;late=Math.max(0,T-next);
    flou=sd>4&&!now.by;etat=stale?'arret':T<next?'normal':T<=next+rg?'attendu':'retard';
    if(!stale){law=startLaw(next,sd,T+(days[toS(T)]?.flow>=2?1:0));
      const m1=law.reduce((a,[n,q])=>a+n*q,0),v1=law.reduce((a,[n,q])=>a+q*(n-m1)**2,0);
      for(let k=0;k<6;k++){const l=k?startLaw(m1+k*avg,Math.sqrt(v1+k*sd*sd),T+1):law;
        for(const[n,q]of l)for(let j=0;j<avgP;j++)prob.set(n+j,(prob.get(n+j)||0)+q)}
      if(sd<=4&&etat!=='retard')for(let k=0,st=Math.max(next,T);k<6;k++,st+=avg)segs.push({...mk(st,avg,avgP),kind:'next'})}}
  const m={p,days,set,S,K,T,run,cy,past,lens,avg,sd,avgP,lut,lu,segs,now,day,next,late,etat,law,prob,rg,stale,flou,signs};
  m.fert=now&&!stale?{a:now.start+now.ov-1-5-(now.by?0:lim(Math.round((sd-2.5)*.8),0,5)),b:now.start+now.ov+(now.by?0:lim(Math.round((sd-2.5)*.8),0,5))}:null;
  if(S.t==='pil')m.pk=pack(S,T);
  if(S.t==='gro'){const j=T-toN(S.ddr||S.d);m.gr={j,sa:Math.floor(j/7),r:j%7,dpa:toN(S.ddr||S.d)+287,tri:j<105?1:j<203?2:3}}
  if(S.t==='pos')m.nais=T-toN(S.d);
  m.lastBleed=Object.keys(days).filter(k=>days[k].flow>=1&&toN(k)<=T).sort().pop()||null;
  return m}

const phaseOf=(c,d)=>d<=c.P?'r':d<c.ov-1?'f':d<=c.ov+1?'o':'l';
/* Tout ce qu'on sait d'un jour donné. */
function at(m,n){
  const s=sitAt(m.p,n),o={n,s,pb:n>m.T?Math.min(1,m.prob.get(n)||0):n===m.T&&!(m.days[toS(n)]?.flow)?Math.min(1,m.prob.get(n)||0):0};
  if(s.t==='pil'){o.pk=pack(s,n);return o}
  if(s.t==='gro'){const j=n-toN(s.ddr||s.d);o.sa=Math.floor(j/7);o.r=j%7;return o}
  if(!SIT[s.t].cyc)return o;
  let c=null;for(const x of m.segs)if(x.start<=n)c=x;if(!c)return o;
  const d=n-c.start+1;if(d>c.L&&!(c.kind==='now'&&n<=m.T))return o;
  if(c.kind==='gap'||(c.kind==='now'&&m.stale))return o;
  o.c=c;o.d=d;o.phase=phaseOf(c,d);o.ov=d===c.ov;
  o.fertile=c.kind==='now'&&m.fert?n>=m.fert.a&&n<=m.fert.b:d>=c.ov-5&&d<=c.ov+1;return o}

/* Hormones : courbes de référence, chaque hormone en % de son propre pic. */
const REF={
 e2:[[1,14],[4,17],[7,28],[9,45],[11,80],[12,100],[13,92],[14,56],[15,40],[16,41],[18,54],[20,64],[22,65],[24,54],[26,33],[28,17],[29,14]],
 p4:[[1,6],[3,3],[10,3],[13,5],[14,9],[15,20],[17,55],[19,86],[21,100],[23,92],[25,64],[27,24],[28,11],[29,6]],
 lh:[[1,12],[6,14],[10,17],[11.5,27],[12.3,66],[13,100],[13.8,62],[14.7,22],[16,14],[21,9],[29,12]],
 fsh:[[1,48],[3,58],[5,54],[8,40],[11,30],[12,46],[13,100],[14,50],[15,30],[18,20],[23,16],[27,30],[29,48]],
 g_hcg:[[2,0],[4,3],[6,28],[8,72],[10,100],[12,82],[15,38],[20,18],[30,15],[42,14]],
 g_p4:[[2,6],[8,13],[12,18],[20,36],[30,70],[37,97],[42,100]],
 g_e2:[[2,1],[10,8],[20,34],[30,65],[42,100]]};
const SL={};
for(const k in REF){const p=REF[k],h=[],s=[],m=[];for(let i=0;i<p.length-1;i++){h[i]=p[i+1][0]-p[i][0];s[i]=(p[i+1][1]-p[i][1])/h[i]}
  m[0]=s[0];m[p.length-1]=s[s.length-1];for(let i=1;i<p.length-1;i++)m[i]=s[i-1]*s[i]<=0?0:2/(1/s[i-1]+1/s[i]);SL[k]={h,m}}
function ref(k,x){const p=REF[k],{h,m}=SL[k];x=lim(x,p[0][0],p[p.length-1][0]);let i=0;while(i<p.length-2&&x>p[i+1][0])i++;
  const t=(x-p[i][0])/h[i],a=p[i][1],b=p[i+1][1];
  return lim((1+2*t)*(1-t)**2*a+t*(1-t)**2*h[i]*m[i]+t*t*(3-2*t)*b+t*t*(t-1)*h[i]*m[i+1],0,100)}
const toRef=(c,d)=>{if(d>c.ov)return 14+(d-c.ov)*14/(c.L-c.ov);
  if(c.ov<9)return 1+(d-1)*13/(c.ov-1);return d>=c.ov-7?14-(c.ov-d):1+(d-1)*6/Math.max(1,c.ov-8)};
const level=(k,c,d)=>ref(k,toRef(c,lim(d,1,c.L+1)));

/* Symptômes et humeurs. */
const SYM={cr:'Crampes',te:'Maux de tête',se:'Seins sensibles',ba:'Ballonnements',fa:'Fatigue',ac:'Acné',do:'Mal de dos',na:'Nausées',so:'Sommeil agité',fr:'Envies de grignoter',di:'Digestion perturbée',bo:'Bouffées de chaleur',su:'Sueurs nocturnes',se2:'Sécheresse intime',ar:'Douleurs articulaires',pa:'Palpitations',ja:'Jambes lourdes',re:'Remontées acides',pi:'Pilosité gênante',pr:'Perte de cheveux',ov:'Douleur d’ovulation',li:'Libido plus forte'};
const MOOD={ca:'Calme',jo:'Joyeuse',mo:'Motivée',se:'À fleur de peau',ir:'Irritable',an:'Anxieuse',tr:'Triste',br:'Esprit embrumé'};
const COM=['cr','te','ba','fa','do','so'];
const SYMS={nat:[...COM,'se','ac','na','fr','di','ov','li'],irr:[...COM,'ac','pi','pr','se','fr','di','ov'],ado:[...COM,'ac','na','se','fr'],pil:['te','na','se','ba','fa','ac','cr','so','ja'],pro:['te','ac','se','ba','fa','cr','so','do'],arr:[...COM,'ac','pr','se','fr','li'],gro:['na','fa','re','do','ja','se','so','te','di','cr'],pos:['fa','so','do','cr','te','bo','se2','pr'],per:['bo','su','so','fa','te','ar','pa','se2','se','cr','ba','do'],men:['bo','su','so','ar','se2','pa','fa','te','do']};
const POSI=new Set(['ca','jo','mo','li']);

/* Habitudes : ce qui revient au même moment, cycle après cycle. */
function habitudes(m){
  const cs=m.past.filter(c=>c.len&&c.len<=60).map(c=>({c,ks:new Map,any:0})).slice(-8),lab={};
  for(const o of cs){const{c}=o,half=Math.ceil(c.len/2);
    for(let n=c.start;n<c.start+c.len;n++){const x=m.days[toS(n)];if(!x)continue;const d=n-c.start+1,k=d<=half?'d'+d:'f'+(c.len-d+1);
      const it=[...Object.keys(x.sym||{}).map(a=>'s:'+a),...(x.mood||[]).map(a=>'m:'+a)];if(it.length||x.en||x.flow)o.any=1;
      for(const i of it){if(!o.ks.has(i))o.ks.set(i,new Set);o.ks.get(i).add(k)}}}
  const use=cs.filter(o=>o.any),N=use.length;if(N<2)return[];
  const all=new Set(use.flatMap(o=>[...o.ks.keys()])),out=[];
  for(const i of all)for(const z of ['d','f']){const f=[];
    for(let j=1;j<=14;j++)f[j]=use.filter(o=>{const s=o.ks.get(i);return s&&(s.has(z+j)||s.has(z+(j-1))&&s.has(z+(j+1)))}).length;
    for(let j=1;j<=14;j++){if(f[j]<2||f[j]/N<.55)continue;let e=j;while(e<14&&f[e+1]>=2&&f[e+1]/N>=.55)e++;
      const hit=use.filter(o=>{const s=o.ks.get(i);if(!s)return 0;for(let q=j;q<=e;q++)if(s.has(z+q))return 1;return 0}).length;
      // vraie habitude : plusieurs jours de suite (ou le tout premier), et nettement plus souvent là qu'ailleurs dans le cycle
      let din=0,dout=0,tin=0,tout=0;for(const o of use){const s=o.ks.get(i);for(let d=1;d<=o.c.len;d++){const dd=d<=Math.ceil(o.c.len/2)?'d'+d:'f'+(o.c.len-d+1),k=+dd.slice(1),w=dd[0]===z&&k>=j&&k<=e,h=s&&s.has(dd)?1:0;if(w){tin++;din+=h}else{tout++;dout+=h}}}
      if(e-j<10&&(e>j||j===1)&&din/tin>=1.8*(dout/Math.max(1,tout)))out.push({i,z,a:j,b:e,hit,N});j=e}}
  const nm=i=>i[0]==='s'?SYM[i.slice(2)]||(m.p.perso||{})[i.slice(2)]:MOOD[i.slice(2)];
  return out.map(o=>({...o,nom:nm(o.i),f:o.hit/o.N})).filter(o=>o.nom).sort((a,b)=>b.f-a.f||b.b-b.a-(a.b-a.a))}
/* Position d'un jour dans une habitude. */
function habitAt(m,h,n){const o=at(m,n);if(!o.c||o.c.kind==='gap')return false;const k=h.z==='d'?o.d:o.c.L-o.d+1;return k>=h.a&&k<=h.b&&k>0}

/* Chaque cycle reçoit ses étiquettes. */
function classer(m,s){
  const K=SIT[sitAt(m.p,s.start).t],t=[],sg=m.signs.get(s.c)||{},add=(n,g)=>t.push({n,g}); // g : ok, info, vu
  if(s.kind==='gap')return[{n:'Période non suivie',g:'info'}];
  if(s.kind==='past'){
    if(s.L<21)add('Court',"vu");else if(s.L>(K.hi||35))add('Long','vu');
    const o=m.lens;if(o.length>3&&s.L>=21&&s.L<=(K.hi||35)){const x=[...o].sort((a,b)=>a-b)[o.length>>1];if(Math.abs(s.L-x)>=6)add('Inhabituel pour toi','info')}
    let late=0;for(let n=s.start+7;n<s.start+s.L;n++)if(m.days[toS(n)]?.temp)late++;
    if(sg.by==='temp'){add('Ovulation confirmée, J'+s.ov,'ok');if(s.L-s.ov<10)add('Phase lutéale courte','vu')}
    else if(late>=Math.max(12,(s.L-7)*.65))add('Ovulation non repérée','info');
    else if(sg.by==='lh')add('Ovulation probable, J'+s.ov,'ok')}
  else if(s.by==='temp')add('Ovulation confirmée, J'+s.ov,'ok');else if(s.by==='lh')add('Ovulation probable, J'+s.ov,'ok');
  if(s.c.bleed>7)add('Règles longues','vu');
  let ex=0;for(let n=s.c.end+2;n<s.start+(s.kind==='now'?m.day:s.L)-2;n++)if(m.days[toS(n)]?.flow>0)ex=1;if(ex)add('Saignements entre les règles','info');
  if(!t.length&&s.kind==='past')add('Dans la moyenne','ok');
  return t}

/* Le portrait du cycle de cette personne. */
function signature(m){
  const L=m.lens,o=[];if(L.length<2)return null;
  const lo=Math.min(...L),hi=Math.max(...L),av=Math.round(mean(L)),e=hi-lo,K=m.K;
  const reg=e<=7?'réguliers':e<=(m.S.t==='ado'?20:12)?'variables':'irréguliers',du=av<24?'courts':av>32?'longs':'de durée moyenne';
  const ovs=m.past.filter(c=>c.len&&m.signs.get(c).ov).map(c=>m.signs.get(c).ov).slice(-8);
  // syndrome prémenstruel : ressentis des 5 derniers jours comparés au début du cycle après les règles
  let a=[0,0],b=[0,0];for(const c of m.past.filter(c=>c.len&&c.len<=60).slice(-6))for(let n=c.start;n<c.start+c.len;n++){const x=m.days[toS(n)];if(!x)continue;const d=n-c.start+1,z=d>c.len-5?a:d>c.bleed&&d<=c.bleed+7?b:null;if(!z)continue;z[1]++;
    z[0]+=Object.keys(x.sym||{}).filter(k=>!POSI.has(k)).length+(x.mood||[]).filter(k=>!POSI.has(k)).length}
  const sp=a[1]>=6&&b[1]>=6?a[0]/a[1]-b[0]/b[1]:null;
  return{lo,hi,av,e,reg,du,ov:ovs.length>=2?[Math.min(...ovs),Math.max(...ovs)]:null,lut:m.lu.length>=2?Math.round(mean(m.lu)):null,P:m.avgP,spm:sp===null?null:sp>=1.5?'marqué':sp>=.5?'léger':'absent',K}}

/* Points à surveiller, selon la situation. */
function alertes(m){
  const o=[],{days,S,K,T}=m,cy=m.past.slice(-6),L=m.lens,t=S.t,add=(n,x)=>o.push({n,x});
  const rec=(f,k)=>{let c=0;for(let n=T-k;n<=T;n++){const d=days[toS(n)];if(d&&f(d))c++}return c};
  if(t==='men'&&rec(d=>d.flow>0,60))add('Saignement après la ménopause','Il doit toujours être examiné par un médecin, sans attendre, même s’il est léger.');
  if(t==='gro'&&rec(d=>d.flow>0,7))add('Saignement pendant la grossesse','Appelle ta maternité, ta sage-femme ou ton médecin dès aujourd’hui. S’il est abondant ou douloureux, va aux urgences ou appelle le 15.');
  if(t==='pos'&&!cy.length&&rec(d=>d.flow===4,3)>1)add('Saignements abondants après l’accouchement','Appelle ta maternité. S’ils trempent une protection en moins d’une heure ou s’accompagnent de fièvre ou de malaise, appelle le 15.');
  if(K.cyc){
    const od=L.slice(-6).filter(x=>x<K.lo||x>K.hi).length;
    if(od>1&&t!=='per')add('Durée de cycle hors repères',od+' de tes derniers cycles durent moins de '+K.lo+' jours ou plus de '+K.hi+' jours.');
    if(m.day>90&&t!=='per'&&t!=='pos'&&!m.stale||m.day>90&&(t==='nat'||t==='irr'||t==='ado'||t==='arr')&&m.day<400)add('Pas de règles depuis plus de 3 mois','Fais un test de grossesse si c’est possible, et prends rendez-vous.');
    const st=t==='arr'&&!m.now?T-toN(S.d):0;if(st>90)add('Pas de règles 3 mois après l’arrêt','C’est le bon moment pour en parler à ton médecin ou à ta sage-femme.');
    const sh=cy.filter(c=>c.len&&m.signs.get(c).by==='temp'&&c.len-m.signs.get(c).ov<10).length;if(sh>1&&S.but==='bebe')add('Phases lutéales courtes','Moins de 10 jours sur '+sh+' cycles : à signaler lors d’un rendez-vous si tu essaies de concevoir.')}
  const lg=cy.filter(c=>c.bleed>7).length;if(lg)add('Règles de plus de 7 jours',lg>1?'Sur '+lg+' de tes derniers cycles.':'Sur un de tes derniers cycles.');
  let hv=0,mid=0;for(const c of cy){const e=c.len?c.start+c.len:T+1;let h=0,x=0;for(let n=c.start;n<e;n++){const d=days[toS(n)];if(!d)continue;if(d.flow===4)h++;if(d.flow>0&&n>c.end+1&&n<e-2)x=1}hv+=h>2;mid+=x}
  if(hv)add('Saignements abondants','3 jours ou plus au cours d’un même cycle.');
  if(mid>1)add('Saignements entre les règles','Sur '+mid+' cycles.');
  if((t==='pro'||t==='pil')&&rec(d=>d.flow>=2,30)>10)add('Saignements fréquents sous contraception','Plus de 10 jours sur le dernier mois. Fréquent les premiers mois, à signaler si cela dure.');
  const mo=new Set;for(const k in days)if(toN(k)>T-190&&(days[k].sym?.cr>2||days[k].dl>=7))mo.add(k.slice(0,7));
  if(mo.size>1&&t!=='gro')add('Douleurs fortes qui reviennent','Notées sur '+mo.size+' mois différents. Des douleurs qui gênent la vie courante ne sont pas normales : parle d’endométriose avec ton médecin.');
  return o}

/* Quand la situation déclarée ne colle plus à ce qui est noté. */
function suggestions(m){
  const o=[],t=m.S.t,L=m.lens,e=L.length?Math.max(...L.slice(-6))-Math.min(...L.slice(-6)):0,add=(k,n,x)=>o.push({k,n,x});
  if(t==='nat'&&L.length>=4&&e>=13)add('irr','Tes cycles varient beaucoup','De '+Math.min(...L.slice(-6))+' à '+Math.max(...L.slice(-6))+' jours. Le mode « Cycles irréguliers » te donnera des prévisions plus prudentes.');
  if((t==='irr'||t==='arr'||t==='ado')&&L.length>=5&&e<=6)add('nat','Tes cycles sont devenus réguliers','Seulement '+e+' jours d’écart. Le mode « Cycle naturel » te donnera des dates plus précises.');
  if(t==='pos'&&m.cy.length>=2)add('nat','Tes cycles sont revenus','Tu peux passer en « Cycle naturel ».');
  if(t==='per'&&m.now&&m.day>365)add('men','12 mois sans règles','C’est la définition de la ménopause. Tu peux changer de mode, et en parler à ton médecin.');
  return o}
function hautePlateau(m){ // température haute 18 jours ou plus après l'ovulation : test de grossesse conseillé
  if(!m.now||m.now.by!=='temp')return 0;const d=m.day-m.now.ov;if(d<18)return 0;const o=m.now.start+m.now.ov-1;
  const lo=[],hi=[];for(let n=m.now.start;n<=m.T;n++){const t=m.days[toS(n)]?.temp;if(t)(n<=o?lo:hi).push(t)}
  return hi.length>10&&Math.min(...hi.slice(-4))>Math.max(...lo.slice(-6))-.03?d:0}
if(typeof module!=='undefined')module.exports={toN,toS,isDay,mean,lim,SIT,DEB,DEF,findCycles,ovSign,sitAt,pack,startLaw,analyse,phaseOf,at,REF,ref,level,SYM,MOOD,SYMS,habitudes,habitAt,classer,signature,alertes,suggestions,hautePlateau};
