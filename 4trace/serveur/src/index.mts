import { DurableObject } from "cloudflare:workers";
import annonce from "./annonce.mts";
import api from "./api.mts";
import depart from "./depart.mts";
import enregistrement from "./enregistrement.mts";
import piece from "./piece.mts";
import voix from "./voix.mts";

// Le petit stockage de l'application : réglages et fiches d'appels.
export class Magasin extends DurableObject {
  get(cle: string) {
    return this.ctx.storage.get(cle);
  }
  async put(cle: string, valeur: unknown, siNouveau = false) {
    if (siNouveau && (await this.ctx.storage.get(cle)) !== undefined) return false;
    await this.ctx.storage.put(cle, valeur);
    return true;
  }
  async delete(cle: string) {
    await this.ctx.storage.delete(cle);
  }
  async liste(prefix: string) {
    return [...(await this.ctx.storage.list({ prefix }))];
  }
}

const twilio: Record<string, (req: Request, ctx: ExecutionContext) => Promise<Response>> = {
  "/voix": voix, "/depart": depart, "/annonce": annonce, "/enregistrement": enregistrement,
};

export default {
  async fetch(req: Request, _env: unknown, ctx: ExecutionContext): Promise<Response> {
    const { pathname } = new URL(req.url);
    if (pathname.startsWith("/api/")) return api(req);
    if (pathname === "/piece" && req.method === "GET") return piece(req);
    const f = req.method === "POST" && Object.hasOwn(twilio, pathname) ? twilio[pathname] : null;
    return f ? f(req, ctx) : new Response("Serveur de 4TRACE.", { status: pathname === "/" ? 200 : 404 });
  },
};
