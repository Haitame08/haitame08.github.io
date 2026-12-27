import { createHmac, timingSafeEqual, createHash } from "node:crypto";
import { getStore } from "@netlify/blobs";

export const REGLAGES = [
  "TWILIO_ACCOUNT_SID", // compte Twilio, commence par AC
  "TWILIO_AUTH_TOKEN",
  "LIGNE", // numéro de la ligne d'enregistrement, au format +33…
  "MON_NUMERO", // le seul téléphone autorisé à appeler la ligne, au format +33…
  "RESEND_API_KEY",
  "MAIL_DEST", // adresse qui reçoit les enregistrements
  "CLE_APPLI", // clé longue saisie une fois dans l'application
] as const;

export const env = (n: string) => (Netlify.env.get(n) ?? "").trim();
export const manquants = () => REGLAGES.filter((n) => !env(n));

export type Type = "client" | "fournisseur" | "autre";
export type Appel = {
  id: string; // identifiant de l'enregistrement chez Twilio (RE…)
  debut: string; // date ISO
  duree: number; // secondes
  qui: string;
  type: Type;
  objet: string;
  note: string;
  mail: "attente" | "envoye" | "sans-piece" | "echec";
  erreur?: string;
};

// Données gardées en Europe. La même région doit être donnée à chaque accès.
export const magasin = () =>
  getStore({ name: "4trace", region: "eu-central-1", consistency: "strong" });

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

const memes = (a: string, b: string) => {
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
  const attendu = createHmac("sha1", jeton).update(req.url + suite, "utf8").digest("base64");
  return memes(req.headers.get("x-twilio-signature") ?? "", attendu) ? champs : null;
}

export function son(id: string) {
  const compte = env("TWILIO_ACCOUNT_SID");
  return {
    url: `https://api.twilio.com/2010-04-01/Accounts/${compte}/Recordings/${id}`,
    headers: { Authorization: "Basic " + Buffer.from(`${compte}:${env("TWILIO_AUTH_TOKEN")}`).toString("base64") },
  };
}

const NOMS: Record<Type, string> = { client: "Client", fournisseur: "Fournisseur", autre: "Autre" };
const html = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const dureeLisible = (s: number) =>
  s < 60 ? `${s} s` : s < 3600 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")}` : `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}`;

const MAX_PIECE = 18 * 1024 * 1024; // au-delà, beaucoup de messageries refusent le mail

// Envoie l'enregistrement par mail et note le résultat dans la fiche.
export async function envoyer(a: Appel, cleUnique: string): Promise<Appel> {
  try {
    const s = son(a.id);
    let r = await fetch(s.url + ".mp3", { headers: s.headers });
    // Le fichier peut mettre quelques secondes à être prêt.
    for (let i = 0; r.status === 404 && i < 4; i++) {
      await new Promise((ok) => setTimeout(ok, 2000));
      r = await fetch(s.url + ".mp3", { headers: s.headers });
    }
    if (!r.ok) throw new Error(`Enregistrement introuvable chez Twilio (${r.status})`);
    const audio = Buffer.from(await r.arrayBuffer());
    const joint = audio.length <= MAX_PIECE;

    const d = new Date(a.debut);
    const date = d.toLocaleString("fr-FR", { timeZone: "Europe/Paris", dateStyle: "full", timeStyle: "short" });
    const court = d.toLocaleString("fr-FR", { timeZone: "Europe/Paris", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const qui = a.qui || "Interlocuteur non précisé";
    const jour = d.toLocaleString("sv-SE", { timeZone: "Europe/Paris" }).slice(0, 16).replace(" ", "_").replace(":", "h");
    const nomFichier = `${jour}_${(a.qui || "appel").normalize("NFD").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "appel"}.mp3`;
    const lignes: [string, string][] = [
      ["Avec", qui], ["Type", NOMS[a.type]], ["Date", date], ["Durée", dureeLisible(a.duree)],
      ...(a.objet ? [["Objet", a.objet] as [string, string]] : []),
      ...(a.note ? [["Notes", a.note] as [string, string]] : []),
    ];
    const suite = joint ? "L'enregistrement est joint à ce mail." : "L'enregistrement est trop lourd pour un mail. Il s'écoute dans 4TRACE.";

    const m = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json", "Idempotency-Key": cleUnique },
      body: JSON.stringify({
        from: env("MAIL_DE") || "4TRACE <onboarding@resend.dev>",
        to: [env("MAIL_DEST")],
        subject: `${NOMS[a.type]} · ${qui} · ${court}${a.objet ? ` · ${a.objet}` : ""}`,
        text: lignes.map(([k, v]) => `${k} : ${v}`).join("\n") + `\n\n${suite}`,
        html: `<div style="font:16px/1.5 system-ui,sans-serif"><table cellpadding="4">${lignes
          .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td>${html(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table><p>${suite}</p></div>`,
        ...(joint ? { attachments: [{ filename: nomFichier, content: audio.toString("base64") }] } : {}),
      }),
    });
    if (!m.ok) throw new Error(`Le service de mail a refusé l'envoi (${m.status}) : ${(await m.text()).slice(0, 200)}`);
    a = { ...a, mail: joint ? "envoye" : "sans-piece", erreur: undefined };
  } catch (e) {
    console.error("envoi", a.id, e);
    a = { ...a, mail: "echec", erreur: e instanceof Error ? e.message : "Erreur inconnue" };
  }
  // La fiche a pu être modifiée dans l'application pendant l'envoi : seul l'état du mail change ici.
  const actuelle = ((await magasin().get(`appels/${a.id}`, { type: "json" })) as Appel | null) ?? a;
  const b: Appel = { ...actuelle, mail: a.mail, erreur: a.erreur };
  await magasin().setJSON(`appels/${a.id}`, b);
  return b;
}
