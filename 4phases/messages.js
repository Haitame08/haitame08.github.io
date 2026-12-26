'use strict';
/* Messages « prendre des nouvelles ». Partagé avec le service worker : aucun accès à la page.
   Par défaut, rien sur la santé : l'écran verrouillé est visible par tout le monde. */
const MSG={
 matin:[['Bonjour, bien dormi ?','Dis-moi comment tu te sens ce matin.'],['Comment démarre ta journée ?','Humeur, énergie : trente secondes suffisent.'],['Un petit point du matin ?','Note comment tu te sens au réveil.']],
 jour:[['Comment se passe ta journée ?','Fais une petite pause et note comment tu te sens.'],['Et toi, comment ça va ?','Un mot, une humeur, et c’est noté.'],['On fait le point ?','Humeur, énergie, symptômes : dis-moi tout.']],
 soir:[['Comment s’est passée ta journée ?','Humeur, énergie, symptômes : note-la en un instant.'],['Et toi, comment ça va ce soir ?','Un mot, une humeur, et c’est noté.'],['On fait le point avant de dormir ?','Trente secondes pour ta journée.'],['Ta journée en trois touches','Comment te sens-tu ce soir ?'],['Un moment pour toi','Raconte ta journée, même en deux mots.']],
 nouvelles:[['On prend de tes nouvelles','Ça fait quelques jours. Comment vas-tu ?'],['Tout va bien ?','Reviens quand tu veux : un petit mot suffit pour reprendre.'],['Comment vas-tu en ce moment ?','Note ta journée, sans rattraper les autres.']]};
function message(sg,st,d){
  if(sg.t==='essai')return{t:'C’est activé',b:'Je prendrai de tes nouvelles ici, à l’heure que tu as choisie.'};
  const h=d.getHours(),T=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5,pick=l=>{const x=l[T%l.length];return{t:x[0],b:x[1]}};
  const p=st&&st.pr&&st.pr[st.cur],k=p&&p.days[toS(T)];
  if(k&&!(st.nt&&st.nt.dt&&aPrendre(p,T)&&!k.pil))return{t:'Ta journée est notée, merci',b:h<18?'Bonne journée à toi.':'Bonne soirée à toi.'};
  if(p&&st.nt&&st.nt.dt){const x=perso(p,T,h);if(x)return x}
  return pick(sg.t==='nouvelles'?MSG.nouvelles:h<11?MSG.matin:h<18?MSG.jour:MSG.soir)}
const aPrendre=(p,T)=>{const s=sitAt(p,T);return s.t==='pil'&&(s.fo||'pilule')==='pilule'&&pack(s,T).on};
/* Seulement si la personne a accepté les messages personnels. */
function perso(p,T,h){const m=analyse(p,T),t=m.S.t,j=h<18?'aujourd’hui':'ce soir';
  if(t==='pil'&&m.pk.on&&(m.S.fo||'pilule')==='pilule')return{t:'Pilule prise '+j+' ?',b:'Coche-la, et note ta journée au passage.'};
  if(t==='pil'&&m.pk.pau&&m.pk.i===m.pk.tot)return{t:'Nouvelle plaquette demain',b:'Et toi, comment te sens-tu '+j+' ?'};
  if(t==='gro')return m.gr.sa<42?{t:m.gr.sa+' SA : comment te sens-tu ?',b:'Note ta journée, même les petits détails.'}:null;
  if(!m.now||m.stale)return null;const n=m.next-T;
  if(m.etat==='retard')return{t:'Tes règles sont-elles arrivées ?',b:'Note-le pour garder des prévisions justes.'};
  if(!m.flou&&(n===1||n===2))return{t:n===1?'Tes règles sont prévues demain':'Tes règles approchent',b:'Comment te sens-tu '+j+' ?'};
  if(m.etat==='attendu')return{t:'Tes règles peuvent arriver d’un jour à l’autre',b:'Comment te sens-tu '+j+' ?'};
  if(m.days[toS(T-1)]&&m.days[toS(T-1)].flow>1)return{t:'Comment ça va pendant tes règles ?',b:'Note ton flux et tes douleurs du jour.'};
  const hb=habitudes(m).find(x=>x.i[0]==='s'&&!POSI.has(x.i.slice(2))&&habitAt(m,x,T));
  return hb?{t:'Comment te sens-tu '+j+' ?',b:hb.nom+' : c’est souvent le moment, chez toi. Est-ce le cas ?'}:null}
if(typeof module!=='undefined')module.exports={message,perso,MSG};
