// Appel lancé depuis l'application. La personne décroche, appuie sur une touche, puis son correspondant est appelé.
// La touche évite qu'un répondeur décroche à sa place et parle au correspondant.
import type { Config } from "@netlify/functions";
import { deTwilio, dire, magasin, reglages, reponse } from "../../lib/commun.mts";

export default async (req: Request) => {
  const p = await deTwilio(req);
  if (!p) return new Response("Refusé", { status: 403 });
  const q = new URL(req.url).searchParams;
  const id = q.get("id") ?? "";
  const etape = q.get("etape");

  if (etape === "3") {
    if (p.DialCallStatus === "completed") return reponse("<Hangup/>");
    return reponse(dire(p.DialCallStatus === "busy" ? "La ligne est occupée." : p.DialCallStatus === "no-answer" ? "Pas de réponse." : "L'appel n'a pas abouti."));
  }

  const s = /^[0-9a-f-]{36}$/.test(id) ? ((await magasin().get(`sortants/${id}`, { type: "json" })) as { numero: string; qui: string } | null) : null;
  if (!s) return reponse(dire("Cet appel a expiré. Relancez-le depuis l'application."));

  if (etape === "2") {
    const { ligne } = await reglages();
    return reponse(
      `<Dial callerId="${ligne}" timeout="30" record="record-from-answer" recordingStatusCallback="/enregistrement?s=${id}" recordingStatusCallbackEvent="completed" action="/depart?id=${id}&amp;etape=3" method="POST">` +
        `<Number url="/annonce" method="POST">${s.numero}</Number></Dial>`,
    );
  }
  return reponse(
    `<Gather input="dtmf" numDigits="1" timeout="20" finishOnKey="" action="/depart?id=${id}&amp;etape=2" method="POST">` +
      dire(`Appuyez sur une touche pour appeler ${s.qui || "votre correspondant"}.`) +
      `</Gather>` + dire("Appel annulé."),
  );
};

export const config: Config = { path: "/depart", method: "POST" };
