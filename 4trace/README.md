# 4TRACE

Enregistre un appel téléphonique et envoie le son par mail, à mettre sur l'écran d'accueil de l'iPhone.

iOS ne donne le son des appels à aucune application. 4TRACE passe donc par une ligne : pendant l'appel, on appelle la ligne et on fusionne. Elle annonce l'enregistrement, enregistre, puis le mail part dès qu'on raccroche. WhatsApp et FaceTime ne peuvent pas être fusionnés.

- `index.html`, `app.js`, `style.css`, `sw.js` : l'application (GitHub Pages). Changer `V` dans `sw.js` à chaque mise en ligne.
- `serveur/` : la ligne et les mails (Netlify, dossier de base `4trace/serveur`). Aucun secret dans ce dépôt.

## Réglages du serveur

`TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `LIGNE`, `MON_NUMERO` (numéros au format +33…), `RESEND_API_KEY`, `MAIL_DEST`, `CLE_APPLI` (16 caractères ou plus). Facultatifs : `MAIL_DE`, `ORIGINE_APPLI`.

Chez Twilio, le numéro appelle en POST `https://<serveur>/voix`. Seul `MON_NUMERO` peut utiliser la ligne.

Polices : Gabarito et Nunito Sans, licence SIL OFL 1.1.
