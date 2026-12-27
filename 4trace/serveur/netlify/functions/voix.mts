// Ce que la ligne répond quand on l'appelle et qu'on la fusionne avec son appel en cours.
import type { Config } from "@netlify/functions";
import { deTwilio, env, manquants } from "../../lib/commun.mts";

const xml = (corps: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?><Response>${corps}</Response>`, { headers: { "Content-Type": "text/xml; charset=utf-8" } });
const dire = (t: string) => `<Say language="fr-FR">${t}</Say>`;
const attente = '<Pause length="60"/>'.repeat(10) + '<Redirect method="POST">/voix?suite=1</Redirect>';

export default async (req: Request) => {
  const p = await deTwilio(req);
  if (!p) return new Response("Refusé", { status: 403 });
  if (p.From !== env("MON_NUMERO")) return xml("<Reject/>");
  if (new URL(req.url).searchParams.has("suite")) return xml(attente);
  if (manquants().length) return xml(dire("La ligne n'est pas encore configurée. Rien n'est enregistré.") + "<Hangup/>");
  // L'annonce est dite deux fois, dans l'enregistrement : la seconde rattrape une fusion tardive.
  return xml(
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
