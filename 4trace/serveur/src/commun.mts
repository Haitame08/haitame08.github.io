import { createHmac, timingSafeEqual, createHash } from "node:crypto";
import { env as bindings } from "cloudflare:workers";
import type { Magasin } from "./index.mts";

// Les seuls secrets, posés dans Cloudflare. Tout le reste se règle dans l'application.
const CLES = [
  "TWILIO_ACCOUNT_SID", // compte Twilio, commence par AC
  "TWILIO_AUTH_TOKEN",
  "RESEND_API_KEY",
  "CLE_APPLI", // mot de passe long, saisi une fois dans l'application
] as const;

export const env = (n: string) => String((bindings as unknown as Record<string, unknown>)[n] ?? "").trim();

export type Reglages = {
  mail: string; // reçoit les enregistrements
  numero: string; // le téléphone de la personne, au format +33…
  nom: string; // annoncé au correspondant
  ligne: string; // numéro acheté chez Twilio, trouvé tout seul
};

export async function reglages(): Promise<Reglages> {
  const r = await magasin().get<Partial<Reglages>>("reglages");
  return { mail: "", numero: "", nom: "", ligne: "", ...r };
}

export const manquants = (r: Reglages) => [
  ...CLES.filter((n) => !env(n)),
  ...(r.ligne ? [] : ["un numéro Twilio"]),
  ...(r.numero ? [] : ["ton numéro"]),
  ...(r.mail ? [] : ["ton adresse mail"]),
];

// « 06 12 34 56 78 » devient « +33612345678 ». Renvoie "" si le numéro n'est pas appelable.
export function numero(v: unknown): string {
  let n = String(v ?? "").replace(/\(0\)/g, "").replace(/[\s.\-()\u00a0\u202a-\u202e]/g, "");
  if (/^0[1-9]\d{8}$/.test(n)) n = "+33" + n.slice(1);
  if (n.startsWith("00")) n = "+" + n.slice(2);
  if (/^\+33/.test(n) && !/^\+33[1-79]\d{8}$/.test(n)) return ""; // ni numéro surtaxé, ni numéro tronqué
  return /^\+[1-9]\d{7,14}$/.test(n) ? n : "";
}

export const xml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const dire = (t: string) => `<Say language="fr-FR">${xml(t)}</Say>`;
export const reponse = (corps: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?><Response>${corps}</Response>`, { headers: { "Content-Type": "text/xml; charset=utf-8" } });

export type Type = "client" | "fournisseur" | "autre";
export type Appel = {
  id: string; // identifiant de l'enregistrement chez Twilio (RE…)
  debut: string; // date ISO
  duree: number; // secondes
  qui: string;
  numero?: string;
  type: Type;
  objet: string;
  note: string;
  mail: "attente" | "envoye" | "sans-piece" | "echec";
  erreur?: string;
};

// Données gardées en Europe.
export function magasin() {
  const o = (bindings as unknown as { MAGASIN: DurableObjectNamespace<Magasin> }).MAGASIN.jurisdiction("eu").getByName("4trace");
  return {
    get: async <T,>(cle: string) => ((await o.get(cle)) ?? null) as T | null,
    put: (cle: string, v: unknown, siNouveau = false) => o.put(cle, v, siNouveau),
    delete: (cle: string) => o.delete(cle),
    liste: async <T,>(prefixe: string) => (await o.liste(prefixe)) as [string, T][],
  };
}

const texte = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

export function fiche(o: Record<string, unknown>) {
  return {
    qui: texte(o.qui, 80).replace(/\n/g, " "),
    type: (["client", "fournisseur", "autre"].includes(o.type as string) ? o.type : "autre") as Type,
    objet: texte(o.objet, 120).replace(/\n/g, " "),
    note: texte(o.note, 2000),
  };
}

export const idValide = (id: unknown): id is string => typeof id === "string" && /^RE[0-9a-f]{32}$/.test(id);

export const memes = (a: string, b: string) => {
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(a), h(b));
};

export const cleValide = (req: Request) => {
  const cle = env("CLE_APPLI");
  return cle.length >= 16 && memes(req.headers.get("authorization") ?? "", `Bearer ${cle}`);
};

// Vérifie que la requête vient bien de Twilio. Renvoie les champs reçus, ou null.
export async function deTwilio(req: Request): Promise<Record<string, string> | null> {
  const jeton = env("TWILIO_AUTH_TOKEN");
  if (!jeton) return null;
  const champs = Object.fromEntries(new URLSearchParams(await req.text()));
  const suite = Object.keys(champs).sort().map((k) => k + champs[k]).join("");
  const attendu = createHmac("sha1", jeton).update(req.url.replace(/^http:/, "https:") + suite, "utf8").digest("base64");
  return memes(req.headers.get("x-twilio-signature") ?? "", attendu) ? champs : null;
}

// Demande à Twilio. `chemin` commence après le numéro de compte.
export function twilio(chemin: string, o: { method?: string; champs?: Record<string, string> } = {}) {
  const compte = env("TWILIO_ACCOUNT_SID");
  return fetch(`https://api.twilio.com/2010-04-01/Accounts/${compte}${chemin}`, {
    method: o.method ?? (o.champs ? "POST" : "GET"),
    headers: { Authorization: "Basic " + Buffer.from(`${compte}:${env("TWILIO_AUTH_TOKEN")}`).toString("base64") },
    ...(o.champs ? { body: new URLSearchParams(o.champs) } : {}),
  });
}

export const signerPiece = (id: string, fin: number) => createHmac("sha256", env("CLE_APPLI")).update(`piece:${id}:${fin}`).digest("hex");

// Trouve le numéro acheté chez Twilio (un numéro français d'abord) et y branche la ligne.
export async function trouverLigne(origine: string): Promise<string> {
  const r = await twilio("/IncomingPhoneNumbers.json?PageSize=50");
  if (r.status === 401) throw new Error("Twilio refuse les clés. Vérifie TWILIO_ACCOUNT_SID et TWILIO_AUTH_TOKEN dans Cloudflare.");
  if (!r.ok) throw new Error(`Twilio ne répond pas correctement (${r.status}).`);
  type N = { sid: string; phone_number: string; voice_url: string | null; capabilities?: { voice?: boolean } };
  const l = ((await r.json()) as { incoming_phone_numbers: N[] }).incoming_phone_numbers.filter((n) => n.capabilities?.voice !== false);
  const n = l.find((x) => x.phone_number.startsWith("+33")) ?? l[0];
  if (!n) return "";
  // On ne remplace jamais un réglage fait pour autre chose.
  if (!n.voice_url || /^https:\/\/demo\.twilio\.com\//.test(n.voice_url))
    await twilio(`/IncomingPhoneNumbers/${n.sid}.json`, { champs: { VoiceUrl: `${origine}/voix`, VoiceMethod: "POST" } });
  return n.phone_number;
}

const NOMS: Record<Type, string> = { client: "Client", fournisseur: "Fournisseur", autre: "Autre" };
export const dureeLisible = (s: number) =>
  s < 60 ? `${s} s` : s < 3600 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")}` : `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}`;

const MAX_PIECE = 18 * 1024 * 1024; // au-delà, beaucoup de messageries refusent le mail

export async function poster(dest: string, cleUnique: string, contenu: Record<string, unknown>) {
  const m = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json", "Idempotency-Key": cleUnique },
    body: JSON.stringify({ from: env("MAIL_DE") || "4TRACE <onboarding@resend.dev>", to: [dest], ...contenu }),
  });
  if (m.ok) return;
  const t = await m.text();
  if (m.status === 401) throw new Error("Resend refuse la clé. Vérifie RESEND_API_KEY dans Cloudflare.");
  if (m.status === 403 && /testing emails|own email/i.test(t)) throw new Error("Resend n'envoie qu'à l'adresse de ton compte Resend. Mets la même adresse dans les réglages.");
  throw new Error(`Le service de mail a refusé l'envoi (${m.status}) : ${t.slice(0, 200)}`);
}

// Envoie l'enregistrement par mail et note le résultat dans la fiche.
export async function envoyer(a: Appel, cleUnique: string, origine: string): Promise<Appel> {
  try {
    const { mail: dest } = await reglages();
    if (!dest) throw new Error("Aucune adresse mail n'est réglée dans l'application.");
    const mp3 = `/Recordings/${a.id}.mp3`;
    let r = await twilio(mp3);
    // Le fichier peut mettre quelques secondes à être prêt.
    for (let i = 0; r.status === 404 && i < 4; i++) {
      await new Promise((ok) => setTimeout(ok, 2000));
      r = await twilio(mp3);
    }
    if (!r.ok) throw new Error(`Enregistrement introuvable chez Twilio (${r.status})`);
    await r.body?.cancel(); // le service de mail ira chercher le son lui-même
    const joint = Number(r.headers.get("content-length") ?? 0) <= MAX_PIECE;
    const fin = Date.now() + 3600_000;

    const d = new Date(a.debut);
    const date = d.toLocaleString("fr-FR", { timeZone: "Europe/Paris", dateStyle: "full", timeStyle: "short" });
    const court = d.toLocaleString("fr-FR", { timeZone: "Europe/Paris", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const qui = a.qui || "Interlocuteur non précisé";
    const jour = d.toLocaleString("sv-SE", { timeZone: "Europe/Paris" }).slice(0, 16).replace(" ", "_").replace(":", "h");
    const nomFichier = `${jour}_${(a.qui || "appel").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "appel"}.mp3`;
    const lignes: [string, string][] = [
      ["Avec", qui], ...(a.numero ? [["Numéro", a.numero] as [string, string]] : []), ["Type", NOMS[a.type]], ["Date", date], ["Durée", dureeLisible(a.duree)],
      ...(a.objet ? [["Objet", a.objet] as [string, string]] : []),
      ...(a.note ? [["Notes", a.note] as [string, string]] : []),
    ];
    const suite = joint ? "L'enregistrement est joint à ce mail." : "L'enregistrement est trop lourd pour un mail. Il s'écoute dans 4TRACE.";

    await poster(dest, cleUnique, {
      subject: `${NOMS[a.type]} · ${qui} · ${court}${a.objet ? ` · ${a.objet}` : ""}`,
      text: lignes.map(([k, v]) => `${k} : ${v}`).join("\n") + `\n\n${suite}`,
      html: `<div style="font:16px/1.5 system-ui,sans-serif"><table cellpadding="4">${lignes
        .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td>${xml(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table><p>${suite}</p></div>`,
      ...(joint ? { attachments: [{ filename: nomFichier, path: `${origine}/piece?id=${a.id}&fin=${fin}&s=${signerPiece(a.id, fin)}`, content_type: "audio/mpeg" }] } : {}),
    });
    a = { ...a, mail: joint ? "envoye" : "sans-piece", erreur: undefined };
  } catch (e) {
    console.error("envoi", a.id, e);
    a = { ...a, mail: "echec", erreur: e instanceof Error ? e.message : "Erreur inconnue" };
  }
  // La fiche a pu être modifiée dans l'application pendant l'envoi : seul l'état du mail change ici.
  const actuelle = (await magasin().get<Appel>(`appels/${a.id}`)) ?? a;
  const b: Appel = { ...actuelle, mail: a.mail, erreur: a.erreur };
  await magasin().put(`appels/${a.id}`, b);
  return b;
}
