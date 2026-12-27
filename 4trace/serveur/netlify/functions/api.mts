// Ce que l'application demande au serveur. Tout passe par la clé.
import type { Config } from "@netlify/functions";
import { type Appel, cleValide, env, envoyer, fiche, idValide, magasin, manquants, son } from "../../lib/commun.mts";

async function traiter(req: Request): Promise<Response> {
  if (!cleValide(req)) return Response.json({ erreur: "Clé refusée" }, { status: 401 });
  const [, , quoi, id, action] = new URL(req.url).pathname.split("/");
  const m = magasin();
  const corps = async () => {
    const o = await req.json().catch(() => null);
    return o && typeof o === "object" && !Array.isArray(o) ? (o as Record<string, unknown>) : {};
  };

  if (quoi === "etat" && req.method === "GET")
    return Response.json({ ligne: env("LIGNE"), mail: env("MAIL_DEST"), manquants: manquants() });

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
      const s = son(id);
      const r = await fetch(s.url + ".mp3", { headers: s.headers });
      if (!r.ok) return Response.json({ erreur: "Enregistrement introuvable" }, { status: 502 });
      return new Response(r.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, no-store" } });
    }
    if (!action && req.method === "DELETE") {
      const s = son(id);
      const r = await fetch(s.url + ".json", { method: "DELETE", headers: s.headers });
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
