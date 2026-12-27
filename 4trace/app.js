'use strict';
/* 4TRACE : l'application. Le serveur (dossier serveur/) tient la ligne d'enregistrement et envoie les mails. */
const $=s=>document.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem('4trace-'+k))??d}catch{return d}},garder=(k,v)=>{try{localStorage.setItem('4trace-'+k,JSON.stringify(v))}catch{}};
const SENS={sortant:'J’appelle',recu:'On m’appelle'},TYPES={client:'Client',fournisseur:'Fournisseur',autre:'Autre'};
let CX=lire('cx',null),ETAT=lire('etat',null),VUE='enr',FILTRE='tous',CHERCHE='',CHARGE=false,ERREUR='',SON=null;
let SENSV=lire('sens','sortant'),SAISIE={qui:'',numero:'',type:'client',objet:'',...lire('saisie',{})},APPELS=CX?lire('appels',[]):lire('exemples',null)??exemples();

function exemples(){const j=n=>new Date(Date.now()-n*36e5).toISOString();return[
 {id:'ex1',debut:j(3),duree:754,numero:'01 00 00 00 00',qui:'Mme Exemple',type:'client',objet:'Devis',note:'',mail:'envoye'},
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
 catch(e){ERREUR=e.message}CHARGE=false;if(VUE!=='regl'&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName))rendre()}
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
const annuaire=()=>{const m=new Map;for(const a of APPELS)if(a.qui&&(!m.has(a.qui)||!m.get(a.qui)))m.set(a.qui,a.numero||'');return m};
function vueEnr(){const m=annuaire(),noms=[...m.keys()].slice(0,30),out=SENSV==='sortant';return`<h1>Enregistrer un appel</h1>
${CX?'':`<div class="essai st"><p><b>Mode essai.</b> Rien n’est enregistré pour l’instant : la ligne n’est pas branchée, et les appels affichés sont des exemples.</p><button class="alt" data-a="regl">Brancher la ligne</button></div>`}
<div class="seg deux" role="group">${Object.entries(SENS).map(([k,t])=>`<button type="button" data-a="sens" data-v="${k}" aria-pressed="${k===SENSV}">${t}</button>`).join('')}</div>
<div class="st"><label class="f">Avec qui ?<input id="qui" list="noms" value="${h(SAISIE.qui)}" maxlength="80" autocomplete="off" placeholder="Nom ou société"></label><datalist id="noms">${noms.map(n=>`<option value="${h(n)}">`).join('')}</datalist>
${out?`<label class="f">Son numéro<input id="numero" type="tel" inputmode="tel" value="${h(SAISIE.numero)}" maxlength="30" autocomplete="off" placeholder="06 12 34 56 78"></label>`:''}
${seg('type',TYPES,SAISIE.type)}
<label class="f">Objet (facultatif)<input id="objet" value="${h(SAISIE.objet)}" maxlength="120" autocomplete="off" placeholder="Devis, commande, litige…"></label></div>
${!CX?`<button class="gros" data-a="simuler">${TEL}Simuler un appel</button>`:!pret()?`<button class="gros" data-a="regl">${TEL}Terminer le réglage</button>`:out?`<button class="gros" data-a="appeler">${TEL}Appeler et enregistrer</button>`:`<a class="btn gros" id="appeler" href="tel:${h(ETAT.ligne)}">${TEL}Appeler la ligne</a>`}
<div class="st"><h2>${out?'Ce qui se passe':'Pendant l’appel reçu'}</h2><ol>${(out?['Ton téléphone sonne. Décroche et appuie sur une touche du clavier.','Ton correspondant est appelé. Quand il décroche, une voix lui dit que l’appel est enregistré.','Vous parlez normalement, puis tu raccroches. Le mail part tout seul.']
:['Préviens ton interlocuteur que tu enregistres.','Ouvre 4TRACE et touche <b>Appeler la ligne</b>. L’autre appel passe en attente.','Quand la ligne répond, touche <b>Fusionner</b> sur l’écran d’appel. Une voix annonce l’enregistrement à tout le monde.','Raccroche normalement. Le mail part tout seul.']).map(t=>`<li><span>${t}</span></li>`).join('')}</ol>
<p class="s k">${out?'Ton correspondant voit le numéro de la ligne, pas le tien.':'Ton opérateur doit autoriser la fusion d’appels.'} WhatsApp et FaceTime ne passent pas par la ligne.</p></div>`}
function vueAppels(){const q=CHERCHE.toLowerCase(),l=APPELS.filter(a=>(FILTRE==='tous'||a.type===FILTRE)&&(!q||[a.qui,a.objet,a.note].join(' ').toLowerCase().includes(q)));let g='',out='';
 for(const a of l){const j=jour(a.debut);if(j!==g){out+=(g?'</div></section>':'')+`<section class="st"><h2>${j}</h2><div class="liste">`;g=j}
  out+=`<button class="ap" data-a="ouvrir" data-v="${h(a.id)}"><b>${h(a.qui||'Sans nom')}</b><span class="d">${heure(a.debut)}</span><span class="s k">${TYPES[a.type]}${a.objet?' · '+h(a.objet):''}</span><span class="d k ${a.mail==='echec'?'ko':'s'}">${a.mail==='envoye'?duree(a.duree):etatMail(a)}</span></button>`}
 if(g)out+='</div></section>';
 return`<h1>Appels</h1>${ERREUR?`<p role="alert">${h(ERREUR)} La liste peut dater.</p>`:''}${CX?'':'<p class="s">Exemples, en attendant tes vrais appels.</p>'}
<input id="cherche" type="search" value="${h(CHERCHE)}" placeholder="Nom, objet, note" aria-label="Chercher un appel">
${seg('filtre',{tous:'Tous',client:'Clients',fournisseur:'Fourniss.',autre:'Autres'},FILTRE,1)}
<div id="res" class="st">${out||`<p class="s">${APPELS.length?'Aucun appel ne correspond.':'Aucun appel enregistré pour l’instant.'}</p>`}</div>`}
function vueRegl(){const e=ETAT||{},reste=(e.manquants||[]).filter(x=>!x.startsWith('ton '));return`<h1>Réglages</h1>${CX?`${ERREUR?`<p role="alert">${h(ERREUR)}</p>`:''}
<section class="st"><h2>Toi</h2><p class="s">À remplir une seule fois.</p>
<label class="f">Mail qui reçoit les enregistrements<input id="r-mail" type="email" autocomplete="email" value="${h(e.mail)}" placeholder="toi@exemple.fr"></label>
<label class="f">Ton numéro de téléphone<input id="r-numero" type="tel" autocomplete="tel" value="${h(joli(e.numero||''))}" placeholder="06 12 34 56 78"></label>
<label class="f">Ton nom, annoncé à ton correspondant<input id="r-nom" autocomplete="name" maxlength="80" value="${h(e.nom)}"></label>
<div class="row"><button data-a="regler">Enregistrer</button>${e.mail?'<button class="alt" data-a="essai">M’envoyer un mail d’essai</button>':''}</div></section>
<section class="st"><h2>La ligne</h2><dl><dt>Numéro</dt><dd>${h(joli(e.ligne||'Pas encore trouvé'))}</dd><dt>Serveur</dt><dd>${h(CX.url.replace('https://',''))}</dd></dl>
${reste.length?`<p>Il manque encore : ${reste.map(h).join(', ')}.</p>`:''}
<div class="row"><button class="alt" data-a="verifier">Vérifier la ligne</button>${e.ligne?'<button class="alt" data-a="contact">L’ajouter à mes contacts</button>':''}<button class="lk" data-a="couper">Déconnecter ce téléphone</button></div></section>`
:`<section class="st"><h2>Brancher la ligne</h2><ol>
<li><span><b>Twilio</b>, la ligne. Crée un compte, passe-le en payant (l’essai gratuit n’enregistre pas) et achète un numéro. Coche la France dans Voice, Geographic permissions.</span></li>
<li><span><b>Resend</b>, les mails. Crée un compte avec l’adresse qui recevra les enregistrements, puis une clé API.</span></li>
<li><span><b>Cloudflare</b>, le serveur. Workers &amp; Pages, Create application, Import a repository, puis <code>haitame08.github.io</code> avec le dossier <code>4trace/serveur</code>.</span></li>
<li><span>Dans ce serveur, Settings, Variables &amp; Secrets, ajoute quatre secrets : <code>TWILIO_ACCOUNT_SID</code>, <code>TWILIO_AUTH_TOKEN</code>, <code>RESEND_API_KEY</code>, et <code>CLE_APPLI</code>, un mot de passe de 16 caractères ou plus que tu inventes.</span></li>
<li><span>Entre ici l’adresse du serveur et ce mot de passe.</span></li></ol>
<label class="f">Adresse du serveur<input id="url" type="url" inputmode="url" autocapitalize="off" autocomplete="off" placeholder="4trace-ligne.….workers.dev"></label>
<label class="f">Mot de passe (CLE_APPLI)<input id="cle" type="password" autocomplete="off"></label><button data-a="brancher">Brancher</button></section>`}
<section class="st"><h2>Bon à savoir</h2><p>Enregistrer une conversation privée sans l’accord de l’autre est puni par la loi en France. C’est pour ça que la ligne annonce toujours l’enregistrement.</p><p>Le son reste chez Twilio et dans ta messagerie. Supprimer un appel ici l’efface chez Twilio, pas dans tes mails.</p></section>`}
const ONG={enr:['Enregistrer','<path d="M5 10v4M9.7 6v12M14.3 4v16M19 9v6"/>'],appels:['Appels','<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'],regl:['Réglages','<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>']};
function rendre(){$('#app').innerHTML=`<main>${{enr:vueEnr,appels:vueAppels,regl:vueRegl}[VUE]()}</main>`;$('#nav').innerHTML='<div>'+Object.entries(ONG).map(([k,[t,d]])=>`<button data-a="vue" data-v="${k}"${k===VUE?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</button>`).join('')+'</div>'}

/* Fiche d'un appel */
const appel=id=>APPELS.find(a=>a.id===id);
function fiche(id){const a=appel(id);if(!a)return;const d=$('#dlg');d.dataset.id=id;d.dataset.type=a.type;
 d.innerHTML=`<div class="st"><div><h2 tabindex="-1" autofocus>${h(a.qui||'Sans nom')}</h2><p class="s">${jour(a.debut)} à ${heure(a.debut)}, ${duree(a.duree)}${a.numero?' · '+h(joli(a.numero)):''}</p></div>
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
 vue(b){VUE=b.dataset.v;rendre();scrollTo(0,0);charger()},regl(){VUE='regl';rendre();scrollTo(0,0);charger()},
 type(b){SAISIE.type=b.dataset.v;garder('saisie',SAISIE);choisir(b)},ftype(b){$('#dlg').dataset.type=b.dataset.v;choisir(b)},
 sens(b){SENSV=b.dataset.v;garder('sens',SENSV);rendre()},
 filtre(b){FILTRE=b.dataset.v;rendre()},ouvrir(b){fiche(b.dataset.v)},fermer(){$('#dlg').close()},
 simuler(){const a={id:'ex'+Date.now(),debut:new Date().toISOString(),duree:20+Math.floor(Math.random()*900),...SAISIE,qui:SAISIE.qui.trim(),numero:SENSV==='sortant'?SAISIE.numero.trim():'',objet:SAISIE.objet.trim(),note:'',mail:'envoye'};APPELS.unshift(a);garderAppels();vider();rendre();apercuMail(a)},
 async appeler(b){if(!SAISIE.numero.trim())throw Error('Il manque son numéro.');b.disabled=true;try{await api('POST','appeler',SAISIE)}finally{b.disabled=false}
  const d=$('#dlg');d.innerHTML=`<div class="st"><h2 tabindex="-1" autofocus>Ton téléphone va sonner</h2><p>Décroche, puis appuie sur une touche du clavier pour appeler ${h(SAISIE.qui.trim()||'ton correspondant')}.</p><p class="s">L’appel vient du ${h(joli(ETAT.ligne))}.</p><button data-a="fermer">Compris</button></div>`;d.showModal();vider();rendre()},
 async regler(){ETAT=await api('PUT','reglages',{mail:$('#r-mail').value,numero:$('#r-numero').value,nom:$('#r-nom').value});garder('etat',ETAT);rendre();dire(pret()?'Tout est prêt':'Réglages enregistrés')},
 async essai(b){b.disabled=true;try{await api('POST','essai-mail');dire('Mail d’essai envoyé')}finally{b.disabled=false}},
 async ecouter(b){b.textContent='Chargement…';b.disabled=true;const id=$('#dlg').dataset.id;try{const s=await api('GET',`appels/${id}/son`,null,{brut:true});if(!$('#dlg').open||$('#dlg').dataset.id!==id)return;arreterSon();SON=URL.createObjectURL(new Blob([s],{type:'audio/mpeg'}));const e=document.createElement('audio');e.controls=true;e.src=SON;$('#son').replaceChildren(e);e.play().catch(()=>{})}catch(e){b.textContent='Écouter';b.disabled=false;throw e}},
 async garder(){await garderFiche($('#dlg').dataset.id);$('#dlg').close();rendre();dire('Fiche enregistrée')},
 async mail(){const id=$('#dlg').dataset.id;await garderFiche(id);if(!CX){appel(id).mail='envoye';delete appel(id).erreur;garderAppels();rendre();return apercuMail(appel(id))}
  const r=await api('POST',`appels/${id}/mail`);const i=APPELS.findIndex(a=>a.id===id);APPELS[i]=r;garderAppels();rendre();if(r.mail==='echec')fiche(id);else $('#dlg').close();dire(etatMail(r))},
 async suppr(b){if(!b.dataset.sur){b.dataset.sur=1;b.textContent='Confirmer : effacer le son et la fiche';return}const id=$('#dlg').dataset.id;if(CX)await api('DELETE','appels/'+id);APPELS=APPELS.filter(a=>a.id!==id);garderAppels();$('#dlg').close();rendre();dire('Appel supprimé')},
 async brancher(){let u;try{const v=$('#url').value.trim();u=new URL(/^https?:\/\//.test(v)?v:'https://'+v)}catch{throw Error('Adresse du serveur incorrecte.')}if(u.protocol!=='https:'&&u.hostname!=='localhost')throw Error('L’adresse doit commencer par https://');const cle=$('#cle').value.trim();if(!cle)throw Error('Il manque le mot de passe.');
  const avant=CX;CX={url:u.origin,cle};try{ETAT=await api('GET','etat')}catch(e){CX=avant;throw e}garder('cx',CX);garder('etat',ETAT);APPELS=[];rendre();dire('Ligne branchée');if(!ETAT.ligne&&!ETAT.manquants.some(x=>x.startsWith('TWILIO')))ETAT=await api('POST','ligne').finally(rendre);garder('etat',ETAT);charger()},
 async verifier(b){b.disabled=true;try{ETAT=await api('POST','ligne')}finally{b.disabled=false}garder('etat',ETAT);ERREUR='';rendre();dire(pret()?'Tout est prêt':'Il reste des réglages à faire')},
 couper(b){if(!b.dataset.sur){b.dataset.sur=1;b.textContent='Confirmer la déconnexion';return}for(const k of['cx','etat','appels','parti'])try{localStorage.removeItem('4trace-'+k)}catch{}CX=ETAT=null;ERREUR='';APPELS=lire('exemples',null)??exemples();rendre()},
 async contact(){const f=new File([`BEGIN:VCARD\r\nVERSION:3.0\r\nN:4TRACE;;;;\r\nFN:4TRACE\r\nTEL;TYPE=VOICE:${ETAT.ligne}\r\nEND:VCARD\r\n`],'4TRACE.vcf',{type:'text/vcard'});if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')throw Error('Partage impossible.')}else{await navigator.clipboard.writeText(ETAT.ligne);dire('Numéro copié')}}
};
const choisir=b=>b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
const vider=()=>{SAISIE={qui:'',numero:'',type:SAISIE.type,objet:''};garder('saisie',SAISIE)};
addEventListener('click',async e=>{
 if(e.target.closest('#appeler')){ // le lien ouvre l'appel, le nom part au serveur en même temps
  const p={...SAISIE,le:Date.now()};garder('parti',p);api('PUT','prochain',{qui:p.qui,type:p.type,objet:p.objet},{keepalive:true}).catch(()=>{});setTimeout(()=>{vider();rendre()},1500);return}
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;try{await ACT[b.dataset.a](b)}catch(x){dire(x.message)}});
addEventListener('input',e=>{const t=e.target;if(t.id==='qui'||t.id==='objet'||t.id==='numero'){SAISIE[t.id]=t.value;if(t.id==='qui'&&$('#numero')&&!SAISIE.numero){const n=annuaire().get(t.value);if(n)SAISIE.numero=$('#numero').value=joli(n)}garder('saisie',SAISIE)}if(t.id==='cherche'){CHERCHE=t.value;const d=document.createElement('div');d.innerHTML=vueAppels();$('#res').replaceWith(d.querySelector('#res'))}});
$('#dlg').addEventListener('close',arreterSon);$('#dlg').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)charger()});
rendre();charger();
if('serviceWorker'in navigator){const c=navigator.serviceWorker.controller;
 // première visite passée par 4THEWIN, voisine sur la même adresse : on lui rend sa page d'accueil en cache
 if(c&&!c.scriptURL.startsWith(new URL('./',location.href).href))fetch(new URL('../',location.href)).catch(()=>{});
 navigator.serviceWorker.register('sw.js').catch(()=>{});
 // nouvelle version : l'appli se recharge seule, sauf si une saisie est en cours
 if(c)navigator.serviceWorker.addEventListener('controllerchange',()=>{const t=()=>!$('#dlg').open&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)?location.reload():setTimeout(t,1500);t()},{once:true})}
