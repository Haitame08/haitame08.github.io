// Ce que l'application demande au serveur. Tout passe par la clé.
import type { Config } from "@netlify/functions";
import { randomUUID } from "node:crypto";
import { type Appel, cleValide, envoyer, env, fiche, idValide, magasin, manquants, numero, poster, reglages, trouverLigne, twilio } from "../../lib/commun.mts";

async function traiter(req: Request): Promise<Response> {
  if (!cleValide(req)) return Response.json({ erreur: "Clé refusée" }, { status: 401 });
  const [, , quoi, id, action] = new URL(req.url).pathname.split("/");
  const m = magasin();
  const corps = async () => {
    const o = await req.json().catch(() => null);
    return o && typeof o === "object" && !Array.isArray(o) ? (o as Record<string, unknown>) : {};
  };

  const non = (erreur: string, status = 400) => Response.json({ erreur }, { status });
  const origine = new URL(req.url).origin.replace(/^http:/, "https:");
  const etat = async () => {
    const r = await reglages();
    return Response.json({ ...r, manquants: manquants(r) });
  };

  if (quoi === "etat" && req.method === "GET") return etat();

  // Cherche le numéro chez Twilio : au branchement, ou après un changement de numéro.
  if (quoi === "ligne" && req.method === "POST") {
    try {
      await m.setJSON("reglages", { ...(await reglages()), ligne: await trouverLigne(origine) });
    } catch (e) {
      return non((e as Error).message, 502);
    }
    return etat();
  }

  if (quoi === "reglages" && req.method === "PUT") {
    const c = await corps();
    const n = numero(c.numero);
    const mail = String(c.mail ?? "").trim();
    if (!n) return non("Ton numéro de téléphone n'est pas valide.");
    if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(mail) || mail.length > 200) return non("L'adresse mail n'est pas valide.");
    await m.setJSON("reglages", { ...(await reglages()), numero: n, mail, nom: fiche({ qui: c.nom }).qui });
    return etat();
  }

  if (quoi === "essai-mail" && req.method === "POST") {
    const { mail } = await reglages();
    if (!mail) return non("Règle d'abord ton adresse mail.");
    try {
      await poster(mail, `4trace-essai-${Date.now()}`, { subject: "4TRACE · Mail d'essai", text: "Ça marche. Tes enregistrements arriveront à cette adresse." });
    } catch (e) {
      return non((e as Error).message, 502);
    }
    return Response.json({ ok: true });
  }

  // Appel lancé depuis l'application : la ligne appelle d'abord la personne, puis son correspondant.
  if (quoi === "appeler" && req.method === "POST") {
    const c = await corps();
    const r = await reglages();
    const manque = manquants(r);
    if (manque.length) return non(`Il manque : ${manque.join(", ")}.`);
    const n = numero(c.numero);
    if (!n) return non("Ce numéro n'est pas valide.");
    if (n === r.numero) return non("C'est ton propre numéro.");
    const id = randomUUID();
    await m.setJSON(`sortants/${id}`, { ...fiche(c), numero: n, le: Date.now() });
    const a = await twilio("/Calls.json", { champs: { To: r.numero, From: r.ligne, Url: `${origine}/depart?id=${id}`, Method: "POST", Timeout: "25" } });
    if (!a.ok) {
      await m.delete(`sortants/${id}`);
      const e = (await a.json().catch(() => ({}))) as { code?: number; message?: string };
      console.error("appel", a.status, e.code, e.message);
      if (e.code === 21215) return non("Twilio n'est pas autorisé à appeler ce pays. Coche la France dans Voice > Geographic permissions.", 502);
      return non(`Twilio a refusé l'appel : ${e.message ?? a.status}`, 502);
    }
    return Response.json({ ok: true });
  }

  if (quoi === "prochain" && req.method === "PUT") {
    await m.setJSON("prochain", { ...fiche(await corps()), le: Date.now() });
    return Response.json({ ok: true });
  }

  if (quoi === "appels" && !id && req.method === "GET") {
    const { blobs } = await m.list({ prefix: "appels/" });
    const tous = (await Promise.all(blobs.map((b) => m.get(b.key, { type: "json" })))).filter(Boolean) as Appel[];
    return Response.json(tous.sort((a, b) => b.debut.localeCompare(a.debut)));
  }

  if (quoi === "appels" && idValide(id)) {
    const a = (await m.get(`appels/${id}`, { type: "json" })) as Appel | null;
    if (!a) return Response.json({ erreur: "Appel introuvable" }, { status: 404 });

    if (!action && req.method === "PATCH") {
      const b = { ...a, ...fiche({ ...a, ...(await corps()) }) };
      await m.setJSON(`appels/${id}`, b);
      return Response.json(b);
    }
    if (action === "mail" && req.method === "POST") return Response.json(await envoyer(a, `4trace-${id}-${Date.now()}`));
    if (action === "son" && req.method === "GET") {
      const r = await twilio(`/Recordings/${id}.mp3`);
      if (!r.ok) return Response.json({ erreur: "Enregistrement introuvable" }, { status: 502 });
      return new Response(r.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, no-store" } });
    }
    if (!action && req.method === "DELETE") {
      const r = await twilio(`/Recordings/${id}.json`, { method: "DELETE" });
      // La fiche ne part que si le son est vraiment effacé.
      if (!r.ok && r.status !== 404) return Response.json({ erreur: "Twilio n'a pas effacé l'enregistrement" }, { status: 502 });
      await m.delete(`appels/${id}`);
      return Response.json({ ok: true });
    }
  }
  return Response.json({ erreur: "Demande inconnue" }, { status: 404 });
}

// L'application est servie par GitHub Pages, donc depuis une autre adresse que ce serveur.
export default async (req: Request) => {
  const r = req.method === "OPTIONS" ? new Response(null, { status: 204 }) : await traiter(req);
  r.headers.set("Access-Control-Allow-Origin", env("ORIGINE_APPLI") || "https://haitame08.github.io");
  r.headers.set("Access-Control-Allow-Headers", "authorization, content-type");
  r.headers.set("Access-Control-Allow-Methods", "GET, PUT, PATCH, POST, DELETE");
  r.headers.set("Access-Control-Max-Age", "86400");
  r.headers.set("Vary", "Origin");
  return r;
};

export const config: Config = {
  path: "/api/*",
  rateLimit: { windowSize: 60, windowLimit: 120, aggregateBy: ["ip", "domain"] },
};
