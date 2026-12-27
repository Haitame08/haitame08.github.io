'use strict';
/* Le son : enregistrement, sauvegarde sur le téléphone au fil de l'eau, envoi par mail. */
const BASE=new Promise((ok,ko)=>{const r=indexedDB.open('4trace',1);r.onupgradeneeded=()=>{r.result.createObjectStore('morceaux',{keyPath:['id','n']});r.result.createObjectStore('sons',{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
BASE.catch(()=>{});
const bd=async(magasin,mode,f)=>{const t=(await BASE).transaction(magasin,mode),r=f(t.objectStore(magasin));return new Promise((ok,ko)=>{t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>ko(t.error)})};
const plage=id=>IDBKeyRange.bound([id,0],[id,Infinity]);
const Sons={
 lire:id=>bd('sons','readonly',s=>s.get(id)),
 effacer:async id=>{await bd('sons','readwrite',s=>s.delete(id));await bd('morceaux','readwrite',s=>s.delete(plage(id)))},
 /* Assemble les morceaux d'un enregistrement, même interrompu par une fermeture de l'appli. */
 async assembler(id){const l=await bd('morceaux','readonly',s=>s.getAll(plage(id)));if(!l?.length)return null;
  const type=l[0].type,son=await new Blob(l.map(m=>m.son),{type}).arrayBuffer();await bd('sons','readwrite',s=>s.put({id,type,son}));await bd('morceaux','readwrite',s=>s.delete(plage(id)));return{id,type,son}},
 inacheves:async()=>[...new Set((await bd('morceaux','readonly',s=>s.getAllKeys()))?.map(k=>k[0]))]};

const FORMATS=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm'];
const extension=t=>/mp4/.test(t)?'m4a':'webm';

/* Mélange une ou plusieurs voix et enregistre. Un morceau est mis à l'abri toutes les 4 secondes. */
class Enregistreur{
 constructor(id,ctx){this.id=id;this.ctx=ctx;this.sortie=ctx.createMediaStreamDestination();this.voies={};this.n=0;this.ecrits=Promise.resolve();this.echec=null}
 voie(nom,flux){this.voies[nom]?.source.disconnect();const source=this.ctx.createMediaStreamSource(flux),mesure=this.voies[nom]?.mesure||this.ctx.createAnalyser();mesure.fftSize=512;source.connect(mesure);if(!this.voies[nom])mesure.connect(this.sortie);this.voies[nom]={source,mesure,flux}}
 niveau(nom){const v=this.voies[nom];if(!v)return 0;const d=new Float32Array(512);v.mesure.getFloatTimeDomainData(d);let m=0;for(const x of d)m=Math.max(m,Math.abs(x));return Math.min(1,m*2.2)}
 demarrer(){const type=FORMATS.find(f=>MediaRecorder.isTypeSupported(f));this.r=new MediaRecorder(this.sortie.stream,{...(type?{mimeType:type}:{}),audioBitsPerSecond:32000});this.debut=Date.now();
  this.r.ondataavailable=e=>{if(!e.data.size)return;const n=this.n++,t=this.r.mimeType||e.data.type;this.ecrits=this.ecrits.then(async()=>{const son=await e.data.arrayBuffer();await bd('morceaux','readwrite',s=>s.put({id:this.id,n,type:t,son}))}).catch(x=>{this.echec=x;console.error(x)})};
  this.r.start(4000)}
 async arreter(){this.duree=Math.round((Date.now()-this.debut)/1000);if(this.r.state!=='inactive')await new Promise(ok=>{this.r.onstop=ok;this.r.stop()});await this.ecrits;if(this.echec)throw Error('Le téléphone n’a pas pu garder tout l’enregistrement. Il manque peut-être de place.');return this.duree}
 /* iOS coupe parfois le mélange quand on quitte l'appli : on rebranche les voix au retour. */
 async reveiller(){await this.ctx.resume().catch(()=>{});for(const[n,v]of Object.entries(this.voies))this.voie(n,v.flux)}
}

/* Envoi par mail, avec un petit script gratuit posé dans le compte Google de la personne. */
const base64=son=>new Promise((ok,ko)=>{const r=new FileReader;r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>ko(r.error);r.readAsDataURL(new Blob([son]))});
const MAX_MAIL=17*1024*1024; // 25 Mo une fois encodé, la limite des mails
async function posterMail(branchement,contenu){let r;
 // text/plain : le navigateur envoie sans demande préalable, que Google ne sait pas traiter
 try{r=await fetch(branchement.url,{method:'POST',headers:{'content-type':'text/plain;charset=utf-8'},body:JSON.stringify({cle:branchement.cle,...contenu})})}catch{throw Error('Google n’a pas répondu. Vérifie ta connexion et le déploiement du script.')}
 let o;try{o=await r.json()}catch{throw Error('Le script ne répond pas comme prévu. Dans le déploiement, « Qui a accès » doit être « Tout le monde ».')}
 if(!o.ok)throw Error(o.erreur||'Le mail n’est pas parti.')}
const script=(dest,cle)=>`// 4TRACE : envoie les enregistrements par mail depuis ton compte Google.
const DEST = ${JSON.stringify(dest)};
const CLE = ${JSON.stringify(cle)};

function doPost(e) {
  try {
    const o = JSON.parse(e.postData.contents);
    if (o.cle !== CLE) return rep({ erreur: "Clé refusée : le script et l'application ne correspondent pas." });
    const deja = CacheService.getScriptCache();
    if (o.id && deja.get(o.id)) return rep({ ok: true });
    const mail = { to: DEST, subject: o.sujet, body: o.texte, name: "4TRACE" };
    if (o.son) mail.attachments = [Utilities.newBlob(Utilities.base64Decode(o.son), o.type, o.fichier)];
    MailApp.sendEmail(mail);
    if (o.id) deja.put(o.id, "1", 21600);
    return rep({ ok: true });
  } catch (x) {
    return rep({ erreur: "Google : " + x.message });
  }
}

function rep(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
`;
