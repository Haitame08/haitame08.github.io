'use strict';
/* L'appel par lien : les deux téléphones se parlent directement (WebRTC, chiffré). PeerJS ne sert qu'à les mettre en relation. */
const LOCAL=location.hostname==='localhost',PJ=LOCAL?{host:'localhost',port:9000,path:'/'}:{};
const MICRO={audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}};
const hasard=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function micro(o=MICRO){if(!navigator.mediaDevices)throw Error('Ce navigateur ne donne pas accès au micro.');
 try{return await navigator.mediaDevices.getUserMedia(o)}catch(e){throw Error(e.name==='NotAllowedError'?'Le micro est refusé. Autorise-le dans les réglages du navigateur, puis réessaie.':'Le micro n’est pas disponible. Il est peut-être pris par un autre appel.')}}
const couper=f=>f?.getTracks().forEach(t=>t.stop());
let veille=null;const garderAllume=async()=>{try{veille=await navigator.wakeLock?.request('screen')}catch{}},laisserEteindre=()=>{veille?.release().catch(()=>{});veille=null};

/* Reste joignable sous un identifiant, même si iOS endort l'appli pendant qu'on envoie le lien. */
class Ligne{
 constructor(id,ev){this.id=id;this.ev=ev;this.ouvrir();this.vu=()=>{if(!document.hidden)this.relancer()};document.addEventListener('visibilitychange',this.vu)}
 ouvrir(){if(this.fini)return;const p=this.p=this.id?new Peer(this.id,PJ):new Peer(PJ);
  p.on('open',()=>this.ev.ouvert?.(p));p.on('call',c=>this.ev.appel?.(c));
  p.on('disconnected',()=>{this.ev.coupe?.();this.bientot()});
  p.on('error',e=>{if(e.type==='peer-unavailable')return this.ev.absent?.();if(e.type==='browser-incompatible'||e.type==='webrtc')return this.ev.erreur?.(e);if(p.destroyed||!p.open)this.bientot()})}
 bientot(){clearTimeout(this.t);if(!this.fini)this.t=setTimeout(()=>this.relancer(),2500)}
 relancer(){if(this.fini||this.p.open)return;if(!this.p.destroyed&&this.p.disconnected&&this.p.id)try{return this.p.reconnect()}catch{}if(!this.p.destroyed)this.p.destroy();this.ouvrir()}
 fermer(){this.fini=1;clearTimeout(this.t);document.removeEventListener('visibilitychange',this.vu);this.p.destroy()}
}
/* Suit une liaison : prévient quand la voix de l'autre arrive, et quand c'est fini. */
function suivre(c,{voix,fin,etat}){let fini=0,t,eu=0;const stop=m=>{if(fini)return;fini=1;clearTimeout(t);clearInterval(i);fin(m)};
 const depart=setTimeout(()=>{if(!eu)stop('La liaison n’a pas pu se faire. Mettez-vous tous les deux en Wi-Fi, ou en 4G, puis recommencez.')},30000);
 c.on('stream',f=>{if(eu)return;eu=1;clearTimeout(depart);voix(f)});c.on('close',()=>stop());c.on('error',()=>stop('La liaison a été perdue.'));
 let avant;const i=setInterval(()=>{const s=c.peerConnection?.connectionState;if(s===avant)return;avant=s;etat?.(s);clearTimeout(t);if(s==='failed'||s==='closed')stop(eu?'':'La liaison n’a pas pu se faire. Mettez-vous tous les deux en Wi-Fi, ou en 4G, puis recommencez.');if(s==='disconnected')t=setTimeout(()=>stop(''),12000)},500);
 return()=>{clearTimeout(depart);c.close();stop()}}

/* Vérifie les deux services gratuits dont dépend l'appel : la mise en relation, et le relais pour les réseaux fermés. */
async function verifierLiaison(){const r={relation:false,relais:false};
 await new Promise(ok=>{const p=new Peer(PJ),t=setTimeout(()=>{p.destroy();ok()},9000);p.on('open',()=>{r.relation=true;clearTimeout(t);p.destroy();ok()});p.on('error',()=>{})});
 const cfg={iceServers:peerjs.util.defaultConfig.iceServers,iceTransportPolicy:'relay'},a=new RTCPeerConnection(cfg),b=new RTCPeerConnection(cfg);
 try{a.onicecandidate=e=>e.candidate&&b.addIceCandidate(e.candidate).catch(()=>{});b.onicecandidate=e=>e.candidate&&a.addIceCandidate(e.candidate).catch(()=>{});
  const d=a.createDataChannel('x'),ok=new Promise(f=>{d.onopen=()=>f(true);setTimeout(()=>f(false),12000)});await a.setLocalDescription(await a.createOffer());await b.setRemoteDescription(a.localDescription);await b.setLocalDescription(await b.createAnswer());await a.setRemoteDescription(b.localDescription);r.relais=await ok}catch(e){console.error(e)}a.close();b.close();return r}
