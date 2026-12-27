// Lien temporaire et signé, que le service de mail suit pour joindre le son.
import { idValide, signerPiece, memes, twilio } from "./commun.mts";

export default async (req: Request) => {
  const q = new URL(req.url).searchParams;
  const id = q.get("id");
  const fin = Number(q.get("fin"));
  if (!idValide(id) || !(fin > Date.now()) || !memes(q.get("s") ?? "", signerPiece(id, fin))) return new Response("Refusé", { status: 403 });
  const r = await twilio(`/Recordings/${id}.mp3`);
  if (!r.ok) return new Response("Introuvable", { status: 502 });
  return new Response(r.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
};
