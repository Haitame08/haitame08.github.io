# 4PHASES

Suivi du cycle et des hormones, en français, à mettre sur l'écran d'accueil du téléphone. Les données restent sur le téléphone.

L'application s'adapte à la situation de chaque personne : cycle naturel, irrégulier ou SOPK, premières règles, pilule, patch ou anneau, progestatif, arrêt de contraception, grossesse, après un accouchement, périménopause, ménopause.

- `moteur.js` : tous les calculs, sans affichage (cycles, prévisions, ovulation, habitudes, points à surveiller).
- `fiches.js` : les fiches d'information et leurs sources.
- `blocs.js` : les blocs de chaque page. Une entrée dans `BL` ajoute un bloc ; `DISP` règle ce qui s'affiche par défaut selon la situation.
- `app.js` : l'interface, les profils, le code, la sauvegarde chiffrée.
- `sw.js` : fonctionnement hors réseau. Changer `V` à chaque mise en ligne.
- `rappels/` : les agendas « prendre des nouvelles », créés par `node outils/rappels.js` à partir de `outils/messages.js`.
- Aucun service payant : des fichiers statiques et le code source. Seul envoi : un compte anonyme (GoatCounter, open source), une fois à l'installation puis une fois par mois, désactivable dans les réglages. Ni prénom, ni note, ni situation.
- Accès sur invitation : le dépôt ne contient que l'empreinte du code.
- Polices : Gabarito et Nunito Sans, licence SIL OFL 1.1.

4PHASES n'est ni une contraception, ni un diagnostic.
