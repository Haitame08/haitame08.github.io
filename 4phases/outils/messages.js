'use strict';
/* Messages « prendre des nouvelles », mis dans l'agenda du téléphone.
   Rien sur la santé : l'écran verrouillé est visible par tout le monde. */
const MSG={
 matin:[['Bonjour, bien dormi ?','Dis-moi comment tu te sens ce matin.'],['Comment démarre ta journée ?','Humeur, énergie : trente secondes suffisent.'],['Un petit point du matin ?','Note comment tu te sens au réveil.']],
 jour:[['Comment se passe ta journée ?','Fais une petite pause et note comment tu te sens.'],['Et toi, comment ça va ?','Un mot, une humeur, et c’est noté.'],['On fait le point ?','Humeur, énergie, symptômes : dis-moi tout.']],
 soir:[['Comment s’est passée ta journée ?','Humeur, énergie, symptômes : note-la en un instant.'],['Et toi, comment ça va ce soir ?','Un mot, une humeur, et c’est noté.'],['On fait le point avant de dormir ?','Trente secondes pour ta journée.'],['Ta journée en trois touches','Comment te sens-tu ce soir ?'],['Un moment pour toi','Raconte ta journée, même en deux mots.']],
 nouvelles:[['On prend de tes nouvelles','Ça fait quelques jours. Comment vas-tu ?'],['Tout va bien ?','Reviens quand tu veux : un petit mot suffit pour reprendre.'],['Comment vas-tu en ce moment ?','Note ta journée, sans rattraper les autres.']]};
if(typeof module!=='undefined')module.exports={MSG};
