# Atelier de 4THEWIN

Les fichiers qui servent à fabriquer l'appli publiée sur la branche `main`.

- `mk.sh` reconstruit tout : données, correctifs `patch10` à `patch16` dans l'ordre, puis `build.py` et `buildgh.py`. Les chemins supposent le dossier `/home/claude/ftw`.
- Il faut aussi le dossier `img` de la branche `main`, `npm i` avec `package.json`, et dans `npm/` le paquet `npm-package.json`.
- `invitation.json` n'est pas ici, volontairement : `{"code":"LE CODE SANS TIRET"}`.
- `tests/` : essais automatiques avec Playwright, sur `http://localhost:8199/4thewin/` (`srv.sh`).
