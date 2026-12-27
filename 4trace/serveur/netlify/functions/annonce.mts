// Dit au correspondant, quand il décroche et avant toute conversation.
import type { Config } from "@netlify/functions";
import { deTwilio, dire, reglages, reponse } from "../../lib/commun.mts";

export default async (req: Request) => {
  if (!(await deTwilio(req))) return new Response("Refusé", { status: 403 });
  const { nom } = await reglages();
  return reponse(dire(`Bonjour. ${nom ? `Appel de ${nom}. ` : ""}Cet appel est enregistré. Si vous n'êtes pas d'accord, raccrochez.`));
};

export const config: Config = { path: "/annonce", method: "POST" };
