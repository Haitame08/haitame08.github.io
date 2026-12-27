// Twilio prévient ici que l'enregistrement est terminé : on crée la fiche et on envoie le mail.
import type { Config, Context } from "@netlify/functions";
import { type Appel, deTwilio, envoyer, fiche, idValide, magasin } from "../../lib/commun.mts";

export default async (req: Request, context: Context) => {
  const p = await deTwilio(req);
  if (!p) return new Response("Refusé", { status: 403 });
  if (p.RecordingStatus !== "completed" || !idValide(p.RecordingSid)) return new Response(null, { status: 204 });

  const m = magasin();
  const duree = Math.max(0, Math.round(Number(p.RecordingDuration) || 0));
  const debut = new Date(p.RecordingStartTime || Date.now() - duree * 1000);
  const t0 = Number.isNaN(debut.getTime()) ? Date.now() - duree * 1000 : debut.getTime();

  // La personne annoncée dans l'application juste avant l'appel (15 minutes au plus).
  const prochain = (await m.get("prochain", { type: "json" })) as (Record<string, unknown> & { le: number }) | null;
  const bon = prochain && prochain.le <= t0 + 60_000 && t0 - prochain.le < 15 * 60_000;

  const a: Appel = { id: p.RecordingSid, debut: new Date(t0).toISOString(), duree, ...fiche(bon ? prochain : {}), mail: "attente" };
  const { modified } = await m.setJSON(`appels/${a.id}`, a, { onlyIfNew: true });
  if (!modified) return new Response(null, { status: 204 }); // déjà traité
  if (bon) await m.delete("prochain");

  context.waitUntil(envoyer(a, `4trace-${a.id}`));
  return new Response(null, { status: 204 });
};

export const config: Config = { path: "/enregistrement", method: "POST" };
