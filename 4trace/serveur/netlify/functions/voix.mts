// Ce que la ligne répond quand on l'appelle et qu'on la fusionne avec un appel reçu.
import type { Config } from "@netlify/functions";
import { deTwilio, dire, manquants, reglages, reponse } from "../../lib/commun.mts";

const attente = '<Pause length="60"/>'.repeat(10) + '<Redirect method="POST">/voix?suite=1</Redirect>';

export default async (req: Request) => {
  const p = await deTwilio(req);
  if (!p) return new Response("Refusé", { status: 403 });
  const r = await reglages();
  if (!r.numero || p.From !== r.numero) return reponse("<Reject/>");
  if (new URL(req.url).searchParams.has("suite")) return reponse(attente);
  if (manquants(r).length) return reponse(dire("La ligne n'est pas encore configurée. Rien n'est enregistré.") + "<Hangup/>");
  // L'annonce est dite deux fois, dans l'enregistrement : la seconde rattrape une fusion tardive.
  return reponse(
    dire("Fusionnez les appels.") +
      '<Pause length="6"/>' +
      '<Start><Recording channels="mono" track="both" trim="do-not-trim" recordingStatusCallback="/enregistrement" recordingStatusCallbackEvent="completed"/></Start>' +
      dire("Cet appel est enregistré.") +
      '<Pause length="12"/>' +
      dire("Rappel : cet appel est enregistré.") +
      attente,
  );
};

export const config: Config = { path: "/voix", method: "POST" };
