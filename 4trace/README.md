# 4TRACE

Enregistre un appel téléphonique et envoie le son par mail, à mettre sur l'écran d'accueil de l'iPhone.

iOS ne donne le son des appels à aucune application. 4TRACE passe donc par une ligne téléphonique (Twilio).

- **J'appelle** : la ligne appelle la personne, puis son correspondant, annonce l'enregistrement et relie les deux.
- **On m'appelle** : pendant l'appel, on appelle la ligne et on fusionne. L'opérateur doit le permettre.

Le mail part dès qu'on raccroche. WhatsApp et FaceTime ne passent pas par la ligne.

- `index.html`, `app.js`, `style.css`, `sw.js` : l'application (GitHub Pages). Changer `V` dans `sw.js` à chaque mise en ligne.
- `serveur/` : la ligne et les mails (Netlify). Aucun secret dans ce dépôt.

## Réglages

Dans Netlify : `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `RESEND_API_KEY`, `CLE_APPLI` (16 caractères ou plus). Facultatifs : `MAIL_DE`, `ORIGINE_APPLI`. Republier le serveur après chaque changement.

Dans l'application, une seule fois : la clé, l'adresse mail, le numéro de téléphone et le nom annoncé. Le numéro Twilio est trouvé et branché tout seul.

Le compte Twilio doit être payant (l'essai gratuit ne permet pas d'enregistrer) et autorisé à appeler la France.

Polices : Gabarito et Nunito Sans, licence SIL OFL 1.1.
