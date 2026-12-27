# 4TRACE

Enregistre un appel et l'envoie par mail. Gratuit, sans serveur ni abonnement. À mettre sur l'écran d'accueil de l'iPhone.

- **Par une ligne** : pendant un appel normal, on appelle une ligne fixe et on fusionne. Son répondeur (celui d'une Freebox, par exemple) enregistre et envoie le son par mail.
- **Par lien** : on envoie un lien, la personne accepte l'enregistrement dans son navigateur, et l'appel passe par internet, chiffré, de téléphone à téléphone.
- **2 téléphones** : le deuxième, posé à côté du premier en haut-parleur, annonce l'enregistrement à voix haute, enregistre et envoie le mail. Marche avec tous les appels, WhatsApp et FaceTime compris.

iOS ne donne le son des appels à aucune application : sans ligne à fusionner, un appel normal ne peut pas être enregistré sur le même iPhone.

- `app.js` : l'interface. `appel.js` : la liaison. `son.js` : l'enregistrement, la sauvegarde sur le téléphone et le mail.
- `sw.js` : fonctionnement hors réseau. Changer `V` à chaque mise en ligne.
- Mails : un script Google Apps Script posé dans le compte de la personne, à copier depuis les réglages. Sans lui, l'enregistrement s'envoie avec le menu de partage.
- Mise en relation et relais : serveurs publics de [PeerJS](https://github.com/peers/peerjs), licence MIT.
- Polices : Gabarito et Nunito Sans, licence SIL OFL 1.1.
