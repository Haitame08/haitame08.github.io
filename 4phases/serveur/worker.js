/* 4PHASES, envoi des rappels (Cloudflare Worker + base D1, sans dépendance).
   Connu ici : adresse technique du téléphone, heure et rythme choisis, dernier jour noté. Jamais de prénom ni de note.
   Le texte du message est écrit par le téléphone lui-même (voir sw.js). */
const SITE = 'https://haitame08.github.io', MAX = 5000, PAR_TOUR = 45;
const HOTES = /^(web\.push\.apple\.com|fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com)$/;
export const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS abo(id TEXT PRIMARY KEY,e TEXT NOT NULL,p TEXT NOT NULL,a TEXT NOT NULL,h INTEGER NOT NULL,tz TEXT NOT NULL,f INTEGER NOT NULL,c TEXT NOT NULL,vu TEXT,pro TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS quand ON abo(tz,h,pro)', 'CREATE TABLE IF NOT EXISTS cles(k TEXT PRIMARY KEY,v TEXT NOT NULL)'];

/* ---------- outils ---------- */
const TE = new TextEncoder();
const B = b => { let s = ''; for (const c of new Uint8Array(b)) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const U = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const colle = (...x) => { const r = new Uint8Array(x.reduce((n, a) => n + a.length, 0)); let i = 0; for (const a of x) { r.set(a, i); i += a.length; } return r; };
const idDe = async e => B(await crypto.subtle.digest('SHA-256', TE.encode(e)));
export function local(tz, d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { jour: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}
export const plus = (j, n) => new Date(Date.parse(j) + n * 864e5).toISOString().slice(0, 10);
export const ecart = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
/* On espace quand la personne ne répond pas, puis on s'arrête au bout de 60 jours. */
export const pas = (f, absent) => Math.max(f, absent > 14 ? 7 : absent > 6 ? 3 : 1);

/* ---------- clés d'envoi : créées au premier appel, la clé privée ne sort jamais d'ici ---------- */
export async function cles(db) {
  let r = await db.prepare('SELECT v FROM cles WHERE k=?').bind('vapid').first();
  if (!r) {
    const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const v = JSON.stringify({ pub: B(await crypto.subtle.exportKey('raw', k.publicKey)), priv: await crypto.subtle.exportKey('jwk', k.privateKey) });
    await db.prepare('INSERT OR IGNORE INTO cles(k,v) VALUES(?,?)').bind('vapid', v).run();
    r = await db.prepare('SELECT v FROM cles WHERE k=?').bind('vapid').first();
  }
  return JSON.parse(r.v);
}
async function jeton(hote, k) {
  const t = B(TE.encode('{"typ":"JWT","alg":"ES256"}')) + '.' + B(TE.encode(JSON.stringify({ aud: hote, exp: Math.floor(Date.now() / 1e3) + 11 * 3600, sub: SITE + '/4phases/' })));
  const c = await crypto.subtle.importKey('jwk', k.priv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  return t + '.' + B(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, c, TE.encode(t)));
}
/* Chiffrement du message pour ce téléphone (RFC 8291, aes128gcm). */
export async function chiffre(texte, p256dh, auth) {
  const hk = async (ikm, salt, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
  const lui = U(p256dh), moi = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), pub = new Uint8Array(await crypto.subtle.exportKey('raw', moi.publicKey));
  const com = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', lui, { name: 'ECDH', namedCurve: 'P-256' }, false, []) }, moi.privateKey, 256));
  const ikm = await hk(com, U(auth), colle(TE.encode('WebPush: info\0'), lui, pub), 32), sel = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hk(ikm, sel, TE.encode('Content-Encoding: aes128gcm\0'), 16), iv = await hk(ikm, sel, TE.encode('Content-Encoding: nonce\0'), 12);
  const z = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']), colle(TE.encode(texte), new Uint8Array([2]))));
  return colle(sel, new Uint8Array([0, 0, 16, 0, 65]), pub, z);
}
async function envoie(db, a, corps) {
  try {
    const k = await cles(db), r = await fetch(a.e, { method: 'POST', signal: AbortSignal.timeout(8000), body: await chiffre(JSON.stringify(corps), a.p, a.a),
      headers: { Authorization: `vapid t=${await jeton(new URL(a.e).origin, k)}, k=${k.pub}`, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '14400', Urgency: 'normal', Topic: 'journee' } });
    if (r.status === 404 || r.status === 410) { await db.prepare('DELETE FROM abo WHERE id=?').bind(a.id).run(); return 'fini'; }
    return r.ok ? 'ok' : 'erreur ' + r.status;
  } catch { return 'erreur réseau'; }
}

/* ---------- inscription, « j'ai noté », désinscription ---------- */
const rep = (x, status = 200) => Response.json(x, { status, headers: { 'Access-Control-Allow-Origin': SITE, Vary: 'Origin', 'Cache-Control': 'no-store' } });
const b64 = (s, n) => typeof s === 'string' && s.length <= n && /^[\w-]+$/.test(s);
const adresse = e => { try { const u = new URL(e); return e.length < 1000 && u.protocol === 'https:' && !u.port && !u.username && HOTES.test(u.hostname); } catch { return false; } };
async function requete(req, env) {
  if (new URL(req.url).pathname !== '/abo') return rep({ erreur: 'adresse' }, 404);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Max-Age': '86400' } });
  if (req.method === 'GET') return rep({ cle: (await cles(env.DB)).pub });
  if (req.headers.get('origin') !== SITE) return rep({ erreur: 'origine' }, 403);
  const brut = await req.text(); if (brut.length > 3000) return rep({ erreur: 'taille' }, 413);
  let x; try { x = JSON.parse(brut); } catch { return rep({ erreur: 'format' }, 400); }
  if (!adresse(x?.endpoint)) return rep({ erreur: 'adresse' }, 400);
  const id = await idDe(x.endpoint), q = (s, ...v) => env.DB.prepare(s).bind(...v);
  if (req.method === 'DELETE') { await q('DELETE FROM abo WHERE id=?', id).run(); return rep({ ok: 1 }); }
  const a = await q('SELECT * FROM abo WHERE id=?', id).first();
  if (req.method === 'PUT') {
    if (!a) return rep({ erreur: 'inconnu' }, 404);
    const j = local(a.tz).jour; await q('UPDATE abo SET vu=?,pro=? WHERE id=?', j, plus(j, a.f), id).run(); return rep({ ok: 1 });
  }
  if (req.method !== 'POST') return rep({ erreur: 'méthode' }, 405);
  if (!b64(x.p256dh, 120) || !b64(x.auth, 60)) return rep({ erreur: 'clés' }, 400);
  if (!Number.isInteger(x.h) || x.h < 0 || x.h > 1410 || x.h % 30 || ![1, 2, 7].includes(x.f)) return rep({ erreur: 'réglage' }, 400);
  let l; try { l = local(x.tz); } catch { return rep({ erreur: 'fuseau' }, 400); }
  if (!a && (await q('SELECT COUNT(*) n FROM abo').first()).n >= MAX) return rep({ erreur: 'complet' }, 503);
  // Heure déjà passée aujourd'hui : premier rappel demain.
  const pro = a?.vu === l.jour || l.min >= x.h ? plus(l.jour, 1) : l.jour;
  await q('INSERT INTO abo(id,e,p,a,h,tz,f,c,vu,pro) VALUES(?,?,?,?,?,?,?,?,NULL,?) ON CONFLICT(id) DO UPDATE SET p=excluded.p,a=excluded.a,h=excluded.h,tz=excluded.tz,f=excluded.f,pro=excluded.pro', id, x.endpoint, x.p256dh, x.auth, x.h, x.tz, x.f, l.jour, pro).run();
  return rep({ ok: 1, essai: x.essai ? await envoie(env.DB, { id, e: x.endpoint, p: x.p256dh, a: x.auth }, { t: 'essai' }) : undefined });
}

/* ---------- toutes les 10 minutes : qui doit recevoir un message ? ---------- */
export async function tournee(env, d = new Date()) {
  const db = env.DB, { results: zones } = await db.prepare('SELECT DISTINCT tz FROM abo').all(), bilan = {}; let reste = PAR_TOUR;
  for (const { tz } of zones) {
    if (!reste) break; const { jour, min } = local(tz, d);
    const { results } = await db.prepare('SELECT * FROM abo WHERE tz=? AND h<=? AND h>? AND pro<=? LIMIT ?').bind(tz, min, min - 60, jour, reste).all(); reste -= results.length;
    if (!results.length) continue;
    const L = results.map(a => ({ a, n: ecart(a.vu ?? a.c, jour) }));
    // Prochaine date notée avant l'envoi : jamais deux messages le même jour.
    await db.batch(L.map(({ a, n }) => db.prepare('UPDATE abo SET pro=? WHERE id=?').bind(n >= 60 ? '9999-12-31' : plus(jour, pas(a.f, n)), a.id)));
    for (const r of await Promise.all(L.map(({ a, n }) => envoie(db, a, { t: n >= 3 ? 'nouvelles' : 'rappel', n })))) bilan[r] = (bilan[r] ?? 0) + 1;
  }
  if (d.getUTCHours() === 3 && d.getUTCMinutes() < 10) await db.prepare('DELETE FROM abo WHERE COALESCE(vu,c)<?').bind(plus(d.toISOString().slice(0, 10), -120)).run();
  return bilan;
}
export default {
  async fetch(req, env) { try { return await requete(req, env); } catch { return rep({ erreur: 'service' }, 500); } },
  async scheduled(_, env) { console.log(JSON.stringify(await tournee(env))); },
};
