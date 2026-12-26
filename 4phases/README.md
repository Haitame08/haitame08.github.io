# 4PHASES

Suivi du cycle et des hormones, en français, à mettre sur l'écran d'accueil du téléphone. Les données restent sur le téléphone.

L'application s'adapte à la situation de chaque personne : cycle naturel, irrégulier ou SOPK, premières règles, pilule, patch ou anneau, progestatif, arrêt de contraception, grossesse, après un accouchement, périménopause, ménopause.

- `moteur.js` : tous les calculs, sans affichage (cycles, prévisions, ovulation, habitudes, points à surveiller).
- `fiches.js` : les fiches d'information et leurs sources.
- `app.js` : l'interface, les profils, le code, la sauvegarde chiffrée.
- `sw.js` : fonctionnement hors réseau. Changer `V` à chaque mise en ligne.
- `messages.js` : les messages « prendre des nouvelles », écrits par le téléphone lui-même.
- `serveur/worker.js` : l'envoi des rappels (Cloudflare Worker et base D1). Il connaît l'adresse technique du téléphone, l'heure choisie et le dernier jour noté, jamais de prénom ni de note.
- Accès sur invitation : le dépôt ne contient que l'empreinte du code.
- Polices : Gabarito et Nunito Sans, licence SIL OFL 1.1.

4PHASES n'est ni une contraception, ni un diagnostic.
