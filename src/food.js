// catégorie, puis nom|kcal|prot|gluc|lip pour 100 g|portion g|nom de la portion
const FOODR=`
#Viandes
Blanc de poulet cuit|160|30|0|4|150|1 filet
Cuisse de poulet sans peau|185|26|0|9|120|1 cuisse
Cuisse de poulet avec peau|230|24|0|15|140|1 cuisse
Haut de cuisse de poulet|200|24|0|11.5|100|1 pièce
Aiguillettes de poulet|150|30|0|3|130|4 pièces
Escalope de dinde cuite|145|30|0|2.5|130|1 escalope
Rôti de dinde|140|28|1|2.5|100|2 tranches
Émincé de poulet kebab|190|24|3|9|120|1 portion
Nuggets de poulet|265|15|17|15|100|5 pièces
Cordon bleu|235|13|14|14|100|1 pièce
Magret de canard cuit|205|27|0|11|150|1 demi
Confit de canard|290|25|0|21|150|1 cuisse
Steak haché 5 % cuit|155|26|0|5.5|100|1 steak
Steak haché 10 % cuit|195|25|0|10.5|100|1 steak
Steak haché 15 % cuit|235|24|0|15|100|1 steak
Bavette cuite|190|27|0|9|150|1 pièce
Rumsteck cuit|165|29|0|5.5|150|1 pièce
Entrecôte cuite|245|25|0|16|200|1 pièce
Faux-filet cuit|200|27|0|10|180|1 pièce
Filet de bœuf cuit|175|28|0|7|150|1 pavé
Onglet cuit|185|27|0|8.5|150|1 pièce
Rosbif|140|27|0|3.5|100|3 tranches
Bœuf bourguignon viande seule|215|31|0|10|150|1 portion
Joue de bœuf braisée|205|32|0|8.5|150|1 portion
Viande des Grisons|180|38|0.5|3|40|4 tranches
Foie de veau cuit|165|24|4|5.5|120|1 tranche
Foie de volaille cuit|155|25|1|5.5|100|1 portion
Escalope de veau cuite|155|31|0|3.5|130|1 escalope
Filet mignon de porc cuit|155|28|0|5|130|1 portion
Côte de porc cuite|220|27|0|12.5|140|1 côte
Rôti de porc cuit|175|29|0|6.5|120|2 tranches
Échine de porc cuite|270|25|0|19|140|1 tranche
Gigot d’agneau cuit|200|27|0|10|130|2 tranches
Côte d’agneau cuite|255|25|0|17|80|1 côte
Agneau haché cuit|260|23|0|19|100|1 portion
Lapin cuit|170|29|0|6|130|1 portion
Merguez cuite|290|16|2|24|60|1 merguez
Chipolata cuite|290|16|1.5|24.5|60|1 chipolata
Saucisse de Toulouse|285|17|1|24|120|1 saucisse
Saucisse de volaille|215|15|3|16|50|1 saucisse
Saucisse knack|280|13|2|24.5|35|1 saucisse
Jambon blanc|115|21|1|3|40|1 tranche
Jambon de dinde|105|21|1|2|40|1 tranche
Jambon de poulet|105|21|1|2|40|1 tranche
Jambon cru|230|27|0.5|13|30|2 tranches
Bacon cuit|155|24|1|6|30|3 tranches
Lardons cuits|290|19|1|23.5|50|1 portion
Saucisson sec|415|26|2|34|30|5 tranches
Chorizo|430|22|3|37|30|5 tranches
Pâté de campagne|320|15|3|27.5|40|1 tranche
Blanc de poulet cru|110|23.5|0|1.6|180|1 filet
Escalope de dinde crue|108|24|0|1.3|150|1 escalope
Haut de cuisse de poulet cru|145|19|0|7.6|130|1 pièce
Steak haché 5 % cru|125|21|0|4.8|125|1 steak
Rumsteck cru|125|22|0|4|170|1 pièce
Bœuf en lanières cru|130|21.5|0|4.8|150|1 portion
Filet mignon de porc cru|120|21.5|0|3.7|150|1 portion
#Poissons et fruits de mer
Crevettes crues décortiquées|80|18|0.3|0.7|130|1 portion
Thon frais cru|135|25|0|3.8|160|1 pavé
Colin d’Alaska cuit|85|19|0|0.9|130|1 filet
Colin d’Alaska cru|75|17|0|0.7|150|1 filet
Colin d’Alaska pané|205|12.5|18|9|100|1 filet
Bâtonnets de poisson pané|215|12.5|19|9.5|90|3 bâtonnets
Cabillaud cuit|95|22|0|0.8|150|1 filet
Cabillaud cru|78|18|0|0.7|180|1 pavé
Merlu cuit|95|20|0|1.6|150|1 filet
Lieu noir cuit|100|22|0|1.1|150|1 filet
Merlan cuit|95|21.5|0|0.9|130|1 filet
Églefin cuit|95|21.5|0|0.8|140|1 filet
Sole cuite|90|19|0|1.4|130|1 filet
Limande cuite|90|19|0|1.4|130|1 filet
Plie cuite|95|19|0|2|130|1 filet
Bar cuit|150|24|0|6|150|1 filet
Dorade cuite|145|23|0|6|150|1 filet
Lotte cuite|90|20.5|0|0.8|150|1 médaillon
Flétan cuit|125|22|0|4|150|1 pavé
Tilapia cuit|125|26|0|2.5|130|1 filet
Panga cuit|90|17|0|2.4|130|1 filet
Perche du Nil cuite|105|23|0|1.4|140|1 filet
Saumon cuit|205|22|0|13|130|1 pavé
Saumon cru|200|20|0|13.5|130|1 pavé
Saumon fumé|180|23|0.5|9.5|50|2 tranches
Truite cuite|160|22|0|8|130|1 filet
Truite fumée|145|23|0.5|5.5|50|2 tranches
Thon frais cuit|155|29|0|4.3|140|1 pavé
Thon en boîte|115|26|0|1|100|1 boîte
Thon à l’huile égoutté|195|26|0|10|100|1 boîte
Espadon cuit|170|24|0|8|140|1 pavé
Maquereau cuit|240|22|0|17|120|1 filet
Maquereau en boîte moutarde|195|14|3|14|110|1 boîte
Sardines à l’huile|210|25|0|12|85|1 boîte
Sardines fraîches grillées|190|25|0|10|100|3 sardines
Hareng fumé|215|22|0|14|80|1 filet
Anchois à l’huile|195|25|0|10.5|15|4 filets
Raie cuite|95|21.5|0|0.9|150|1 aile
Rouget cuit|145|23|0|6|120|2 filets
Crevettes cuites|95|21|0.5|1|100|1 portion
Gambas grillées|105|23|0.5|1.2|120|6 gambas
Noix de Saint-Jacques cuites|105|21|3|1|100|5 noix
Moules cuites|120|19|4|3|150|1 portion
Huîtres|70|9|4|2|90|6 huîtres
Calamars cuits|100|19|2.5|1.5|120|1 portion
Calamars à la romaine|225|12|19|11|100|1 portion
Poulpe cuit|130|25|3|1.7|120|1 portion
Crabe|90|18.5|0.5|1.4|100|1 portion
Surimi|105|8|13|2.3|68|4 bâtonnets
#Œufs
Œuf entier|140|12.5|0.7|10|55|1 œuf
Blanc d’œuf|48|10.5|0.7|0.2|33|1 blanc
Blanc d’œuf liquide|48|10.5|0.7|0.2|150|1 verre
Jaune d’œuf|320|16|1|28|18|1 jaune
Œuf au plat|190|13.5|0.7|15|60|1 œuf
Œufs brouillés|160|11|1.5|12.5|120|2 œufs
Omelette nature|170|12|1|13|130|2 œufs
#Protéines en poudre et végétales
Whey|390|78|7|6|30|1 dose
Whey isolate|370|86|3|1.5|30|1 dose
Clear whey|350|84|3|0.5|25|1 dose
Caséine|370|78|6|2.5|30|1 dose
Protéine végétale en poudre|380|75|6|6|30|1 dose
Gainer|385|25|66|3|100|1 dose
Protéine de bœuf en poudre|370|88|2|1|30|1 dose
Collagène en poudre|360|90|0|0|15|1 dose
Boisson protéinée prête à boire|60|10|4.5|0.5|330|1 bouteille
Tofu nature|125|13|2|7.5|125|1 bloc
Tofu fumé|160|16|2|9.5|100|1 demi-bloc
Tempeh|190|19|8|10|100|1 portion
Seitan|140|26|4|2|100|1 portion
Protéines de soja texturées sèches|345|50|20|3|40|1 portion
Steak végétal|190|16|9|9|90|1 steak
Edamame|125|11|8|5.5|100|1 portion
#Produits laitiers
Skyr nature|60|10.5|4|0.2|150|1 pot
Skyr aux fruits|75|9|9|0.2|150|1 pot
Fromage blanc 0 %|48|7.8|4|0.2|200|1 bol
Fromage blanc 3 %|75|7.5|4|3|200|1 bol
Petit-suisse nature|115|9|4|7|60|1 pot
Yaourt nature|60|4|5|2.8|125|1 pot
Yaourt nature 0 %|42|4.5|5.5|0.1|125|1 pot
Yaourt grec|115|4|4|9|150|1 pot
Yaourt aux fruits|95|3.5|15|2.5|125|1 pot
Yaourt à boire|75|3|12.5|1.5|180|1 bouteille
Crème dessert protéinée|85|10|8|1.5|200|1 pot
Crème dessert chocolat|130|3.5|20|4|100|1 pot
Riz au lait|125|3.3|21|3|115|1 pot
Lait écrémé|34|3.4|4.9|0.1|250|1 verre
Lait demi-écrémé|46|3.3|4.8|1.5|250|1 verre
Lait entier|64|3.2|4.7|3.6|250|1 verre
Lait en poudre écrémé|360|35|52|1|25|1 portion
Boisson au soja|40|3.5|2|2|250|1 verre
Boisson à l’amande sans sucre|15|0.5|0.3|1.2|250|1 verre
Boisson à l’avoine|45|0.8|7.5|1.2|250|1 verre
Boisson au riz|50|0.3|10.5|1|250|1 verre
Cottage cheese|100|12|3|4.5|100|1 portion
Ricotta|150|9|3.5|11|60|1 portion
Mozzarella|250|18|1|19|125|1 boule
Mozzarella allégée|165|19|1.5|9|125|1 boule
Burrata|280|12|2|25|125|1 boule
Feta|280|16|1|23.5|40|1 portion
Emmental|375|28|0.5|29|30|1 portion
Comté|415|27|0.5|34|30|1 portion
Gruyère|410|29|0.5|32|30|1 portion
Parmesan|395|33|3|28|15|1 c. à soupe
Gouda|355|24|1|28.5|30|1 portion
Cheddar|405|24|1|34|30|1 tranche
Raclette|355|23|1|29|30|1 tranche
Reblochon|325|20|0.5|27|30|1 part
Camembert|280|20|0.5|22|30|1 part
Brie|330|18|0.5|28|30|1 part
Roquefort|365|19|1|32|30|1 part
Chèvre en bûche|290|18|1.5|24|30|2 rondelles
Fromage fondu à tartiner|230|9|6|19|20|1 portion
Fromage frais type Philadelphia|230|6|4|21.5|30|1 portion
Halloumi|320|22|2|25|60|2 tranches
Crème fraîche 15 %|165|2.8|4|15|30|1 c. à soupe
Crème fraîche 30 %|295|2.3|3|30.5|30|1 c. à soupe
Crème liquide 4 %|75|3.5|6|4|100|1 portion
#Riz, pâtes et féculents
Crème de riz en poudre|365|7|80|1|50|1 dose
Crème de riz cuite à l’eau|75|1.4|16.5|0.2|300|1 bol
Farine de riz|360|7|79|1|50|1 portion
Riz blanc cuit|130|2.7|28|0.3|200|1 assiette
Riz blanc cru|355|7.5|78|0.8|75|1 portion
Riz basmati cuit|130|3|28|0.4|200|1 assiette
Riz basmati cru|350|8.5|77|0.8|75|1 portion
Riz thaï cuit|130|2.6|28.5|0.3|200|1 assiette
Riz complet cuit|125|2.8|25|1|200|1 assiette
Riz complet cru|355|7.5|74|2.8|75|1 portion
Riz rouge cuit|120|2.8|24|1|200|1 assiette
Riz sauvage cuit|105|4|21|0.4|180|1 assiette
Riz à sushi cuit|145|2.5|32|0.3|150|1 portion
Riz micro-ondable en sachet|160|3.3|31|2.2|125|1 demi-sachet
Vermicelles de riz cuits|110|1.8|24.5|0.2|180|1 assiette
Pâtes cuites|145|5|29|0.7|220|1 assiette
Pâtes crues|355|12|72|1.5|80|1 portion
Pâtes complètes cuites|140|5.5|26|1|220|1 assiette
Pâtes complètes crues|345|13|65|2.5|80|1 portion
Pâtes de lentilles cuites|145|12|21|1|180|1 assiette
Pâtes de pois chiches cuites|150|9|22|2.3|180|1 assiette
Nouilles chinoises cuites|135|4.5|25|1.5|200|1 assiette
Nouilles soba cuites|100|5|21|0.1|200|1 assiette
Nouilles konjac|10|0.2|0.5|0.1|200|1 sachet
Gnocchis|160|4|34|0.5|200|1 assiette
Ravioles au fromage cuites|190|8|25|6|200|1 assiette
Semoule cuite|135|4.5|27|0.7|200|1 assiette
Semoule crue|350|12.5|71|1.2|70|1 portion
Boulgour cuit|110|3.5|21|0.5|180|1 assiette
Quinoa cuit|130|4.5|22|2|180|1 assiette
Quinoa cru|365|14|60|6|70|1 portion
Blé cuit type Ebly|140|5|27.5|0.8|180|1 assiette
Épeautre cuit|130|5.5|24|0.9|180|1 assiette
Orge perlé cuit|120|2.5|26|0.4|180|1 assiette
Millet cuit|120|3.5|23.5|1|180|1 assiette
Sarrasin cuit|100|3.4|19|0.8|180|1 assiette
Polenta cuite|70|1.6|15|0.3|200|1 assiette
Tapioca sec|350|0.3|86|0.1|30|1 portion
Maïzena|350|0.4|86|0.1|15|1 c. à soupe
Farine de blé|350|10|73|1|50|1 portion
Farine d’avoine|380|13|62|7|50|1 dose
Pommes de terre vapeur|80|2|17|0.1|200|2 moyennes
Pommes de terre au four|95|2.5|20|0.2|200|2 moyennes
Pommes de terre sautées|145|2.5|21|5|200|1 assiette
Purée de pommes de terre|100|2|14|3.8|200|1 assiette
Patate douce cuite|80|1.6|18|0.1|200|1 moyenne
Manioc cuit|150|1.2|35|0.3|150|1 portion
Igname cuite|115|1.5|26|0.2|150|1 portion
Banane plantain cuite|120|1|28.5|0.2|150|1 portion
Frites|290|3.5|37|14|150|1 portion
Frites au four|180|3|28|5.5|150|1 portion
Potatoes|190|3|27|7|150|1 portion
Chips|540|6|50|34|30|1 petit sachet
Pommes de terre crues|78|2|17|0.1|250|2 moyennes
Patate douce crue|84|1.6|18.5|0.1|250|1 moyenne
Boulgour cru|350|11.5|69|1.6|70|1 portion
Blé cru type Ebly|350|12|71|1.8|70|1 portion
Vermicelles de riz crus|355|7|80|0.6|60|1 portion
Nouilles chinoises crues|350|12|70|2|70|1 nid
#Pain et petit-déjeuner
Flocons d’avoine|370|13|59|7|60|1 bol
Son d’avoine|350|17|49|7|30|3 c. à soupe
Flocons de riz|360|7|80|0.8|50|1 bol
Flocons de sarrasin|355|12|70|2.5|50|1 bol
Porridge à l’eau|70|2.5|11.5|1.3|300|1 bol
Muesli|370|10|62|8|50|1 bol
Granola|450|9|62|17.5|50|1 bol
Corn flakes|375|7|84|0.9|40|1 bol
Riz soufflé|380|6|86|1|30|1 bol
Céréales au chocolat|385|7.5|78|3.5|40|1 bol
Céréales riches en protéines|380|22|56|6|50|1 bol
Baguette|280|9|56|1.5|60|1 morceau
Baguette tradition|270|8.5|55|1|60|1 morceau
Pain complet|245|9|43|2.5|40|1 tranche
Pain de campagne|255|8.5|51|1.3|40|1 tranche
Pain aux céréales|275|10|46|4.5|40|1 tranche
Pain de seigle|230|7|45|1.5|40|1 tranche
Pain de mie blanc|275|8|49|4.5|30|1 tranche
Pain de mie complet|255|9|43|4|35|1 tranche
Pain burger|285|9|49|5|60|1 pain
Pain pita|265|9|54|1.2|60|1 pita
Pain protéiné|255|22|12|11|50|1 tranche
Bagel|265|10|51|1.8|85|1 bagel
Naan|300|9|50|7|90|1 naan
Wrap de blé|310|8|51|7.5|60|1 galette
Tortilla de maïs|220|5.5|44|2.8|25|1 tortilla
Biscottes|390|11|74|5|20|2 biscottes
Galette de riz|385|8|81|3|8|1 galette
Galette de maïs|380|8|82|1.5|6|1 galette
Crackers de seigle|330|10|63|1.8|20|2 crackers
Crêpe nature|205|6.5|28|7|50|1 crêpe
Galette de sarrasin|160|6|27|3|70|1 galette
Pancake|225|6.5|30|8.5|40|1 pancake
Pancake protéiné|200|18|20|5|50|1 pancake
Gaufre|315|7|42|13|60|1 gaufre
Brioche|370|8|50|15|40|1 tranche
Croissant|410|8|45|22|55|1 croissant
Pain au chocolat|420|7.5|45|23|65|1 pièce
Pain aux raisins|340|6.5|47|14|100|1 pièce
Msemen|320|7.5|45|12|80|1 pièce
Baghrir|190|5.5|38|1.5|50|1 pièce
#Légumineuses
Lentilles cuites|115|9|17|0.5|200|1 assiette
Lentilles corail cuites|110|8.5|17|0.5|200|1 assiette
Pois chiches cuits|145|8.5|20|2.8|150|1 portion
Haricots rouges cuits|115|8.5|16|0.6|150|1 portion
Haricots blancs cuits|110|7.5|16|0.5|150|1 portion
Haricots noirs cuits|125|8.5|18|0.6|150|1 portion
Flageolets|95|6.5|13|0.6|150|1 portion
Fèves cuites|80|7|10|0.6|150|1 portion
Pois cassés cuits|120|8.5|18|0.6|150|1 portion
Houmous|300|7.5|11|24|40|2 c. à soupe
Falafel|300|11|28|14|80|4 pièces
Lentilles crues|335|25|49|1.4|70|1 portion
Lentilles corail crues|345|25|52|1.7|70|1 portion
#Légumes
Brocoli cuit|29|2.8|2.8|0.4|200|1 portion
Chou-fleur cuit|25|1.9|2.7|0.4|200|1 portion
Haricots verts cuits|29|2|4|0.2|200|1 portion
Haricots plats cuits|30|1.9|4|0.3|200|1 portion
Épinards cuits|26|3|1|0.4|200|1 portion
Courgette cuite|18|1|2.5|0.3|200|1 portion
Aubergine cuite|33|1|5.5|0.2|200|1 portion
Carottes crues|36|0.8|7|0.3|100|1 grosse
Carottes cuites|33|0.7|6|0.2|150|1 portion
Tomate|19|0.8|3|0.3|120|1 tomate
Tomates cerises|25|1|4|0.4|100|10 tomates
Concombre|13|0.6|2|0.1|100|1 portion
Salade verte|14|1.3|1.5|0.2|50|1 bol
Roquette|25|2.6|2|0.7|40|1 bol
Mâche|19|2|1.5|0.4|40|1 bol
Poivron|28|1|4.5|0.3|120|1 poivron
Champignons cuits|28|3|2|0.5|100|1 portion
Champignons crus|22|2.5|2|0.4|100|1 portion
Asperges|25|2.5|2.5|0.3|150|6 asperges
Artichaut|45|2.8|5|0.2|120|1 cœur
Betterave cuite|45|1.7|8|0.1|100|1 portion
Céleri-rave|30|1.3|4|0.3|100|1 portion
Chou blanc|27|1.3|4|0.2|100|1 portion
Chou rouge|32|1.4|5|0.2|100|1 portion
Chou kale|40|3.5|4|0.9|80|1 bol
Choux de Bruxelles cuits|40|3|4.5|0.5|150|1 portion
Endive|17|1|2.5|0.2|150|1 endive
Fenouil|24|1.2|3|0.2|150|1 portion
Navet cuit|22|0.7|3.5|0.1|150|1 portion
Poireau cuit|28|1|4.5|0.3|150|1 portion
Potiron cuit|25|0.9|4.5|0.1|200|1 portion
Butternut cuit|42|0.9|9|0.1|200|1 portion
Radis|15|0.7|2|0.1|100|10 radis
Oignon|38|1.1|7.5|0.1|80|1 oignon
Ail|130|6|23|0.4|5|1 gousse
Petits pois cuits|80|5.5|10|0.8|130|1 portion
Maïs doux|100|3|17|1.5|80|1 portion
Cornichons|15|0.7|2|0.2|30|5 cornichons
Olives vertes|155|1.2|0.7|16|25|8 olives
Olives noires|170|1.2|1.5|17.5|25|8 olives
Ratatouille|60|1.2|5.5|3.4|200|1 portion
Poêlée de légumes surgelée|45|1.8|5.5|1.4|200|1 portion
Soupe de légumes|35|0.9|5|1.2|300|1 bol
Avocat|190|1.7|1|19|80|1 demi
Guacamole|155|1.6|4|14|40|2 c. à soupe
#Fruits
Banane|90|1.1|20|0.3|120|1 banane
Pomme|53|0.3|12|0.2|150|1 pomme
Poire|55|0.4|12|0.2|160|1 poire
Orange|46|0.9|9|0.2|150|1 orange
Clémentine|47|0.8|9.5|0.2|70|1 clémentine
Pamplemousse|38|0.7|7.5|0.1|150|1 demi
Citron|28|0.8|2.5|0.3|50|1 demi
Kiwi|58|1|11|0.6|80|1 kiwi
Fraises|35|0.8|6|0.3|150|1 bol
Framboises|45|1.2|6|0.5|100|1 bol
Myrtilles|57|0.7|12|0.3|100|1 bol
Mûres|43|1.3|6|0.6|100|1 bol
Cerises|62|1.1|13|0.3|120|1 bol
Raisin|70|0.6|16|0.3|120|1 grappe
Pêche|42|0.9|9|0.2|130|1 pêche
Nectarine|45|1|9|0.3|130|1 nectarine
Abricot|46|0.9|9|0.2|90|2 abricots
Prune|48|0.7|10|0.2|80|2 prunes
Mangue|65|0.7|14|0.3|150|1 demi
Ananas|52|0.4|12|0.2|120|2 tranches
Melon|34|0.8|7.5|0.1|200|1 quart
Pastèque|34|0.7|7.5|0.1|250|1 tranche
Papaye|42|0.5|9|0.2|150|1 portion
Fruit de la passion|75|2.3|11|0.6|40|2 fruits
Litchi|68|0.9|15|0.3|80|6 litchis
Grenade|72|1.4|14|1|100|1 demi
Figue fraîche|68|0.8|15|0.3|80|2 figues
Kaki|68|0.7|16|0.2|150|1 kaki
Fruits rouges surgelés|45|1|7.5|0.4|100|1 bol
Compote sans sucre|52|0.3|12|0.2|100|1 pot
Dattes|290|2|68|0.3|24|3 dattes
Raisins secs|305|3|70|0.5|30|1 poignée
Abricots secs|245|3|53|0.5|30|4 abricots
Pruneaux|230|2.2|52|0.4|32|4 pruneaux
Figues sèches|255|3.2|54|1.2|40|2 figues
Cranberries séchées|330|0.2|80|1|25|1 poignée
#Oléagineux et matières grasses
Amandes|620|21|8|53|25|1 poignée
Noix|700|15|7|67|25|1 poignée
Noix de cajou|600|18|27|47|25|1 poignée
Noisettes|675|14|7|63|25|1 poignée
Pistaches|600|21|17|48|25|1 poignée
Cacahuètes|610|26|13|50|25|1 poignée
Noix de pécan|715|9|5|73|25|1 poignée
Noix du Brésil|695|14|4|68|15|3 noix
Noix de macadamia|740|8|5|76|20|8 noix
Mélange de fruits secs et noix|500|13|37|32|30|1 poignée
Graines de chia|445|18|5|31|15|1 c. à soupe
Graines de lin|520|21|5|41|10|1 c. à soupe
Graines de courge|580|30|10|46|20|1 c. à soupe
Graines de tournesol|600|21|13|50|20|1 c. à soupe
Graines de sésame|600|19|9|51|10|1 c. à soupe
Beurre de cacahuète|620|25|14|51|20|1 c. à soupe
Beurre de cacahuète en poudre|400|48|24|11|15|1 dose
Purée d’amande|640|22|8|56|20|1 c. à soupe
Purée de noix de cajou|610|18|25|48|20|1 c. à soupe
Tahini|640|20|12|56|15|1 c. à soupe
Noix de coco râpée|665|6.5|7|64|15|1 c. à soupe
Lait de coco|190|1.8|3|19|100|1 portion
Lait de coco allégé|70|0.8|1.5|6.8|100|1 portion
Huile d’olive|900|0|0|100|10|1 c. à soupe
Huile de colza|900|0|0|100|10|1 c. à soupe
Huile de tournesol|900|0|0|100|10|1 c. à soupe
Huile de coco|900|0|0|100|10|1 c. à soupe
Beurre|745|0.7|0.6|82|10|1 noix
Beurre allégé|375|0.6|1|41|10|1 noix
Margarine|535|0.1|0.5|59|10|1 noix
#Sauces et condiments
Mayonnaise|710|1.2|1.5|78|15|1 c. à soupe
Mayonnaise allégée|290|1|7|28.5|15|1 c. à soupe
Ketchup|100|1.2|23|0.2|15|1 c. à soupe
Ketchup sans sucre ajouté|45|1.5|7|0.3|15|1 c. à soupe
Moutarde|150|7|5|11|10|1 c. à café
Sauce soja|60|8|6|0.1|15|1 c. à soupe
Sauce soja sucrée|195|4|44|0.1|15|1 c. à soupe
Sauce barbecue|140|1|33|0.3|15|1 c. à soupe
Sauce algérienne|390|1|12|37.5|15|1 c. à soupe
Sauce samouraï|480|1|9|49|15|1 c. à soupe
Sauce blanche|180|3|5|16.5|20|1 c. à soupe
Sauce sriracha|95|1.5|19|1|10|1 c. à café
Harissa|80|3|8|3.5|10|1 c. à café
Sauce tomate|50|1.5|7.5|1.3|125|1 portion
Sauce bolognaise|95|5.5|6|5|125|1 portion
Sauce carbonara|185|5|4.5|16.5|100|1 portion
Pesto|450|5|6|45|30|1 portion
Vinaigrette|430|0.5|4|46|15|1 c. à soupe
Vinaigre balsamique|90|0.5|18|0|15|1 c. à soupe
Concentré de tomate|95|4.5|16|0.5|20|1 c. à soupe
#Produits sucrés
Miel|325|0.4|81|0|15|1 c. à soupe
Sirop d’érable|265|0|67|0.1|15|1 c. à soupe
Sirop d’agave|305|0|76|0|15|1 c. à soupe
Sucre blanc|400|0|100|0|5|1 morceau
Confiture|245|0.4|60|0.1|20|1 c. à soupe
Pâte à tartiner|540|6|57|31|15|1 c. à soupe
Pâte à tartiner protéinée|510|22|32|33|15|1 c. à soupe
Chocolat noir 70 %|570|8|34|42|20|2 carrés
Chocolat noir 85 %|600|10|22|50|20|2 carrés
Chocolat au lait|545|7.5|57|31|20|2 carrés
Chocolat blanc|550|6.5|59|32|20|2 carrés
Cacao en poudre sans sucre|355|21|14|21|10|1 c. à soupe
Barre protéinée|360|33|35|10|55|1 barre
Barre de céréales|415|6|69|12|25|1 barre
Barre chocolatée|490|5|62|25|50|1 barre
Cookie|490|5.5|62|24|40|1 cookie
Cookie protéiné|400|25|40|15|60|1 cookie
Biscuit petit beurre|440|8|74|12|25|3 biscuits
Biscuit au chocolat|490|6.5|64|22.5|30|2 biscuits
Madeleine|450|6|52|24|25|1 madeleine
Gâteau au chocolat|400|6|47|20.5|80|1 part
Gâteau au yaourt|350|6|48|15|80|1 part
Tarte aux pommes|250|3|35|11|120|1 part
Flan pâtissier|200|5|28|7.5|130|1 part
Glace à la vanille|205|3.5|24|10.5|60|1 boule
Sorbet|125|0.5|30|0.2|60|1 boule
Glace protéinée|125|9|14|3.5|100|1 portion
Mousse au chocolat|185|4.5|25|7.5|60|1 pot
Bonbons gélifiés|340|6|78|0.2|30|1 poignée
Baklava|430|6.5|48|23.5|40|1 pièce
Corne de gazelle|425|9|52|20|30|1 pièce
Chebakia|460|7|58|22|40|1 pièce
#Plats
Pizza margherita|240|10|31|8|350|1 pizza
Pizza 4 fromages|275|12|29|12|350|1 pizza
Pizza reine|235|11.5|28|8.5|380|1 pizza
Kebab|215|11|20|10|350|1 kebab
Tacos français|230|11|21|11|400|1 taco taille M
Burger|250|13|22|12|220|1 burger
Cheeseburger|265|14|24|12.5|120|1 petit
Sandwich jambon beurre|270|10.5|34|10|200|1 sandwich
Sandwich poulet crudités|215|11|26|7|230|1 sandwich
Wrap au poulet|210|11|22|8.5|200|1 wrap
Panini|265|12|31|10|200|1 panini
Croque-monsieur|270|14|21|14|150|1 pièce
Quiche lorraine|275|9.5|18|18.5|150|1 part
Couscous poulet|130|8|15|4|400|1 assiette
Couscous merguez|170|7|16|8.5|400|1 assiette
Tajine de poulet|115|10|7|5|350|1 assiette
Tajine de bœuf aux pruneaux|150|11|11|6.5|350|1 assiette
Pastilla au poulet|255|12|21|13.5|200|1 part
Harira|65|3.3|9|1.6|350|1 bol
Lasagnes bolognaise|145|8|13|7|300|1 part
Pâtes bolognaise|125|6.5|16|3.8|350|1 assiette
Pâtes carbonara|195|8|21|8.5|350|1 assiette
Hachis parmentier|125|7|11|5.7|300|1 part
Gratin dauphinois|140|3.5|14|7.5|200|1 portion
Chili con carne|115|8|10|4.5|350|1 assiette
Bœuf bourguignon|120|11|4|6|300|1 assiette
Blanquette de veau|125|11|4|7|300|1 assiette
Poulet curry et riz|135|8.5|16|4|350|1 assiette
Poulet basquaise|85|9.5|3|3.6|300|1 assiette
Poisson blanc et riz aux légumes|100|7.5|13|2|350|1 assiette
Colin d’Alaska à la bordelaise|140|12|7|7|150|1 portion
Brandade de morue|155|9|10|8.7|250|1 portion
Paella|150|8.5|18|4.8|350|1 assiette
Risotto|135|3.5|19|5|300|1 assiette
Riz cantonais|165|5|24|5.2|300|1 assiette
Nems au poulet|230|9|24|10.5|120|2 nems
Rouleau de printemps|125|6|21|1.7|120|1 rouleau
Pad thaï|155|7.5|20|5|350|1 assiette
Bo bun|115|7|15|3|450|1 bol
Ramen|75|4.5|9|2.3|550|1 bol
Sushi|150|6|26|2|240|8 pièces
Maki saumon|160|6|28|2.5|180|6 pièces
Sashimi saumon|195|20|0|13|120|8 tranches
Poke bowl saumon|145|8|17|5|400|1 bol
Salade César|160|9.5|6|11|300|1 assiette
Taboulé|165|3.5|22|6.7|200|1 portion
Salade de riz au thon|150|5.5|19|5.5|250|1 portion
Salade de pâtes|175|5.5|22|7|250|1 portion
Bowl poulet riz brocoli|120|12|14|1.7|450|1 bol
#Boissons
Jus d’orange|44|0.7|9.5|0.1|200|1 verre
Jus de pomme|46|0.1|11|0.1|200|1 verre
Smoothie aux fruits|55|0.6|12.5|0.2|250|1 bouteille
Soda|42|0|10.5|0|330|1 canette
Soda zéro|0.5|0|0|0|330|1 canette
Boisson énergisante|45|0|11|0|250|1 canette
Boisson énergisante sans sucre|3|0|0.5|0|500|1 canette
Boisson isotonique|25|0|6|0|500|1 bouteille
Maltodextrine|380|0|95|0|30|1 dose
Café|2|0.1|0.3|0|100|1 tasse
Cappuccino|45|2.3|4.5|2|200|1 tasse
Thé|1|0|0.2|0|250|1 tasse
Thé à la menthe sucré|32|0|8|0|150|1 verre
Chocolat chaud|75|3.3|10.5|2.2|250|1 bol
Eau de coco|19|0.2|4.4|0|330|1 brique
Bière|42|0.4|3|0|250|1 demi
Vin rouge|80|0.1|0.5|0|120|1 verre
`;
const FOOD=[],FCAT=[];{let c=-1;FOODR.trim().split('\n').forEach(l=>{if(l[0]==='#'){FCAT.push(l.slice(1));c++}else{const p=l.split('|');FOOD.push([p[0],+p[1],+p[2],+p[3],+p[4],+p[5],p[6],c])}})}
