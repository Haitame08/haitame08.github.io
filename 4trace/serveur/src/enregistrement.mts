// Twilio prévient ici que l'enregistrement est terminé : on crée la fiche et on envoie le mail.
import { type Appel, deTwilio, envoyer, fiche, idValide, magasin } from "./commun.mts";

export default async (req: Request, context: ExecutionContext) => {
  const p = await deTwilio(req);
  if (!p) return new Response("Refusé", { status: 403 });
  if (p.RecordingStatus !== "completed" || !idValide(p.RecordingSid)) return new Response(null, { status: 204 });

  const m = magasin();
  const duree = Math.max(0, Math.round(Number(p.RecordingDuration) || 0));
  const debut = new Date(p.RecordingStartTime || Date.now() - duree * 1000);
  const t0 = Number.isNaN(debut.getTime()) ? Date.now() - duree * 1000 : debut.getTime();

  // Appel lancé depuis l'application : sa fiche est connue. Sinon, celle annoncée juste avant (15 minutes au plus).
  type Fiche = Record<string, unknown> & { le: number; numero?: string };
  const sortant = new URL(req.url).searchParams.get("s");
  const cle = sortant && /^[0-9a-f-]{36}$/.test(sortant) ? `sortants/${sortant}` : "prochain";
  const f = await m.get<Fiche>(cle);
  const bon = f && (cle !== "prochain" || (f.le <= t0 + 60_000 && t0 - f.le < 15 * 60_000));

  const a: Appel = { id: p.RecordingSid, debut: new Date(t0).toISOString(), duree, ...fiche(bon ? f : {}), ...(bon && f.numero ? { numero: f.numero } : {}), mail: "attente" };
  if (!(await m.put(`appels/${a.id}`, a, true))) return new Response(null, { status: 204 }); // déjà traité
  if (bon) await m.delete(cle);

  context.waitUntil(envoyer(a, `4trace-${a.id}`, new URL(req.url).origin));
  return new Response(null, { status: 204 });
};
