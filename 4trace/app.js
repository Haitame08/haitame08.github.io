'use strict';
/* 4TRACE : l'application. Le serveur (dossier serveur/) tient la ligne d'enregistrement et envoie les mails. */
const $=s=>document.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem('4trace-'+k))??d}catch{return d}},garder=(k,v)=>{try{localStorage.setItem('4trace-'+k,JSON.stringify(v))}catch{}};
const TYPES={client:'Client',fournisseur:'Fournisseur',autre:'Autre'};
let CX=lire('cx',null),ETAT=lire('etat',null),VUE='enr',FILTRE='tous',CHERCHE='',CHARGE=false,ERREUR='',SON=null;
let SAISIE=lire('saisie',{qui:'',type:'client',objet:''}),APPELS=CX?lire('appels',[]):lire('exemples',null)??exemples();

function exemples(){const j=n=>new Date(Date.now()-n*36e5).toISOString();return[
 {id:'ex1',debut:j(3),duree:754,qui:'Mme Exemple',type:'client',objet:'Devis',note:'',mail:'envoye'},
 {id:'ex2',debut:j(27),duree:312,qui:'Fournisseur Exemple',type:'fournisseur',objet:'Délai de livraison',note:'Rappeler lundi.',mail:'envoye'},
 {id:'ex3',debut:j(52),duree:48,qui:'',type:'autre',objet:'',note:'',mail:'echec',erreur:'Exemple d’envoi raté : on peut le renvoyer.'}]}
const garderAppels=()=>garder(CX?'appels':'exemples',APPELS);

/* Échanges avec le serveur */
async function api(m,chemin,corps,opt={}){let r;
 try{r=await fetch(CX.url+'/api/'+chemin,{method:m,headers:{authorization:'Bearer '+CX.cle,...(corps?{'content-type':'application/json'}:{})},body:corps?JSON.stringify(corps):undefined,keepalive:opt.keepalive})}
 catch{throw Error('Serveur injoignable. Vérifie ta connexion.')}
 if(!r.ok)throw Error((await r.json().catch(()=>({}))).erreur||`Erreur du serveur (${r.status})`);
 return opt.brut?r.blob():r.json()}
async function charger(){if(!CX||CHARGE)return;CHARGE=true;ERREUR='';
 try{const[e,l]=await Promise.all([api('GET','etat'),api('GET','appels')]);ETAT=e;APPELS=l;garder('etat',e);garderAppels();await rattraper()}
 catch(e){ERREUR=e.message}CHARGE=false;if(!$('#dlg').open&&VUE!=='enr'||!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName))rendre()}
/* Si le réseau a coupé au moment d'appeler la ligne, le nom saisi est remis sur l'appel qui a suivi. */
async function rattraper(){const p=lire('parti',null);if(!p)return;const a=APPELS.find(a=>!a.qui&&Date.parse(a.debut)>p.le-6e4&&Date.parse(a.debut)-p.le<9e5);
 if(a&&p.qui){Object.assign(a,await api('PATCH','appels/'+a.id,{qui:p.qui,type:p.type,objet:p.objet}));garderAppels()}
 if(a||Date.now()-p.le>864e5||APPELS.some(x=>Date.parse(x.debut)>p.le-6e4))garder('parti',null)}

/* Textes */
const duree=s=>s<60?s+' s':s<3600?`${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')}`:`${Math.floor(s/3600)} h ${String(Math.floor(s%3600/60)).padStart(2,'0')}`;
const heure=d=>new Date(d).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const jour=d=>{const a=new Date(d),b=new Date,n=Math.round((new Date(b.toDateString())-new Date(a.toDateString()))/864e5);return n===0?'Aujourd’hui':n===1?'Hier':a.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',...(a.getFullYear()!==b.getFullYear()?{year:'numeric'}:{})}).replace(/^./,c=>c.toUpperCase())};
const etatMail=a=>({attente:'Mail en cours',envoye:'Mail envoyé','sans-piece':'Mail envoyé sans le son','echec':'Mail non envoyé'})[a.mail];
const joli=n=>/^\+33\d{9}$/.test(n)?'0'+n.slice(3).replace(/(\d)(\d\d)(\d\d)(\d\d)(\d\d)/,'$1 $2 $3 $4 $5'):n;
let tt;function dire(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,3200)}

/* Écrans */
const TEL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
const seg=(nom,vals,v,q)=>`<div class="seg${q?' q':''}" role="group">${Object.entries(vals).map(([k,t])=>`<button type="button" data-a="${nom}" data-v="${k}" aria-pressed="${k===v}">${t}</button>`).join('')}</div>`;
const pret=()=>CX&&ETAT?.ligne&&!ETAT.manquants?.length;
function vueEnr(){const noms=[...new Set(APPELS.map(a=>a.qui).filter(Boolean))].slice(0,30);return`<h1>Enregistrer un appel</h1>
${CX?'':`<div class="essai st"><p><b>Mode essai.</b> La ligne d’enregistrement n’est pas encore branchée, et les appels affichés sont des exemples.</p></div>`}
<div class="st"><label class="f">Avec qui ?<input id="qui" list="noms" value="${h(SAISIE.qui)}" maxlength="80" autocomplete="off" placeholder="Nom ou société"></label><datalist id="noms">${noms.map(n=>`<option value="${h(n)}">`).join('')}</datalist>
${seg('type',TYPES,SAISIE.type)}
<label class="f">Objet (facultatif)<input id="objet" value="${h(SAISIE.objet)}" maxlength="120" autocomplete="off" placeholder="Devis, commande, litige…"></label></div>
${pret()?`<a class="btn gros" id="appeler" href="tel:${h(ETAT.ligne)}">${TEL}Appeler la ligne</a>`:CX?`<button class="gros" data-a="regl">${TEL}Terminer le réglage</button>`:`<button class="gros" data-a="simuler">${TEL}Simuler un appel</button>`}
<div class="st"><h2>Pendant ton appel</h2><ol>
<li><span>Préviens ton interlocuteur que tu enregistres.</span></li>
<li><span>Ouvre 4TRACE et touche <b>Appeler la ligne</b>. L’autre appel passe en attente.</span></li>
<li><span>Quand la ligne répond, touche <b>Fusionner</b> sur l’écran d’appel. Une voix annonce l’enregistrement à tout le monde.</span></li>
<li><span>Raccroche normalement. Le mail part tout seul.</span></li></ol>
<p class="s k">Appels téléphoniques seulement : WhatsApp et FaceTime ne peuvent pas être fusionnés avec la ligne.</p></div>`}
function vueAppels(){const q=CHERCHE.toLowerCase(),l=APPELS.filter(a=>(FILTRE==='tous'||a.type===FILTRE)&&(!q||[a.qui,a.objet,a.note].join(' ').toLowerCase().includes(q)));let g='',out='';
 for(const a of l){const j=jour(a.debut);if(j!==g){out+=(g?'</div></section>':'')+`<section class="st"><h2>${j}</h2><div class="liste">`;g=j}
  out+=`<button class="ap" data-a="ouvrir" data-v="${h(a.id)}"><b>${h(a.qui||'Sans nom')}</b><span class="d">${heure(a.debut)}</span><span class="s k">${TYPES[a.type]}${a.objet?' · '+h(a.objet):''}</span><span class="d k ${a.mail==='echec'?'ko':'s'}">${a.mail==='envoye'?duree(a.duree):etatMail(a)}</span></button>`}
 if(g)out+='</div></section>';
 return`<h1>Appels</h1>${ERREUR?`<p role="alert">${h(ERREUR)} La liste peut dater.</p>`:''}${CX?'':'<p class="s">Exemples, en attendant tes vrais appels.</p>'}
<input id="cherche" type="search" value="${h(CHERCHE)}" placeholder="Nom, objet, note" aria-label="Chercher un appel">
${seg('filtre',{tous:'Tous',client:'Clients',fournisseur:'Fourniss.',autre:'Autres'},FILTRE,1)}
<div id="res" class="st">${out||`<p class="s">${APPELS.length?'Aucun appel ne correspond.':'Aucun appel enregistré pour l’instant.'}</p>`}</div>`}
function vueRegl(){return`<h1>Réglages</h1>${CX?`<section class="st"><h2>Ligne d’enregistrement</h2>
${ERREUR?`<p role="alert">${h(ERREUR)}</p>`:''}<dl><dt>Numéro</dt><dd>${h(joli(ETAT?.ligne||'Pas encore choisi'))}</dd><dt>Mails vers</dt><dd>${h(ETAT?.mail||'Pas encore choisi')}</dd><dt>Serveur</dt><dd>${h(CX.url.replace('https://',''))}</dd></dl>
${ETAT?.manquants?.length?`<p>À remplir sur le serveur : ${ETAT.manquants.map(h).join(', ')}</p>`:''}
<div class="row">${ETAT?.ligne?'<button class="alt" data-a="contact">Ajouter la ligne à mes contacts</button>':''}<button class="alt" data-a="verifier">Vérifier</button><button class="lk" data-a="couper">Déconnecter ce téléphone</button></div></section>`
:`<section class="st"><h2>Brancher la ligne</h2><p>Une fois le serveur en place, colle ici son adresse et ta clé.</p>
<label class="f">Adresse du serveur<input id="url" type="url" inputmode="url" autocapitalize="off" autocomplete="off" placeholder="https://…netlify.app"></label>
<label class="f">Clé<input id="cle" type="password" autocomplete="off"></label><button data-a="brancher">Brancher</button></section>`}
<section class="st"><h2>Bon à savoir</h2><p>Enregistrer une conversation privée sans l’accord de l’autre est puni par la loi en France. C’est pour ça que la ligne annonce toujours l’enregistrement.</p><p>Le son reste chez Twilio et dans ta messagerie. Supprimer un appel ici l’efface chez Twilio, pas dans tes mails.</p></section>`}
const ONG={enr:['Enregistrer','<path d="M5 10v4M9.7 6v12M14.3 4v16M19 9v6"/>'],appels:['Appels','<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'],regl:['Réglages','<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>']};
function rendre(){$('#app').innerHTML=`<main>${{enr:vueEnr,appels:vueAppels,regl:vueRegl}[VUE]()}</main>`;$('#nav').innerHTML='<div>'+Object.entries(ONG).map(([k,[t,d]])=>`<button data-a="vue" data-v="${k}"${k===VUE?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</button>`).join('')+'</div>'}

/* Fiche d'un appel */
const appel=id=>APPELS.find(a=>a.id===id);
function fiche(id){const a=appel(id);if(!a)return;const d=$('#dlg');d.dataset.id=id;d.dataset.type=a.type;
 d.innerHTML=`<div class="st"><div><h2 tabindex="-1" autofocus>${h(a.qui||'Sans nom')}</h2><p class="s">${jour(a.debut)} à ${heure(a.debut)}, ${duree(a.duree)}</p></div>
<div id="son">${CX?'<button class="alt" data-a="ecouter">Écouter</button>':'<p class="s k">Pas de son dans les exemples.</p>'}</div>
<label class="f">Avec qui ?<input id="f-qui" value="${h(a.qui)}" maxlength="80" autocomplete="off"></label>${seg('ftype',TYPES,a.type)}
<label class="f">Objet<input id="f-objet" value="${h(a.objet)}" maxlength="120" autocomplete="off"></label>
<label class="f">Notes<textarea id="f-note" maxlength="2000">${h(a.note)}</textarea></label>
<p class="${a.mail==='echec'?'':'s'} k">${etatMail(a)}.${a.erreur?' '+h(a.erreur):''}</p>
<div class="row"><button data-a="garder">Enregistrer la fiche</button><button class="alt" data-a="mail">Renvoyer le mail</button></div>
<div class="row"><button class="no" data-a="suppr">Supprimer</button><button class="lk" data-a="fermer">Fermer</button></div></div>`;if(!d.open)d.showModal()}
const saisieFiche=()=>({qui:$('#f-qui').value.trim(),type:$('#dlg').dataset.type,objet:$('#f-objet').value.trim(),note:$('#f-note').value.trim()});
async function garderFiche(id){const b=saisieFiche();Object.assign(appel(id),CX?await api('PATCH','appels/'+id,b):b);garderAppels()}
function apercuMail(a){const d=$('#dlg');d.innerHTML=`<div class="st"><h2>Le mail que tu recevrais</h2><div class="mail"><b>${TYPES[a.type]} · ${h(a.qui||'Interlocuteur non précisé')} · ${new Date(a.debut).toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}${a.objet?' · '+h(a.objet):''}</b><span>Durée : ${duree(a.duree)}</span>${a.note?`<span>Notes : ${h(a.note)}</span>`:''}<span>L’enregistrement est joint à ce mail (MP3).</span></div><p class="s k">Simulation : aucun appel ni mail n’est parti.</p><button data-a="fermer">Fermer</button></div>`;if(!d.open)d.showModal()}
const arreterSon=()=>{if(SON)URL.revokeObjectURL(SON);SON=null};

const ACT={
 vue(b){VUE=b.dataset.v;rendre();scrollTo(0,0);charger()},regl(){VUE='regl';rendre();charger()},
 type(b){SAISIE.type=b.dataset.v;garder('saisie',SAISIE);choisir(b)},ftype(b){$('#dlg').dataset.type=b.dataset.v;choisir(b)},
 filtre(b){FILTRE=b.dataset.v;rendre()},ouvrir(b){fiche(b.dataset.v)},fermer(){$('#dlg').close()},
 simuler(){const a={id:'ex'+Date.now(),debut:new Date().toISOString(),duree:20+Math.floor(Math.random()*900),...SAISIE,qui:SAISIE.qui.trim(),objet:SAISIE.objet.trim(),note:'',mail:'envoye'};APPELS.unshift(a);garderAppels();vider();rendre();apercuMail(a)},
 async ecouter(b){b.textContent='Chargement…';b.disabled=true;const id=$('#dlg').dataset.id;try{const s=await api('GET',`appels/${id}/son`,null,{brut:true});if(!$('#dlg').open||$('#dlg').dataset.id!==id)return;arreterSon();SON=URL.createObjectURL(new Blob([s],{type:'audio/mpeg'}));const e=document.createElement('audio');e.controls=true;e.src=SON;$('#son').replaceChildren(e);e.play().catch(()=>{})}catch(e){b.textContent='Écouter';b.disabled=false;throw e}},
 async garder(){await garderFiche($('#dlg').dataset.id);$('#dlg').close();rendre();dire('Fiche enregistrée')},
 async mail(){const id=$('#dlg').dataset.id;await garderFiche(id);if(!CX){appel(id).mail='envoye';delete appel(id).erreur;garderAppels();rendre();return apercuMail(appel(id))}
  const r=await api('POST',`appels/${id}/mail`);const i=APPELS.findIndex(a=>a.id===id);APPELS[i]=r;garderAppels();rendre();if(r.mail==='echec')fiche(id);else $('#dlg').close();dire(etatMail(r))},
 async suppr(b){if(!b.dataset.sur){b.dataset.sur=1;b.textContent='Confirmer : effacer le son et la fiche';return}const id=$('#dlg').dataset.id;if(CX)await api('DELETE','appels/'+id);APPELS=APPELS.filter(a=>a.id!==id);garderAppels();$('#dlg').close();rendre();dire('Appel supprimé')},
 async brancher(){let u;try{u=new URL($('#url').value.trim())}catch{throw Error('Adresse du serveur incorrecte.')}if(u.protocol!=='https:'&&u.hostname!=='localhost')throw Error('L’adresse doit commencer par https://');const cle=$('#cle').value.trim();if(!cle)throw Error('Il manque la clé.');
  const avant=CX;CX={url:u.origin,cle};try{ETAT=await api('GET','etat')}catch(e){CX=avant;throw e}garder('cx',CX);garder('etat',ETAT);APPELS=[];rendre();dire('Ligne branchée');charger()},
 async verifier(){await charger();rendre();if(!ERREUR)dire(pret()?'Tout est prêt':'Il reste des réglages à faire')},
 couper(b){if(!b.dataset.sur){b.dataset.sur=1;b.textContent='Confirmer la déconnexion';return}for(const k of['cx','etat','appels','parti'])try{localStorage.removeItem('4trace-'+k)}catch{}CX=ETAT=null;ERREUR='';APPELS=lire('exemples',null)??exemples();rendre()},
 async contact(){const f=new File([`BEGIN:VCARD\r\nVERSION:3.0\r\nN:4TRACE;;;;\r\nFN:4TRACE\r\nTEL;TYPE=VOICE:${ETAT.ligne}\r\nEND:VCARD\r\n`],'4TRACE.vcf',{type:'text/vcard'});if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')throw Error('Partage impossible.')}else{await navigator.clipboard.writeText(ETAT.ligne);dire('Numéro copié')}}
};
const choisir=b=>b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
const vider=()=>{SAISIE={qui:'',type:SAISIE.type,objet:''};garder('saisie',SAISIE)};
addEventListener('click',async e=>{
 if(e.target.closest('#appeler')){ // le lien ouvre l'appel, le nom part au serveur en même temps
  const p={...SAISIE,le:Date.now()};garder('parti',p);api('PUT','prochain',{qui:p.qui,type:p.type,objet:p.objet},{keepalive:true}).catch(()=>{});setTimeout(()=>{vider();rendre()},1500);return}
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;try{await ACT[b.dataset.a](b)}catch(x){dire(x.message)}});
addEventListener('input',e=>{const t=e.target;if(t.id==='qui'||t.id==='objet'){SAISIE[t.id]=t.value;garder('saisie',SAISIE)}if(t.id==='cherche'){CHERCHE=t.value;const d=document.createElement('div');d.innerHTML=vueAppels();$('#res').replaceWith(d.querySelector('#res'))}});
$('#dlg').addEventListener('close',arreterSon);$('#dlg').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)charger()});
rendre();charger();
if('serviceWorker'in navigator){const c=navigator.serviceWorker.controller;
 // première visite passée par 4THEWIN, voisine sur la même adresse : on lui rend sa page d'accueil en cache
 if(c&&!c.scriptURL.startsWith(new URL('./',location.href).href))fetch(new URL('../',location.href)).catch(()=>{});
 navigator.serviceWorker.register('sw.js').catch(()=>{})}
