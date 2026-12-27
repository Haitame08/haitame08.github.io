'use strict';
/* 4TRACE : l'interface. Tout reste sur le téléphone, sauf le mail qui part à la fin de l'appel. */
const $=s=>document.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem('4trace-'+k))??d}catch{return d}},garder=(k,v)=>{try{localStorage.setItem('4trace-'+k,JSON.stringify(v))}catch{}};
const TYPES={client:'Client',fournisseur:'Fournisseur',autre:'Autre'},MODES={hp:'2 téléphones',tel:'Par une ligne',lien:'Par lien'};
const TEST=new URLSearchParams(location.hash.slice(1)),INVITE=/^[0-9a-f]{32}$/.test(TEST.get('r')||'');
let VUE='enr',MODE=lire('mode3','hp'),LIGNE=lire('ligne',''),FILTRE='tous',CHERCHE='',SON=null,C=null; // C : l'appel en cours
let MOI={nom:'',mail:'',...lire('moi',{})},BR=lire('branchement',null),SAISIE={qui:'',type:'client',objet:'',...lire('saisie',{})},APPELS=lire('liste',[]);
const garderAppels=()=>garder('liste',APPELS),appel=id=>APPELS.find(a=>a.id===id);

/* Textes */
const duree=s=>s<60?s+' s':s<3600?`${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')}`:`${Math.floor(s/3600)} h ${String(Math.floor(s%3600/60)).padStart(2,'0')}`;
const chrono=s=>(s>=3600?Math.floor(s/3600)+':':'')+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const heure=d=>new Date(d).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const jour=d=>{const a=new Date(d),b=new Date,n=Math.round((new Date(b.toDateString())-new Date(a.toDateString()))/864e5);return n===0?'Aujourd’hui':n===1?'Hier':a.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',...(a.getFullYear()!==b.getFullYear()?{year:'numeric'}:{})}).replace(/^./,c=>c.toUpperCase())};
const joli=n=>/^\+33\d{9}$/.test(n)?'0'+n.slice(3).replace(/(\d)(\d\d)(\d\d)(\d\d)(\d\d)/,'$1 $2 $3 $4 $5'):n;
// « 09 50 12 34 56 » devient « +33950123456 », ou "" si ce n'est pas un numéro
function numero(v){let n=String(v).replace(/\(0\)/g,'').replace(/[^\d+]/g,'');if(/^0[1-9]\d{8}$/.test(n))n='+33'+n.slice(1);if(n.startsWith('00'))n='+'+n.slice(2);return /^\+33[1-79]\d{8}$/.test(n)||/^\+(?!33)[1-9]\d{7,14}$/.test(n)?n:''}
const MAILS={ligne:'Mail envoyé par ta box',cours:'Enregistrement interrompu',manuel:'À envoyer',attente:'Mail en cours',envoye:'Mail envoyé',echec:'Mail non envoyé'};
let tt;function dire(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,3600)}
const sujet=a=>[TYPES[a.type],a.qui||'Interlocuteur non précisé',new Date(a.debut).toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}),a.objet].filter(Boolean).join(' · ');
const texte=a=>[['Avec',a.qui||'Interlocuteur non précisé'],['Type',TYPES[a.type]],['Date',new Date(a.debut).toLocaleString('fr-FR',{dateStyle:'full',timeStyle:'short'})],['Durée',duree(a.duree)],['Objet',a.objet],['Notes',a.note],['Accord',a.mode==='lien'?`donné sur la page d’invitation à ${heure(a.accord||a.debut)}`:'enregistrement annoncé à voix haute au début de l’appel']].filter(l=>l[1]).map(l=>l.join(' : ')).join('\n')+'\n\nL’enregistrement est joint à ce mail.';
const fichier=(a,t)=>new Date(a.debut).toLocaleString('sv-SE').slice(0,16).replace(' ','_').replace(':','h')+'_'+((a.qui||'appel').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'appel')+'.'+extension(t);

/* Écrans */
const seg=(nom,vals,v,k='')=>`<div class="seg ${k}" role="group">${Object.entries(vals).map(([k,t])=>`<button type="button" data-a="${nom}" data-v="${k}" aria-pressed="${k===v}">${t}</button>`).join('')}</div>`;
const ETAPES={tel:['Pendant l’appel, dis à la personne que tu enregistres et demande si elle est d’accord.','Ouvre 4TRACE et touche <b>Enregistrer cet appel</b>. L’autre appel passe en attente.','Attends le bip du répondeur, puis touche <b>Fusionner</b> (ou <b>Conférence</b>) sur l’écran d’appel.','Raccroche normalement. Le mail arrive tout seul.'],
 lien:['Touche <b>Créer l’appel</b> et envoie le lien par WhatsApp, SMS ou mail.','La personne ouvre le lien et accepte l’enregistrement. Elle n’a rien à installer.','Tu décroches, vous parlez. Quand tu raccroches, l’enregistrement est prêt.'],
 hp:['Ouvre 4TRACE sur ton <b>deuxième téléphone</b>, pose-le à côté du premier et touche <b>Préparer ce téléphone</b>.','Un client appelle : décroche sur ton téléphone habituel et mets le <b>haut-parleur</b>.','Touche <b>Enregistrer l’appel</b> sur le deuxième. Il dit à voix haute que l’appel est enregistré, et le client l’entend.','À la fin, touche <b>Arrêter</b>. Le deuxième téléphone envoie le mail et se remet prêt pour l’appel suivant.']};
const NOTE={tel:'Une Freebox enregistre 10 minutes à la fois. Pour un appel plus long, touche à nouveau le bouton et fusionne encore. WhatsApp et FaceTime ne peuvent pas être fusionnés.',lien:'Garde 4TRACE à l’écran pendant tout l’appel : l’iPhone coupe le micro si tu changes d’appli ou si tu verrouilles.',hp:'Marche avec tous les appels : téléphone, WhatsApp, FaceTime. Garde le deuxième téléphone branché, avec 4TRACE à l’écran. Si tu oublies d’arrêter, l’enregistrement s’arrête après 2 minutes de silence.'};
function vueEnr(){const noms=[...new Set(APPELS.map(a=>a.qui).filter(Boolean))].slice(0,30);return`<h1>Enregistrer un appel</h1>
${seg('mode',MODES,MODE)}
${MODE!=='tel'?'':LIGNE?`<a class="btn gros" id="ligne" href="tel:${h(LIGNE)}">Enregistrer cet appel</a>`:`<div class="essai st"><p><b>Il manque ta ligne d’enregistrement.</b> C’est le téléphone fixe de ta Freebox : son répondeur enregistre et envoie le mail. À régler une fois.</p><button data-a="vue" data-v="regl">Régler ma ligne</button></div>`}
<div class="st"><label class="f">Avec qui ?<input id="qui" list="noms" value="${h(SAISIE.qui)}" maxlength="80" autocomplete="off" placeholder="Nom ou société"></label><datalist id="noms">${noms.map(n=>`<option value="${h(n)}">`).join('')}</datalist>
${seg('type',TYPES,SAISIE.type)}
<label class="f">Objet (facultatif)<input id="objet" value="${h(SAISIE.objet)}" maxlength="120" autocomplete="off" placeholder="Devis, commande, litige…"></label></div>
${MODE==='tel'?'':MODE==='lien'?'<button class="gros" data-a="creer">Créer l’appel</button>':'<button class="gros" data-a="preparer">Préparer ce téléphone</button>'}
<div class="st"><h2>Comment ça marche</h2><ol>${ETAPES[MODE].map(t=>`<li><span>${t}</span></li>`).join('')}</ol><p class="s k">${NOTE[MODE]}</p></div>
${BR||MODE==='tel'?'':`<div class="essai st"><p>À la fin, tu envoies l’enregistrement en un geste. Pour qu’il parte <b>tout seul</b> par mail, règle l’envoi automatique une fois.</p><button class="alt" data-a="vue" data-v="regl">Régler l’envoi automatique</button></div>`}`}
function vueAppels(){const q=CHERCHE.toLowerCase(),l=APPELS.filter(a=>(FILTRE==='tous'||a.type===FILTRE)&&(!q||[a.qui,a.objet,a.note].join(' ').toLowerCase().includes(q)));let g='',out='';
 for(const a of l){const j=jour(a.debut);if(j!==g){out+=(g?'</div></section>':'')+`<section class="st"><h2>${j}</h2><div class="liste">`;g=j}
  out+=`<button class="ap" data-a="ouvrir" data-v="${h(a.id)}"><b>${h(a.qui||'Sans nom')}</b><span class="d">${heure(a.debut)}</span><span class="s k">${TYPES[a.type]}${a.objet?' · '+h(a.objet):''}</span><span class="d k ${/echec|cours/.test(a.mail)?'ko':'s'}">${a.mode==='tel'?'Par la ligne':a.mail==='envoye'?duree(a.duree):MAILS[a.mail]}</span></button>`}
 if(g)out+='</div></section>';
 return`<h1>Appels</h1>${APPELS.length?`<input id="cherche" type="search" value="${h(CHERCHE)}" placeholder="Nom, objet, note" aria-label="Chercher un appel">
${seg('filtre',{tous:'Tous',client:'Clients',fournisseur:'Fourniss.',autre:'Autres'},FILTRE,'q')}`:''}
<div id="res" class="st">${out||`<p class="s">${APPELS.length?'Aucun appel ne correspond.':'Aucun appel enregistré pour l’instant.'}</p>`}</div>`}
function vueRegl(){return`<h1>Réglages</h1>
<section class="st"><h2>Toi</h2><label class="f">Ton nom, affiché sur l’invitation<input id="r-nom" autocomplete="name" maxlength="60" value="${h(MOI.nom)}"></label>
${BR?`<dl><dt>Mails vers</dt><dd>${h(BR.mail)}</dd></dl>`:`<label class="f">Mail qui reçoit les enregistrements<input id="r-mail" type="email" autocomplete="email" maxlength="200" value="${h(MOI.mail)}" placeholder="toi@exemple.fr"></label>`}</section>
<section class="st"><h2>Envoi automatique</h2>${BR?`<p>Branché. Chaque enregistrement part tout seul à la fin de l’appel.</p><div class="row"><button data-a="essai">M’envoyer un mail d’essai</button><button class="alt" data-a="codebr">Copier le code pour un autre appareil</button><button class="lk" data-a="debrancher">Débrancher</button></div>`
:`<p>Gratuit, avec ton compte Google. C’est ton propre Gmail qui envoie : aucun autre service ne reçoit tes enregistrements. À faire une fois, plus facile sur ordinateur.</p><ol>
<li><span>Remplis ton mail ci-dessus, puis copie le script.<br><button class="alt pt" data-a="copier">Copier le script</button></span></li>
<li><span>Ouvre <a href="https://script.google.com/create" target="_blank" rel="noopener">script.google.com/create</a>, efface tout, colle, puis enregistre.</span></li>
<li><span><b>Déployer</b>, <b>Nouveau déploiement</b>, type <b>Application Web</b>. Exécuter en tant que : <b>Moi</b>. Qui a accès : <b>Tout le monde</b>.</span></li>
<li><span>Autorise l’accès. Google prévient que l’appli n’est pas validée, car c’est la tienne : <b>Paramètres avancés</b>, puis <b>Accéder au projet</b>.</span></li>
<li><span>Copie l’adresse de l’application Web et colle-la ici.</span></li></ol>
<label class="f">Adresse du script, ou code d’un autre appareil<input id="r-url" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec"></label><button data-a="brancher">Brancher</button>`}</section>
<section class="st"><h2>Ligne d’enregistrement (mode « Par une ligne »)</h2><p>Facultatif, si tu n’as pas le deuxième téléphone sous la main. Gratuit avec une Freebox, avec ton forfait mobile habituel.</p><ol>
<li><span>Dans ton <a href="https://subscribe.free.fr/login/" target="_blank" rel="noopener">espace abonné Free</a>, ouvre <b>Téléphonie</b>, puis la <b>messagerie vocale</b>, et active-la avec le délai le plus court.</span></li>
<li><span>Dans les notifications, mets ton adresse mail et choisis de recevoir le message <b>en fichier joint</b>.</span></li>
<li><span>Enregistre une annonce d’accueil courte : « Cet appel est enregistré. »</span></li>
<li><span>Entre ici le numéro fixe de la Freebox.</span></li></ol>
<label class="f">Numéro de la ligne<input id="r-ligne" type="tel" inputmode="tel" autocomplete="off" maxlength="25" value="${h(joli(LIGNE))}" placeholder="09 50 12 34 56"></label>
<div class="row"><button data-a="gligne">Enregistrer</button>${LIGNE?'<button class="alt" data-a="contact">L’ajouter à mes contacts</button>':''}</div>
<p class="s k">Pas de Freebox ? Une carte SIM Free Mobile envoie aussi ses messages vocaux par mail. Avec une autre box, les messages sont plus courts : souvent 2 ou 3 minutes.</p></section>
<section class="st"><h2>Appel par lien</h2><p class="s">Vérifie que ton réseau laisse passer les appels.</p><div><button class="alt" data-a="liaison">Vérifier la liaison</button></div><div id="liaison"></div></section>
<section class="st"><h2>Bon à savoir</h2><p>Enregistrer une conversation privée sans l’accord de l’autre est puni par la loi en France. C’est pour ça que 4TRACE l’annonce ou demande l’accord à chaque fois.</p><p>Les enregistrements restent sur ce téléphone et dans tes mails. Supprimer un appel ici ne supprime pas le mail.</p>
<p class="s k">Code visible sur <a href="https://github.com/Haitame08/haitame08.github.io/tree/main/4trace" target="_blank" rel="noopener">GitHub</a>. Appels : PeerJS et WebRTC, open source.</p></section>`}
const ONG={enr:['Enregistrer','<path d="M5 10v4M9.7 6v12M14.3 4v16M19 9v6"/>'],appels:['Appels','<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'],regl:['Réglages','<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>']};
const barre=(k,t)=>`<div class="niv"><span>${t}</span><div><i id="n-${k}"></i></div></div>`;
const dernier=()=>{const a=APPELS.find(a=>a.mode==='hp');return a&&a.duree?`Dernier appel : ${jour(a.debut).toLowerCase()} à ${heure(a.debut)}, ${duree(a.duree)}. ${MAILS[a.mail]}.`:''};
const pret=()=>({mode:'hp',etat:'pret'});
/* Dit à voix haute, par le deuxième téléphone : le correspondant l'entend grâce au haut-parleur du premier. */
function annoncer(){try{const u=new SpeechSynthesisUtterance('Cet appel est enregistré. Si vous n’êtes pas d’accord, dites-le maintenant.');u.lang='fr-FR';u.rate=1.05;speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch{return false}}
/* L'écran d'appel sert à celui qui appelle, à l'invité et au mode haut-parleur. */
function vueCours(){const qui=h(C.qui||'ton correspondant');
 if(C.etat==='pret')return`<div class="cours"><h1>Prêt</h1><p>Quand tu décroches sur l’autre téléphone, mets le haut-parleur et touche ce bouton.</p><button class="gros enorme" data-a="ecouterhp">Enregistrer l’appel</button><p class="s" id="dernier" role="status">${dernier()}</p>${BR?'':'<p class="s k">L’envoi automatique n’est pas réglé : les enregistrements restent sur ce téléphone, dans Appels.</p>'}<button class="lk" data-a="quitter">Quitter</button></div>`;
 if(C.etat==='attente')return`<div class="cours"><h1>Envoie le lien à ${qui}</h1><p>Reste sur cet écran. Tu seras prévenu quand la personne arrive.</p><button class="gros" data-a="partager">Envoyer le lien</button><button class="alt" data-a="copierlien">Copier le lien</button><p class="s" role="status">${C.ouvert?'En attente…':'Connexion…'}</p><button class="lk" data-a="raccrocher">Annuler</button></div>`;
 if(C.etat==='sonne')return`<div class="cours"><h1>${qui==='ton correspondant'?'Ton correspondant':qui} est là</h1><p>L’enregistrement a été accepté. Il démarre quand tu décroches.</p><button class="gros" data-a="decrocher">Décrocher</button><button class="lk" data-a="raccrocher">Refuser</button></div>`;
 if(C.etat==='liaison')return`<div class="cours"><h1>${C.invite?'Appel de '+qui:qui}</h1><p role="status">${h(C.info||'Connexion…')}</p><button class="gros rouge" data-a="raccrocher">Raccrocher</button></div>`;
 if(C.etat==='fin')return`<div class="cours"><h1>Appel terminé</h1><p>${h(C.info||'Tu peux fermer cette page.')}</p>${C.info?'<button data-a="rejoindre">Réessayer</button>':''}</div>`;
 return`<div class="cours"><h1>${C.invite?'Appel de '+qui:C.qui?qui:'Enregistrement'}</h1><p class="temps" id="temps">00:00</p><p class="rec">Enregistrement en cours</p>${C.enr?(C.mode==='hp'?barre('toi','Son'):barre('toi','Toi')+barre('lui','L’autre')):''}<p id="alerte" class="ko" role="alert"></p>${C.mode==='hp'?'':`<button class="alt" data-a="muet" aria-pressed="false">Couper mon micro</button>`}<button class="gros rouge" data-a="raccrocher">${C.mode==='hp'?'Arrêter':'Raccrocher'}</button></div>`}
function vueInvite(){const n=h(TEST.get('de')?.slice(0,60)||'Quelqu’un');return`<div class="cours"><h1>${n} t’invite à un appel</h1><p>L’appel se passe ici, dans ton navigateur. C’est gratuit et il n’y a rien à installer.</p><p><b>L’appel est enregistré.</b> ${n} recevra l’enregistrement par mail.</p><button class="gros" data-a="rejoindre">J’accepte et je rejoins</button><p class="s k">Si tu n’es pas d’accord, ferme simplement cette page. Garde-la à l’écran pendant l’appel.</p></div>`}
function rendre(){const plein=C||INVITE;document.body.classList.toggle('plein',!!plein);$('#app').innerHTML=`<main>${C?vueCours():INVITE?vueInvite():{enr:vueEnr,appels:vueAppels,regl:vueRegl}[VUE]()}</main>`;
 $('#nav').innerHTML=plein?'':'<div>'+Object.entries(ONG).map(([k,[t,d]])=>`<button data-a="vue" data-v="${k}"${k===VUE?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}</button>`).join('')+'</div>'}
const passer=(etat,info)=>{if(C){C.etat=etat;C.info=info;rendre()}};

/* Déroulé d'un appel */
const contexte=()=>{const x=new(window.AudioContext||window.webkitAudioContext);x.resume().catch(()=>{});return x};
function sonner(){const x=C?.ctx;if(C?.etat!=='sonne')return;try{for(const t of[0,.25]){const o=x.createOscillator(),g=x.createGain();o.frequency.value=t?880:660;g.gain.value=.15;o.connect(g).connect(x.destination);o.start(x.currentTime+t);o.stop(x.currentTime+t+.2)}}catch{}setTimeout(sonner,2200)}
const SILENCE=LOCAL&&TEST.has('silence')?6000:120000;
function battre(){const c=C;let vu=0;c.t=setInterval(()=>{const s=Math.floor((Date.now()-c.t0)/1000),e=$('#temps');if(e)e.textContent=chrono(s);if(!c.enr)return;
 for(const k of['toi','lui']){const n=c.enr.niveau(k),b=$('#n-'+k);if(b)b.style.width=Math.round(n*100)+'%';if(k==='toi'&&n>.01)vu=1;if(k==='toi'&&n>.04)c.bruit=Date.now()}
 if(c.mode==='hp'&&Date.now()-(c.bruit||c.t0)>SILENCE)return terminer('Arrêt automatique après 2 minutes de silence.');
 const a=$('#alerte');if(a)a.textContent=!vu&&s>7&&!c.muet?'Aucun son capté par ton micro. Ferme 4TRACE complètement et recommence, ou ouvre-la dans Safari.':''},150)}
function noter(extra){const a={id:hasard(8),debut:new Date().toISOString(),duree:0,qui:C.qui,type:SAISIE.type,objet:SAISIE.objet.trim(),note:'',mode:C.mode,mail:'cours',...extra};APPELS.unshift(a);garderAppels();C.a=a;return a}
async function terminer(info){const c=C;if(!c||c.stop)return;c.stop=1;clearInterval(c.t);laisserEteindre();
 try{if(c.enr?.r){c.a.duree=await c.enr.arreter();await Sons.assembler(c.a.id)}}catch(e){info=e.message;await Sons.assembler(c.a.id).catch(()=>{})}
 c.quitter?.();couper(c.flux);$('#voix').srcObject=null;c.ligne?.fermer();c.ctx?.close().catch(()=>{});
 if(c.invite){C={invite:1,etat:'fin',info};return rendre()}
 if(c.mode==='hp'&&c.a){c.a.mail=BR?'attente':'manuel';garderAppels();SAISIE={qui:'',type:SAISIE.type,objet:''};garder('saisie',SAISIE);C=pret();rendre();garderAllume();if(info)dire(info);if(BR)await envoyer(c.a.id);const e=$('#dernier');if(e)e.textContent=dernier();return}
 C=null;if(!c.a){rendre();if(info)dire(info);return}
 c.a.mail=BR?'attente':'manuel';garderAppels();SAISIE={qui:'',type:SAISIE.type,objet:''};garder('saisie',SAISIE);VUE='appels';rendre();fiche(c.a.id);if(info)dire(info);if(BR)await envoyer(c.a.id)}

const ACT={
 vue(b){VUE=b.dataset.v;rendre();scrollTo(0,0)},mode(b){MODE=b.dataset.v;garder('mode3',MODE);rendre()},
 type(b){SAISIE.type=b.dataset.v;garder('saisie',SAISIE);choisir(b)},ftype(b){$('#dlg').dataset.type=b.dataset.v;choisir(b)},
 filtre(b){FILTRE=b.dataset.v;rendre()},ouvrir(b){fiche(b.dataset.v)},fermer(){$('#dlg').close()},

 gligne(){const n=numero($('#r-ligne').value);if(!n)throw Error('Ce numéro n’est pas valide.');LIGNE=n;garder('ligne',n);VUE='enr';MODE='tel';garder('mode3',MODE);rendre();scrollTo(0,0);dire('Ligne enregistrée')},
 async contact(){const f=new File([`BEGIN:VCARD\r\nVERSION:3.0\r\nN:4TRACE;;;;\r\nFN:4TRACE\r\nTEL;TYPE=VOICE:${LIGNE}\r\nEND:VCARD\r\n`],'4TRACE.vcf',{type:'text/vcard'});if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')throw Error('Partage impossible.')}else{await navigator.clipboard.writeText(joli(LIGNE));dire('Numéro copié')}},
 async creer(){const ctx=contexte();couper(await micro()); // demande l'autorisation tout de suite, pas quand la personne attend
  const id=hasard(16);C={mode:'lien',etat:'attente',qui:SAISIE.qui.trim(),ctx,lien:location.origin+location.pathname+'#r='+id+(MOI.nom?'&de='+encodeURIComponent(MOI.nom):'')};rendre();garderAllume();
  C.ligne=new Ligne('4trace-'+id,{ouvert(){if(C&&!C.ouvert){C.ouvert=1;if(C.etat==='attente')rendre()}},erreur(){terminer('Ce navigateur ne permet pas les appels par lien.')},
   appel(c){if(!C||C.stop||C.etat==='cours'||C.etat==='liaison')return c.close();if(C.entrant&&C.entrant!==c)C.entrant.close();C.entrant=c;const parti=()=>{if(C?.entrant===c&&C.etat==='sonne'){C.entrant=null;passer('attente')}};c.on('close',parti);c.on('error',parti);if(C.etat!=='sonne'){passer('sonne');sonner()}}})},
 async partager(){const t={title:'Rejoins-moi pour un appel',text:`${MOI.nom?MOI.nom+' t’invite à un appel. ':'Rejoins-moi pour un appel. '}Il est enregistré, tu donnes ton accord en ouvrant le lien :`,url:C.lien};if(navigator.share)try{await navigator.share(t)}catch(e){if(e.name!=='AbortError')throw Error('Partage impossible. Copie le lien.')}else ACT.copierlien()},
 async copierlien(){await navigator.clipboard.writeText(C.lien);dire('Lien copié')},
 async decrocher(b){b.disabled=true;const c=C;c.ctx.resume().catch(()=>{});c.flux=await micro();if(C!==c||!c.entrant)return couper(c.flux);passer('liaison');
  const a=noter({accord:c.entrant.metadata?.accord}),enr=new Enregistreur(a.id,c.ctx);
  c.quitter=suivre(c.entrant,{voix(f){$('#voix').srcObject=f;$('#voix').play().catch(()=>{});enr.voie('toi',c.flux);enr.voie('lui',f);enr.demarrer();c.enr=enr;c.t0=Date.now();passer('cours');battre()},
   fin(m){if(!c.enr){APPELS=APPELS.filter(x=>x!==a);garderAppels();c.a=null}terminer(m)}});
  c.flux.getAudioTracks()[0].onended=()=>terminer('Le micro a été coupé par le téléphone.');c.entrant.answer(c.flux)},
 async preparer(){couper(await micro());C=pret();rendre();garderAllume();scrollTo(0,0)}, // l'autorisation du micro est demandée maintenant, pas pendant l'appel
 quitter(){C=null;laisserEteindre();rendre()},
 async ecouterhp(){const ctx=contexte(),annonce=annoncer(),flux=await micro({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});C={mode:'hp',etat:'cours',qui:SAISIE.qui.trim(),ctx,flux,t0:Date.now()};
  const a=noter(),enr=C.enr=new Enregistreur(a.id,ctx);enr.voie('toi',flux);enr.demarrer();flux.getAudioTracks()[0].onended=()=>terminer('Le micro a été coupé.');garderAllume();rendre();battre();if(!annonce)dire('Préviens toi-même ton correspondant : ce téléphone ne peut pas parler.')},
 async rejoindre(){const flux=await micro(),accord=new Date().toISOString();C={invite:1,etat:'liaison',qui:TEST.get('de')?.slice(0,60)||'',flux};const c=C;rendre();garderAllume();
  const joindre=p=>{if(C!==c||c.stop||c.t0||!p.open)return;c.quitter=undefined;const l=p.call('4trace-'+TEST.get('r'),flux,{metadata:{accord}});passer('liaison',c.absent||'Ça sonne…');let fini=0;
   l.on('stream',f=>{if(c.t0)return;c.t0=Date.now();$('#voix').srcObject=f;$('#voix').play().catch(()=>{});passer('cours');battre()});
   const fin=()=>{if(fini||C!==c)return;fini=1;clearInterval(i);terminer()};c.quitter=()=>{fini=1;clearInterval(i);l.close()};l.on('close',fin);
   let coup;const i=setInterval(()=>{const s=l.peerConnection?.connectionState;if(s==='failed'){if(c.t0)fin();else{fini=1;clearInterval(i);terminer('La liaison n’a pas pu se faire. Mettez-vous tous les deux en Wi-Fi, ou en 4G, puis recommencez.')}}if(s==='disconnected')coup??=Date.now();else coup=undefined;if(coup&&Date.now()-coup>12000)fin()},500)};
  c.ligne=new Ligne(null,{ouvert:joindre,absent(){if(C!==c)return;c.absent=(c.qui||'La personne')+' n’est pas encore là. On réessaie…';passer('liaison',c.absent);setTimeout(()=>joindre(c.ligne.p),3000)},erreur(){terminer('Ce navigateur ne permet pas l’appel. Ouvre le lien dans Safari ou Chrome.')}})},
 muet(b){const t=C.flux.getAudioTracks()[0];t.enabled=!t.enabled;C.muet=!t.enabled;b.setAttribute('aria-pressed',C.muet);b.textContent=C.muet?'Rouvrir mon micro':'Couper mon micro'},
 raccrocher(){C?.entrant&&C.etat==='sonne'&&C.entrant.close();if(C?.etat==='liaison'&&!C.invite&&C.a){APPELS=APPELS.filter(x=>x!==C.a);garderAppels();C.a=null}return terminer()},

 async jouer(){const id=$('#dlg').dataset.id,s=await Sons.lire(id);if(!s)throw Error('L’enregistrement n’est plus sur ce téléphone.');libererSon();SON=URL.createObjectURL(new Blob([s.son],{type:s.type.split(';')[0]}));const e=document.createElement('audio');e.controls=true;e.src=SON;$('#son').replaceChildren(e);e.play().catch(()=>{})},
 garder(){garderFiche();$('#dlg').close();rendre();dire('Fiche enregistrée')},
 async mail(b){garderFiche();const id=$('#dlg').dataset.id;if(!BR)return partagerSon(id);b.disabled=true;await envoyer(id,1);if($('#dlg').open&&$('#dlg').dataset.id===id)fiche(id);dire(MAILS[appel(id).mail])},
 async partagerson(){garderFiche();await partagerSon($('#dlg').dataset.id)},
 async suppr(b){if(!b.dataset.sur){b.dataset.sur=1;b.textContent='Confirmer : effacer le son et la fiche';return}const id=$('#dlg').dataset.id;await Sons.effacer(id);APPELS=APPELS.filter(a=>a.id!==id);garderAppels();$('#dlg').close();rendre();dire('Appel supprimé')},

 async copier(){if(!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(MOI.mail))throw Error('Remplis d’abord ton adresse mail.');let cle=lire('cle',null);if(!cle){cle=hasard(20);garder('cle',cle)}await navigator.clipboard.writeText(script(MOI.mail,cle));dire('Script copié')},
 async brancher(b){const v=$('#r-url').value.trim();let n;if(v.startsWith('4TRACE-'))try{n=JSON.parse(atob(v.slice(7)))}catch{throw Error('Ce code n’est pas complet.')}else n={url:v,cle:lire('cle',null),mail:MOI.mail};
  if(!/^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(n.url)&&!(LOCAL&&/^http:\/\/localhost:/.test(n.url)))throw Error('Colle l’adresse qui finit par /exec.');if(!n.cle)throw Error('Copie d’abord le script depuis cet appareil.');
  b.disabled=true;b.textContent='Envoi d’un mail d’essai…';try{await posterMail(n,{sujet:'4TRACE · Mail d’essai',texte:'Ça marche. Tes enregistrements arriveront à cette adresse.'})}catch(e){b.disabled=false;b.textContent='Brancher';throw e}BR=n;garder('branchement',BR);rendre();dire('Branché. Un mail d’essai est parti.');rattraper()},
 async essai(b){b.disabled=true;try{await posterMail(BR,{sujet:'4TRACE · Mail d’essai',texte:'Ça marche. Tes enregistrements arriveront à cette adresse.'});dire('Mail d’essai envoyé')}finally{b.disabled=false}},
 async codebr(){await navigator.clipboard.writeText('4TRACE-'+btoa(JSON.stringify({url:BR.url,cle:BR.cle,mail:BR.mail})));dire('Code copié. Garde-le pour toi.')},
 debrancher(b){if(!b.dataset.sur){b.dataset.sur=1;b.textContent='Confirmer';return}BR=null;garder('branchement',null);rendre()},
 async liaison(b){b.disabled=true;$('#liaison').textContent='Vérification…';const r=await verifierLiaison();b.disabled=false;const e=$('#liaison');if(e)e.innerHTML=`<p>${!r.relation?'Le service de mise en relation ne répond pas. Réessaie plus tard.':r.relais?'Tout fonctionne, même sur les réseaux fermés.':'Les appels par lien fonctionnent. Le relais de secours ne répond pas : si la liaison échoue, mettez-vous en Wi-Fi.'}</p>`}
};
const choisir=b=>b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));

/* Fiche et envoi */
function fiche(id){const a=appel(id);if(!a)return;const d=$('#dlg');d.dataset.id=id;d.dataset.type=a.type;
 d.innerHTML=`<div class="st"><div><h2 tabindex="-1" autofocus>${h(a.qui||'Sans nom')}</h2><p class="s">${jour(a.debut)} à ${heure(a.debut)}, ${a.mode==='tel'?'par la ligne':duree(a.duree)}</p></div>${a.mode==='tel'?'<p class="s k">Le son est dans le mail envoyé par ta box.</p>':`<div id="son"><button class="alt" data-a="jouer">Écouter</button></div>
<p class="${a.mail==='echec'?'ko':'s'} k" id="etat">${MAILS[a.mail]}${a.erreur?' : '+h(a.erreur):'.'}</p>
<div class="row"><button data-a="mail">${BR?(a.mail==='envoye'?'Renvoyer le mail':'Envoyer le mail'):'Envoyer l’enregistrement'}</button>${BR?'<button class="alt" data-a="partagerson">Partager le son</button>':''}</div>
`}<label class="f">Avec qui ?<input id="f-qui" value="${h(a.qui)}" maxlength="80" autocomplete="off"></label>${seg('ftype',TYPES,a.type)}
<label class="f">Objet<input id="f-objet" value="${h(a.objet)}" maxlength="120" autocomplete="off"></label>
<label class="f">Notes<textarea id="f-note" maxlength="2000">${h(a.note)}</textarea></label>
<div class="row"><button class="alt" data-a="garder">Enregistrer la fiche</button><button class="no" data-a="suppr">Supprimer</button><button class="lk" data-a="fermer">Fermer</button></div></div>`;if(!d.open)d.showModal()}
function garderFiche(){const a=appel($('#dlg').dataset.id);if(!a||!$('#f-qui'))return;Object.assign(a,{qui:$('#f-qui').value.trim(),type:$('#dlg').dataset.type,objet:$('#f-objet').value.trim(),note:$('#f-note').value.trim()});garderAppels()}
async function partagerSon(id){const a=appel(id),s=await Sons.lire(id);if(!s)throw Error('L’enregistrement n’est plus sur ce téléphone.');const type=s.type.split(';')[0],f=new File([s.son],fichier(a,type),{type});
 if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f],title:sujet(a),text:texte(a)})}catch(e){if(e.name==='AbortError')return;throw Error('Partage impossible. Réessaie.')}
 else{const l=document.createElement('a');l.href=URL.createObjectURL(f);l.download=f.name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),6e4);dire('Enregistrement téléchargé')}
 if(a.mail==='manuel'){a.mail='envoye';garderAppels();rendre()}}
const ENVOIS=new Set;
async function envoyer(id,force){const a=appel(id);if(!a||!BR||ENVOIS.has(id))return;ENVOIS.add(id);
 try{const s=await Sons.lire(id);if(!s)throw Error('l’enregistrement n’est plus sur ce téléphone.');if(s.son.byteLength>MAX_MAIL)throw Error('l’enregistrement est trop long pour un mail. Utilise « Partager le son ».');
  const type=s.type.split(';')[0];await posterMail(BR,{id:id+(force?'-'+Date.now():''),sujet:sujet(a),texte:texte(a),fichier:fichier(a,type),type,son:await base64(s.son)});a.mail='envoye';delete a.erreur;dire('Mail envoyé')}
 catch(e){a.mail='echec';a.erreur=e.message}finally{ENVOIS.delete(id);garderAppels()}
 if(!C){if(VUE==='appels'&&document.activeElement?.id!=='cherche')rendre();const x=$('#etat');if(x&&$('#dlg').open&&$('#dlg').dataset.id===id){x.textContent=MAILS[a.mail]+(a.erreur?' : '+a.erreur:'.');x.className='k '+(a.mail==='echec'?'ko':'s')}}}
/* Au démarrage et au retour du réseau : récupère un enregistrement interrompu et renvoie les mails restés en route. */
async function rattraper(){if(C&&C.etat!=='pret'||INVITE)return;for(const id of await Sons.inacheves().catch(()=>[])){const s=await Sons.assembler(id),a=appel(id);if(a&&s){a.duree||=Math.round(s.son.byteLength/4000);a.mail=BR?'attente':'manuel'}}
 const l=APPELS.length;APPELS=APPELS.filter(a=>a.mail!=='cours');garderAppels();if(l!==APPELS.length||VUE==='appels'&&!$('#dlg').open)rendre();
 if(BR&&navigator.onLine)for(const a of APPELS.filter(a=>/attente|echec/.test(a.mail)&&!/trop long|plus sur/.test(a.erreur||'')))await envoyer(a.id)}
const libererSon=()=>{if(SON)URL.revokeObjectURL(SON);SON=null};

addEventListener('click',async e=>{
 if(e.target.closest('#ligne')){ // le lien ouvre l'appel ; on garde une trace pour y ajouter un nom ou des notes
  APPELS.unshift({id:hasard(8),debut:new Date().toISOString(),duree:0,qui:SAISIE.qui.trim(),type:SAISIE.type,objet:SAISIE.objet.trim(),note:'',mode:'tel',mail:'ligne'});garderAppels();SAISIE={qui:'',type:SAISIE.type,objet:''};garder('saisie',SAISIE);setTimeout(()=>{if(!C)rendre()},1500);return}
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;try{await ACT[b.dataset.a](b)}catch(x){b.disabled=false;dire(x.message||'Une erreur est survenue.')}});
addEventListener('input',e=>{const t=e.target;if(t.id==='qui'||t.id==='objet'){SAISIE[t.id]=t.value;garder('saisie',SAISIE)}if(t.id==='r-nom'||t.id==='r-mail'){MOI[t.id.slice(2)]=t.value.trim();garder('moi',MOI)}if(t.id==='cherche'){CHERCHE=t.value;const d=document.createElement('div');d.innerHTML=vueAppels();$('#res').replaceWith(d.querySelector('#res'))}});
$('#dlg').addEventListener('close',libererSon);$('#dlg').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(C)garderAllume();C?.enr?.reveiller();if(C?.t0)$('#voix').play().catch(()=>{})});
addEventListener('online',()=>rattraper());addEventListener('hashchange',()=>location.reload());
addEventListener('beforeunload',e=>{if(C?.t0&&!C.stop)e.preventDefault()});
for(const k of['cx','etat','appels','exemples','parti','sens'])try{localStorage.removeItem('4trace-'+k)}catch{} // restes de la version avec ligne téléphonique
rendre();rattraper();if(!INVITE)navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator){const c=navigator.serviceWorker.controller;
 // première visite passée par 4THEWIN, voisine sur la même adresse : on lui rend sa page d'accueil en cache
 if(c&&!c.scriptURL.startsWith(new URL('./',location.href).href))fetch(new URL('../',location.href)).catch(()=>{});
 navigator.serviceWorker.register('sw.js').catch(()=>{});
 // nouvelle version : l'appli se recharge seule, sauf pendant un appel ou une saisie
 if(c)navigator.serviceWorker.addEventListener('controllerchange',()=>{const t=()=>!C&&!$('#dlg').open&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)?location.reload():setTimeout(t,1500);t()},{once:true})}
