const MU={dos:'Dos',pec:'Pecs',avt:'Avant d’épaule',lat:'Côté d’épaule',arr:'Arrière d’épaule',bi:'Biceps',tri:'Triceps',abd:'Abdos',qua:'Quadris',isc:'Ischios',fes:'Fessiers',add:'Adducteurs',mol:'Mollets',tra:'Trapèzes',lom:'Lombaires',ava:'Avant-bras'};
const MU0=['dos','pec','avt','lat','arr','bi','tri','abd','qua','isc','fes','add','mol'];
const G='8-12',L='12-20';
const VA={lat:'prise large;prise serrée;prise neutre;prise supination',row:'prise neutre;prise large;prise serrée;prise supination',prs:'prise neutre;prise large',leg:'pieds hauts;pieds bas;pieds serrés;pieds écartés',sq:'pieds serrés;pieds écartés;talons surélevés',cur:'prise serrée;prise large',tri:'corde;barre droite;barre en V',cal:'pointes vers l’intérieur;pointes vers l’extérieur',abd:'buste penché en avant;buste droit;buste en arrière',lc:'pointes de pieds tendues;pointes de pieds relevées',ht:'pieds avancés;pieds rapprochés'};
// id|nom|muscle|secondaires|matériel|G ou L|pas|côtés (0 deux, 1 au choix, 2 toujours un)|conseil|variantes
const EXR=`
dim|Développé incliné machine|pec|tri,avt|machine|G|2.5|1|Omoplates serrées, descends jusqu’à sentir les pecs s’étirer.|prs
dcm|Développé couché machine|pec|tri,avt|machine|G|2.5|1|Poignées à hauteur du milieu des pecs, coudes à 45 degrés.|prs
ddm|Développé décliné machine|pec|tri|machine|G|2.5|1|Pousse vers le bas, épaules basses.|prs
dch|Développé couché haltères|pec|tri,avt|haltères|G|2|1|Avant-bras verticaux, descente en 2 à 3 secondes.|prs
dih|Développé incliné haltères|pec|tri,avt|haltères|G|2|1|Banc à 30 degrés, pas plus, pour garder le travail sur les pecs.|prs
ddh|Développé décliné haltères|pec|tri|haltères|G|2|0|Cale bien tes pieds avant de t’allonger.|
dcb|Développé couché barre|pec|tri,avt|barre|G|2.5|0|Pieds ancrés, barre sur le bas des pecs, sans rebond.|prs
dib|Développé incliné barre|pec|tri,avt|barre|G|2.5|0|Banc à 30 degrés, barre en haut des pecs.|
ddb|Développé décliné barre|pec|tri|barre|G|2.5|0|Barre au bas des pecs, coudes à 45 degrés.|
dcs|Développé couché Smith|pec|tri,avt|barre guidée|G|2.5|0|Place le banc pour que la barre tombe au milieu des pecs.|
dis|Développé incliné Smith|pec|tri,avt|barre guidée|G|2.5|0|Banc à 30 degrés, descente lente.|
dps|Développé poulie debout|pec|tri,avt|poulie|G|2.5|1|Un pied devant, pousse sans te pencher.|
ecp|Écarté poulie|pec||poulie|L|2.5|1|Coudes légèrement fléchis et fixes, serre une seconde.|poulies hautes;poulies basses;à hauteur d’épaule
ecb|Écarté poulie allongé|pec||poulie|L|2.5|0|Garde la tension en haut, ne laisse pas les mains se toucher.|banc plat;banc incliné
ecm|Écarté machine|pec||machine|L|2.5|1|Épaules basses, ouvre jusqu’à l’étirement sans douleur.|
ech|Écarté haltères|pec||haltères|L|1|0|Descends jusqu’à l’étirement, pas plus bas.|banc plat;banc incliné
pov|Pull-over haltère|pec|dos|haltères|L|2|0|Un seul haltère, bras presque tendus.|
dip|Dips assistés|pec|tri|machine|G|2.5|0|Buste penché en avant, arrête-toi avant que l’épaule tire.|
dpc|Dips|pec|tri,avt|poids du corps|G|2.5|0|Penche le buste, ne descends pas sous l’horizontale si l’épaule tire.|
pom|Pompes|pec|tri,avt|poids du corps|L|2.5|0|Corps gainé, poitrine au ras du sol.|mains larges;mains serrées;pieds surélevés;mains surélevées
dem|Développé épaules machine|avt|tri,lat|machine|G|2.5|1|Dos plaqué, monte sans verrouiller brutalement les coudes.|prs
deh|Développé épaules haltères|avt|tri,lat|haltères|G|2|1|Coudes un peu devant le corps, plus doux pour l’épaule.|prise neutre;debout
deb|Développé militaire barre|avt|tri,lat|barre|G|2.5|0|Fessiers et abdos serrés, barre près du visage.|debout;assis
des|Développé épaules Smith|avt|tri,lat|barre guidée|G|2.5|0|Barre devant le visage, coudes sous la barre.|
arn|Développé Arnold|avt|tri,lat|haltères|G|2|0|Tourne les paumes pendant la montée, sans à-coup.|
elf|Élévations frontales poulie|avt||poulie|L|1.25|1|Monte jusqu’à l’horizontale, buste fixe.|
efh|Élévations frontales haltères|avt||haltères|L|1|1|Sans élan, arrête-toi à hauteur d’épaule.|
efd|Élévations frontales disque|avt||disques|L|2.5|0|Tiens le disque à deux mains, bras presque tendus.|
elp|Élévations latérales poulie|lat||poulie|L|1.25|1|Poulie à hauteur de main, monte le coude jusqu’à l’épaule.|câble devant;câble derrière
elm|Élévations latérales machine|lat||machine|L|2.5|1|Pousse avec les coudes, pas avec les mains.|
elh|Élévations latérales haltères|lat||haltères|L|1|1|Bras un peu devant toi, monte sans élan.|debout;assis
eli|Élévations latérales incliné|lat||haltères|L|1|2|Allongé sur le côté sur un banc incliné, mouvement lent.|
elv|Élévations latérales penché au poteau|lat||poulie|L|1.25|2|Tiens-toi au poteau et penche-toi vers l’extérieur.|
rmt|Rowing menton poulie|lat|tra|poulie|L|2.5|0|Prise large, arrête-toi quand les coudes sont à hauteur d’épaule.|
rmb|Rowing menton barre|lat|tra|barre|L|2.5|0|Prise large, ne monte pas plus haut que les épaules.|
rap|Rowing appui poitrine|dos|arr,bi|machine|G|2.5|1|Poitrine collée, tire les coudes vers l’arrière.|row
rps|Rowing poulie assis|dos|arr,bi|poulie|G|2.5|1|Laisse les épaules partir devant, puis serre les omoplates.|row
rha|Rowing haltère un bras|dos|arr,bi|haltères|G|2|2|Tire vers la hanche, buste stable.|
rhb|Rowing haltères sur banc incliné|dos|arr,bi|haltères|G|2|0|Poitrine sur le banc, tire les coudes vers les hanches.|
rba|Rowing barre|dos|arr,bi,lom|barre|G|2.5|0|Dos plat, buste penché, tire vers le nombril.|prise pronation;prise supination
rsm|Rowing Smith|dos|arr,bi|barre guidée|G|2.5|0|Buste penché et fixe, barre vers le nombril.|
rtb|Rowing T-bar|dos|arr,bi|disques|G|2.5|0|Poitrine haute, serre les omoplates en fin de geste.|prise neutre;prise large
rin|Rowing inversé|dos|arr,bi|poids du corps|G|2.5|0|Corps gainé, poitrine vers la barre.|
rpd|Rowing poulie debout|dos|arr,bi|poulie|G|2.5|1|Genoux souples, buste immobile.|
tiv|Tirage vertical|dos|bi|poulie|G|2.5|0|Tire les coudes vers les poches, sans te pencher en arrière.|lat
tiu|Tirage unilatéral poulie|dos|bi|poulie|G|2.5|2|Étire bien en haut, coude près du corps en bas.|assis;à genoux
tis|Tirage prise serrée|dos|bi|poulie|G|2.5|0|Poitrine haute, amène la poignée en haut des pecs.|
tvm|Tirage vertical machine convergente|dos|bi|machine|G|2.5|1|Étire en haut, coudes vers les hanches.|
trm|Tractions assistées|dos|bi|machine|G|2.5|0|Pars bras tendus, contrôle toute la descente.|lat
tra|Tractions|dos|bi|poids du corps|G|2.5|0|Pars bras tendus, monte la poitrine vers la barre.|lat
pop|Pull-over poulie|dos||poulie|L|2.5|1|Bras presque tendus, amène la barre aux cuisses.|corde;barre
pom2|Pull-over machine|dos||machine|L|2.5|0|Pousse avec les coudes, dos contre le dossier.|
oim|Oiseau machine|arr||machine|L|2.5|1|Ouvre sans serrer les omoplates à fond.|prise neutre;prise pronation
oip|Oiseau poulie|arr||poulie|L|1.25|1|Poulies croisées à hauteur d’épaule, bras quasi tendus.|
oih|Oiseau haltères|arr||haltères|L|1|0|Buste penché ou allongé sur un banc incliné.|penché;sur banc incliné
fap|Face pull|arr|dos|poulie|L|2.5|0|Tire vers le front, coudes hauts.|
rad|Rowing coudes ouverts|arr|dos|poulie|L|2.5|1|Coudes à hauteur d’épaule, tire vers le haut des pecs.|
shh|Shrugs haltères|tra||haltères|L|2|0|Monte les épaules vers les oreilles, sans rouler.|
shb|Shrugs barre|tra||barre|L|5|0|Bras tendus, pause d’une seconde en haut.|devant;derrière
shm|Shrugs machine|tra||machine|L|5|1|Bras tendus, montée verticale.|
shp|Shrugs poulie|tra||poulie|L|2.5|1|Penche-toi légèrement en avant.|
cih|Curl incliné haltères|bi||haltères|L|1|1|Banc à 45 à 60 degrés, coudes derrière le corps.|
cha|Curl haltères|bi||haltères|L|1|1|Tourne la paume vers le haut pendant la montée.|debout;assis
cba|Curl barre|bi|ava|barre|L|2.5|0|Coudes fixes, sans balancer le dos.|cur
cez|Curl barre EZ|bi|ava|barre|L|2.5|0|Plus doux pour les poignets que la barre droite.|cur
cpm|Curl pupitre machine|bi||machine|L|2.5|1|Ne tends pas brutalement en bas.|
cph|Curl pupitre haltère|bi||haltères|L|1|2|Bras posé, descente lente.|
cpe|Curl pupitre barre EZ|bi||barre|L|2.5|0|Garde les bras plaqués au pupitre.|cur
cpo|Curl poulie|bi||poulie|L|2.5|1|Coudes fixes contre le corps.|barre;corde;poignée
cbp|Curl poulie bras derrière|bi||poulie|L|1.25|1|Dos à la poulie, coude derrière le corps.|
cph2|Curl poulies hautes|bi||poulie|L|1.25|0|Bras à hauteur d’épaule, amène les mains vers la tête.|
cco|Curl concentré|bi||haltères|L|1|2|Coude calé contre la cuisse.|
cma|Curl marteau|bi|ava|haltères|L|1|1|Prise neutre, plus doux pour les coudes et poignets.|
cmc|Curl marteau corde|bi|ava|poulie|L|2.5|0|Coudes fixes, écarte un peu la corde en haut.|
cin|Curl inversé|ava|bi|barre|L|2.5|0|Paumes vers le bas, poignets droits.|barre droite;barre EZ
eot|Extension triceps au-dessus de la tête|tri||poulie|L|2.5|1|Coudes vers l’avant, étire en bas du mouvement.|tri
eoh|Extension au-dessus de la tête haltère|tri||haltères|L|2|1|Descends derrière la tête sans creuser le dos.|
eco|Extension triceps corde|tri||poulie|L|2.5|1|Coudes fixes, écarte la corde en bas.|
epb|Extension triceps barre poulie|tri||poulie|L|2.5|0|Coudes collés, tends sans pencher le buste.|barre droite;barre en V;prise inversée
ecr|Extension triceps croisée poulie|tri||poulie|L|1.25|1|Un câble par main, bras le long du corps.|
etm|Extension triceps machine|tri||machine|L|2.5|1|Coudes alignés avec l’axe de la machine.|
bfr|Barre au front|tri||barre|L|2.5|0|Descends derrière la tête plutôt que sur le front.|barre droite;barre EZ
hfr|Extension allongé haltères|tri||haltères|L|1|1|Coudes serrés et fixes.|
kbt|Kickback triceps|tri||haltères|L|1|1|Bras parallèle au sol, tends complètement.|
dse|Développé couché prise serrée|tri|pec,avt|barre|G|2.5|0|Mains à largeur d’épaules, coudes près du corps.|
dtm|Dips machine assis|tri|pec|machine|G|2.5|0|Buste droit pour cibler les triceps.|
dba|Dips sur banc|tri|avt|poids du corps|L|2.5|0|Dos près du banc, évite si l’épaule tire.|
wcu|Flexion des poignets|ava||haltères|L|1|1|Avant-bras posé, amplitude complète.|haltères;barre;poulie
wex|Extension des poignets|ava||haltères|L|1|1|Mouvement lent, charge légère.|haltères;barre;poulie
crp|Crunch poulie|abd||poulie|L|2.5|0|Enroule la colonne, les hanches ne bougent pas.|à genoux;debout
rel|Relevés de jambes|abd||poids du corps|L|1|0|Enroule le bassin en haut, sans balancer.|suspendu;aux barres parallèles;allongé
rge|Relevés de genoux|abd||poids du corps|L|1|0|Remonte le bassin, pas seulement les genoux.|suspendu;aux barres parallèles
crm|Crunch machine|abd||machine|L|2.5|0|Souffle en bas, remonte lentement.|
crs|Crunch au sol|abd||poids du corps|L|1|0|Décolle les omoplates, bas du dos au sol.|
crd|Crunch banc décliné|abd||poids du corps|L|2.5|0|Enroule vertèbre par vertèbre.|
rou|Roulette abdos|abd||poids du corps|L|1|0|Bassin rentré, va aussi loin que le dos reste plat.|
wdc|Rotation du buste à la poulie|abd||poulie|L|2.5|2|Tourne avec les côtes, hanches fixes.|de haut en bas;de bas en haut;à l’horizontale
pal|Pallof press|abd||poulie|L|2.5|2|Résiste à la rotation, tends les bras lentement.|
rot|Rotation du buste machine|abd||machine|L|2.5|2|Charge légère, mouvement contrôlé.|
fla|Flexion latérale haltère|abd||haltères|L|2|2|Penche-toi sur le côté sans tourner.|
hsq|Hack squat|qua|fes,add|machine|G|5|0|Talons au sol, descends aussi bas que ton dos reste plaqué.|leg
hsi|Hack squat inversé|fes|qua,isc|machine|G|5|0|Poitrine contre le dossier, hanches en arrière.|
pen|Pendulum squat|qua|fes,add|machine|G|5|0|Descends profond, dos plaqué.|
psq|V-squat|qua|fes,add|machine|G|5|0|Pieds devant toi, descente lente.|
pre|Presse|qua|fes,add|machine|G|5|1|Bassin collé au siège, ne verrouille pas les genoux.|leg
prh|Presse horizontale|qua|fes,add|machine|G|5|1|Règle le siège pour plier les genoux à fond sans décoller le bassin.|leg
sqb|Squat barre|qua|fes,add,lom|barre|G|2.5|0|Gaine-toi avant de descendre, genoux dans l’axe des pieds.|barre haute;barre basse;talons surélevés
sqf|Squat avant|qua|fes,add|barre|G|2.5|0|Coudes hauts, buste droit.|
sqs|Squat Smith|qua|fes,add|barre guidée|G|2.5|0|Pieds un peu en avant de la barre.|sq
sqg|Squat goblet|qua|fes,add|haltères|G|2|0|Un seul haltère contre la poitrine, buste droit.|sq
bsq|Belt squat|qua|fes,add|machine|G|5|0|Aucune charge sur le dos, descends profond.|sq
fbu|Fentes bulgares|qua|fes,add|haltères|G|2|2|Descends droit, appui sur tout le pied avant.|haltères;barre;Smith
fen|Fentes|qua|fes,add|haltères|G|2|2|Grand pas, genou arrière vers le sol.|sur place;marchées;arrière
stu|Montées sur banc|qua|fes|haltères|G|2|2|Pousse avec la jambe du haut, pas celle du sol.|
lex|Leg extension|qua||machine|L|2.5|1|Marque une seconde en haut, descente lente.|dossier incliné en arrière
sis|Sissy squat|qua||poids du corps|L|2.5|0|Genoux vers l’avant, hanches tendues. Évite si les genoux tirent.|
lca|Leg curl assis|isc||machine|L|2.5|1|Buste penché en avant pour étirer davantage.|lc
lcl|Leg curl allongé|isc||machine|L|2.5|1|Hanches collées au banc.|lc
lcd|Leg curl debout|isc||machine|L|2.5|2|Genou fixe, monte le talon vers la fesse.|
lcp|Leg curl poulie|isc||poulie|L|2.5|2|Sangle à la cheville, hanche immobile.|
nor|Nordic curl|isc||poids du corps|G|1|0|Freine la descente le plus longtemps possible.|
sdr|Soulevé de terre roumain|isc|fes,lom|barre|G|2.5|0|Hanches en arrière, dos plat, barre près des jambes.|
sdh|Soulevé roumain haltères|isc|fes,lom|haltères|G|2|1|Même geste qu’à la barre, plus facile à placer.|
sds|Soulevé roumain Smith|isc|fes|barre guidée|G|2.5|0|Recule les hanches, genoux souples.|
sdt|Soulevé de terre|isc|fes,dos,lom|barre|G|5|0|Barre contre les tibias, pousse le sol.|classique;sumo;barre hexagonale
gdm|Good morning|isc|fes,lom|barre|G|2.5|0|Charge légère, dos plat, hanches en arrière.|
ptp|Tirage entre les jambes à la poulie|fes|isc|poulie|L|2.5|0|Dos à la poulie, pousse les hanches vers l’avant.|
hyp|Extension au banc à lombaires|isc|fes,lom|poids du corps|L|2.5|1|Plie aux hanches, pas dans le dos.|
lbk|Extension lombaire|lom||machine|L|2.5|0|Mouvement lent, sans aller au-delà de la ligne du corps.|
hip|Hip thrust|fes|isc|machine|G|5|1|Menton rentré, serre les fessiers une seconde en haut.|ht
hib|Hip thrust barre|fes|isc|barre|G|5|1|Haut du dos sur le banc, tibias verticaux en haut.|ht
his|Hip thrust Smith|fes|isc|barre guidée|G|5|1|Installe un tapis épais sur la barre.|ht
gbr|Pont fessier|fes|isc|poids du corps|L|2.5|1|Talons près des fesses, pause en haut.|
abm|Abducteurs machine|fes||machine|L|2.5|0|Ouvre sans à-coup, contrôle le retour.|abd
abp|Abduction poulie|fes||poulie|L|1.25|2|Bassin fixe, jambe tendue sur le côté.|
kbp|Kickback poulie|fes||poulie|L|1.25|2|Pousse le talon vers l’arrière, dos immobile.|jambe tendue;genou fléchi
kbm|Kickback machine|fes|isc|machine|L|2.5|2|Pousse avec le talon, ne creuse pas le dos.|
adm|Adducteurs machine|add||machine|L|2.5|0|Ouvre progressivement, referme lentement.|
adp|Adducteurs poulie|add||poulie|L|1.25|2|Tiens-toi à la machine, bassin fixe.|
sqm|Squat sumo haltère|add|fes,qua|haltères|G|2|0|Pieds larges, genoux dans l’axe des pieds.|
mdm|Mollets debout machine|mol||machine|L|5|1|Pause d’une seconde en bas, étirement complet.|cal
mas|Mollets assis|mol||machine|L|2.5|1|Pause en bas, monte sur le gros orteil.|cal
mpr|Mollets à la presse|mol||machine|L|5|1|Genoux presque tendus, amplitude complète.|cal
mds|Mollets debout Smith|mol||barre guidée|L|5|0|Avant du pied sur une marche.|cal
mhl|Mollets debout haltère|mol||haltères|L|2|2|Avant du pied sur une marche, tiens-toi d’une main.|
mda|Mollets âne|mol||machine|L|5|0|Buste penché, jambes presque tendues.|
tib|Relevés de pointes de pieds|mol||poids du corps|L|1|0|Dos au mur, tire les pointes vers toi. Travaille le devant du tibia.|
pvp|Développé poulie assis|pec|tri,avt|poulie|G|2.5|1|Dos collé au banc, pousse vers le milieu.|
dsm|Développé serré machine|pec|tri|machine|G|2.5|0|Poignées neutres rapprochées, serre les pecs en fin de geste.|
rkp|Rowing poulie un genou au sol|dos|arr,bi|poulie|G|2.5|2|Tire le coude vers la hanche, buste fixe.|poulie haute;poulie basse
tcr|Tirage croisé poulie haute|dos|bi|poulie|L|2.5|2|Bras devant toi en haut, amène le coude contre la hanche.|assis;à genoux
rtc|Rowing T-bar appui poitrine|dos|arr,bi|disques|G|2.5|0|Poitrine collée, aucune triche avec le dos.|prise neutre;prise large
rla|Rowing landmine un bras|dos|arr,bi|disques|G|2.5|2|Tire vers la hanche, dos plat.|
rse|Rowing allongé sur banc haut|dos|arr,bi|barre|G|2.5|0|Poitrine sur le banc, laisse les épaules descendre.|barre;haltères
dla|Développé landmine|avt|pec,tri|disques|G|2.5|1|Pousse vers le haut et l’avant, doux pour l’épaule.|debout;à genoux
emd|Élévations latérales machine debout|lat||machine|L|2.5|1|Coudes un peu fléchis, monte sans hausser les épaules.|
rms|Rowing menton Smith|lat|tra|barre guidée|L|2.5|0|Prise large, coudes à hauteur d’épaule au maximum.|
eyp|Élévations en Y poulie|tra|lat|poulie|L|1.25|1|Bras en Y, monte sans creuser le dos.|
shs|Shrugs Smith|tra||barre guidée|L|5|0|Bras tendus, pause en haut.|
rxp|Rotation externe poulie|arr||poulie|L|1.25|2|Coude collé au corps, charge très légère. Protège l’épaule.|coude au corps;bras à 90 degrés
rnp|Rotation interne poulie|avt||poulie|L|1.25|2|Coude collé au corps, mouvement lent.|
cal2|Curl poulie allongé|bi||poulie|L|2.5|0|Allongé au sol, coudes fixes.|
ccp|Curl concentré poulie|bi||poulie|L|1.25|2|Coude calé, serre en haut.|
cpp|Curl pupitre poulie|bi||poulie|L|2.5|1|Tension constante, descente lente.|
cmm|Curl marteau machine|bi|ava|machine|L|2.5|1|Prise neutre, poignets droits.|
cas|Curl machine assis|bi||machine|L|2.5|1|Coudes alignés avec l’axe de la machine.|
ekp|Kickback triceps poulie|tri||poulie|L|1.25|2|Bras parallèle au sol, tends derrière toi.|
eap|Extension triceps poulie allongé|tri||poulie|L|2.5|1|Coudes fixes, étire derrière la tête.|
eom|Extension au-dessus de la tête machine|tri||machine|L|2.5|1|Coudes devant toi, étirement complet.|
sds2|Développé serré Smith|tri|pec|barre guidée|G|2.5|0|Mains à largeur d’épaules.|
cob|Crunch oblique poulie|abd||poulie|L|2.5|2|Enroule l’épaule vers la hanche opposée.|
cma2|Crunch machine genoux relevés|abd||machine|L|2.5|0|Rapproche les côtes et le bassin.|
gai|Gainage|abd||poids du corps|L|2.5|0|Compte 1 répétition pour 2 secondes tenues.|planche;planche sur le côté
sqp|Squat à la poulie|qua|fes|poulie|G|2.5|0|Poignée contre toi, talons au sol.|
lep|Leg extension poulie|qua||poulie|L|2.5|2|Sangle à la cheville, genou fixe.|
fhp|Flexion de hanche poulie|qua|abd|poulie|L|1.25|2|Monte le genou sans pencher le buste.|
sla|Squat landmine|qua|fes,add|disques|G|2.5|0|Barre contre la poitrine, buste droit.|
sdp|Soulevé roumain poulie|isc|fes|poulie|G|2.5|1|Hanches en arrière, dos plat.|
ghr|Glute ham raise|isc|fes|poids du corps|G|2.5|0|Corps aligné des genoux aux épaules.|
rhy|Reverse hyper|fes|isc,lom|machine|L|2.5|0|Monte les jambes sans élan.|
htp|Hip thrust poulie|fes|isc|poulie|G|5|0|Serre les fessiers une seconde en haut.|
fsm|Fentes Smith|qua|fes,add|barre guidée|G|2.5|2|Descends droit, appui sur le pied avant.|sur place;arrière
tim|Tibias machine|mol||machine|L|2.5|1|Tire les pointes vers toi. Travaille le devant du tibia.|
gri|Pince d’avant-bras machine|ava||disques|L|2.5|1|Serre complètement, relâche lentement.|
`;
// Technogym : ligne|modèle|nom français|muscle|secondaires|G ou L|pas|côtés|exercice dont on reprend le conseil|variantes
const S9='Selection 900',PS='Pure Strength',AR='Artis',BS='Biostrength',SL='Selection';
const TGM={
'Chest Press':'développé assis|pec|tri,avt|G|2.5|1|dcm|prs','Pectoral':'écarté assis|pec||L|2.5|1|ecm|','Shoulder Press':'développé épaules|avt|tri,lat|G|2.5|1|dem|prs','Delts Machine':'élévations latérales|lat||L|2.5|1|elm|','Reverse Fly':'oiseau|arr|dos|L|2.5|1|oim|','Rear Delt Row':'rowing coudes ouverts|arr|dos|L|2.5|1|rad|','Low Row':'rowing assis|dos|arr,bi|G|2.5|1|rap|row','Vertical Traction':'tirage vertical|dos|bi|G|2.5|1|tvm|prise large;prise neutre','Lat Machine':'tirage à la poulie haute|dos|bi|G|2.5|1|tiv|lat','Pulldown':'tirage vertical convergent|dos|bi|G|2.5|1|tvm|','Pulley':'rowing à la poulie basse|dos|arr,bi|G|2.5|1|rps|row','Upper Back':'rowing haut du dos|dos|arr,tra,bi|G|2.5|1|rap|prise large;prise neutre','Arm Curl':'curl assis|bi||L|2.5|1|cpm|','Arm Extension':'extension triceps assis|tri||L|2.5|1|etm|','Abdominal Crunch':'crunch|abd||L|2.5|0|crm|','Total Abdominal':'crunch complet|abd||L|2.5|0|crm|','Rotary Torso':'rotation du buste|abd||L|2.5|2|rot|','Lower Back':'extension lombaire|lom||L|2.5|0|lbk|','Leg Press':'presse|qua|fes,add|G|5|1|pre|leg','Leg Extension':'extension des jambes|qua||L|2.5|1|lex|','Leg Curl':'flexion des jambes assis|isc||L|2.5|1|lca|lc','Prone Leg Curl':'flexion des jambes allongé|isc||L|2.5|1|lcl|lc','Abductor':'abducteurs|fes||L|2.5|0|abm|abd','Adductor':'adducteurs|add||L|2.5|0|adm|','Glute Press':'poussée fessiers|fes|isc|G|2.5|1|kbm|','Hip Thrust':'poussée de hanches|fes|isc|G|5|0|hip|ht','Standing Calf':'mollets debout|mol||L|5|1|mdm|cal','Multi Hip':'hanche multidirection|fes|add|L|2.5|2|abp|extension arrière;abduction;adduction;flexion avant','Squat':'squat guidé|qua|fes,add|G|5|0|bsq|sq'};
const TGL={[S9]:['machine','Chest Press,Pectoral,Shoulder Press,Delts Machine,Reverse Fly,Low Row,Vertical Traction,Lat Machine,Pulldown,Pulley,Arm Curl,Arm Extension,Abdominal Crunch,Total Abdominal,Rotary Torso,Lower Back,Leg Press,Leg Extension,Leg Curl,Prone Leg Curl,Abductor,Adductor,Glute Press,Hip Thrust,Standing Calf'],[SL]:['machine','Upper Back,Multi Hip'],[AR]:['machine','Chest Press,Pectoral,Shoulder Press,Rear Delt Row,Low Row,Vertical Traction,Lat Machine,Arm Curl,Arm Extension,Total Abdominal,Rotary Torso,Lower Back,Leg Press,Squat,Leg Extension,Leg Curl,Abductor,Adductor,Multi Hip'],[BS]:['machine','Chest Press,Pectoral,Shoulder Press,Reverse Fly,Low Row,Vertical Traction,Arm Curl,Arm Extension,Total Abdominal,Lower Back,Leg Press,Leg Extension,Leg Curl,Abductor,Adductor']};
// autres marques : marque|gamme|préfixe|matériel, puis modèle|nom français|muscle|secondaires|G ou L|pas|côtés|exercice dont on reprend le conseil|variantes
const BRR=`
#Hammer Strength|Plate Loaded, bras indépendants|hi|disques|Hammer
Bench Press|développé assis|pec|tri,avt|G|2.5|1|dcm|
Horizontal Bench Press|développé couché allongé|pec|tri,avt|G|2.5|1|dcm|
Incline Press|développé incliné|pec|tri,avt|G|2.5|1|dim|
Super Incline Press|développé très incliné|pec|avt,tri|G|2.5|1|dim|
Decline Chest Press|développé décliné|pec|tri|G|2.5|1|ddm|
Wide Chest|développé prise large|pec|tri,avt|G|2.5|1|dcm|
Shoulder Press|développé épaules|avt|tri,lat|G|2.5|1|dem|
Row|rowing horizontal|dos|arr,bi|G|2.5|1|rap|prise neutre;prise large
Low Row|rowing bas|dos|arr,bi|G|2.5|1|rap|
High Row|rowing haut|dos|arr,tra,bi|G|2.5|1|rap|
D.Y. Row|rowing prise supination|dos|bi,arr|G|2.5|1|rap|
Iso T-Bar Row|rowing T-bar bras indépendants|dos|arr,bi|G|2.5|1|rtb|
Front Lat Pulldown|tirage vertical devant|dos|bi|G|2.5|1|tvm|
Wide Pulldown|tirage vertical prise large|dos|bi|G|2.5|1|tvm|
Leg Press|presse jambes indépendantes|qua|fes,add|G|5|1|pre|leg
Leg Extension|extension des jambes|qua||L|2.5|1|lex|
Leg Curl|flexion des jambes|isc||L|2.5|1|lcl|lc
Kneeling Leg Curl|flexion des jambes à genoux|isc||L|2.5|2|lcd|
#Hammer Strength|Plate Loaded|hp|disques|Hammer
Super Fly|écarté à disques|pec||L|2.5|1|ecm|à plat;décliné
Lateral Raise|élévations latérales|lat||L|2.5|1|elm|
T-Bar Row|rowing T-bar|dos|arr,bi|G|2.5|0|rtb|prise neutre;prise large
Pullover|pull-over|dos||L|2.5|0|pom2|
Seated Biceps|curl assis|bi||L|2.5|1|cpm|
Seated Dip|dips assis|tri|pec|G|2.5|0|dtm|
Seated Standing Shrug|shrugs|tra||L|5|1|shm|assis;debout
Gripper|pince d’avant-bras|ava||L|2.5|1|gri|
Abdominal Oblique Crunch|crunch et obliques|abd||L|2.5|0|crm|de face;de côté
Linear Leg Press|presse linéaire|qua|fes,add|G|5|1|pre|leg
Hack Squat|hack squat|qua|fes,add|G|5|0|hsq|leg
V-Squat|squat en V|qua|fes,add|G|5|0|psq|leg
Reverse V-Squat|squat en V inversé|fes|qua,isc|G|5|0|hsi|
Pendulum-X Squat|pendulum squat|qua|fes,add|G|5|0|pen|sq
Super Squat Press|presse squat|qua|fes,add|G|5|1|psq|leg
Belt Squat|squat à la ceinture|qua|fes,add|G|5|0|bsq|sq
Glute Drive|poussée de hanches|fes|isc|G|5|0|hip|ht
Glute Ham Reverse Hyper|banc ischios et fessiers|isc|fes,lom|G|2.5|0|ghr|glute ham;reverse hyper
Assisted Nordic Ham|nordic curl assisté|isc||G|2.5|0|nor|
Seated Calf Raise|mollets assis|mol||L|2.5|1|mas|cal
Tibia Dorsi-Flexion|tibias|mol||L|2.5|1|tim|
Ground Base Jammer|poussée debout|avt|pec,tri|G|2.5|1|dla|
Ground Base Combo Twist|rotation du buste debout|abd||L|2.5|2|wdc|
Ground Base Squat High Pull|squat et tirage haut|qua|fes,tra|G|2.5|0|bsq|
Ground Base Multi-Squat|squat debout|qua|fes,add|G|5|0|bsq|sq
#Hammer Strength|Select, à poids guidés|hz|machine|Hammer Select
Fixed Pulldown|tirage vertical guidé|dos|bi|G|2.5|1|tvm|
Leg Extension|extension des jambes|qua||L|2.5|1|lex|
Leg Curl|flexion des jambes allongé|isc||L|2.5|1|lcl|lc
Seated Leg Curl|flexion des jambes assis|isc||L|2.5|1|lca|lc
Seated Leg Press|presse à cuisses assis|qua|fes|G|5|1|prh|leg
Hip And Glute|extension de hanche|fes|isc|G|2.5|2|kbm|
Standing Calf|mollets debout|mol||L|5|1|mdm|cal
Horizontal Calf|mollets à la presse|mol||L|5|1|mpr|cal
Chest Press|développé assis|pec|tri,avt|G|2.5|1|dcm|prs
Pectoral Fly|écarté assis|pec||L|2.5|1|ecm|
Shoulder Press|développé épaules|avt|tri,lat|G|2.5|1|dem|prs
Lateral Raise|élévations latérales|lat||L|2.5|1|elm|
Lat Pulldown|tirage vertical|dos|bi|G|2.5|0|tiv|lat
Seated Row|rowing assis|dos|arr,bi|G|2.5|1|rap|row
Bicep Curl|curl assis|bi||L|2.5|1|cpm|
Triceps Extension|extension triceps|tri||L|2.5|1|etm|
Assist Dip Chin|tractions et dips assistés|dos|bi,tri|G|2.5|0|trm|tractions;dips
Abdominal Crunch|crunch|abd||L|2.5|0|crm|
Back Extension|extension lombaire|lom||L|2.5|0|lbk|
Hip Abduction|abducteurs|fes||L|2.5|0|abm|abd
Hip Adduction|adducteurs|add||L|2.5|0|adm|
#Life Fitness|Insignia|li|machine|Life Fitness
Dual Axis Chest Press|développé assis à deux axes|pec|tri,avt|G|2.5|1|dcm|
Dual Axis Pulldown|tirage vertical à deux axes|dos|bi|G|2.5|1|tvm|
Abdominal Advanced|crunch machine|abd||L|2.5|0|crm|
Chest Press|développé assis|pec|tri,avt|G|2.5|1|dcm|prs
Pectoral Fly|écarté assis|pec||L|2.5|1|ecm|
Rear Deltoid|oiseau|arr|dos|L|2.5|1|oim|
Shoulder Press|développé épaules|avt|tri,lat|G|2.5|1|dem|prs
Lateral Raise|élévations latérales|lat||L|2.5|1|elm|
Pulldown|tirage vertical|dos|bi|G|2.5|1|tvm|prise large;prise neutre
Row|rowing assis|dos|arr,bi|G|2.5|1|rap|row
Assist Dip Chin|tractions et dips assistés|dos|bi,tri|G|2.5|0|trm|tractions;dips
Biceps Curl|curl assis|bi||L|2.5|1|cpm|
Triceps Extension|extension triceps|tri||L|2.5|1|etm|
Triceps Press|dips assis|tri|pec|G|2.5|0|dtm|
Abdominal|crunch|abd||L|2.5|0|crm|
Torso Rotation|rotation du buste|abd||L|2.5|2|rot|
Back Extension|extension lombaire|lom||L|2.5|0|lbk|
Arc Leg Press|presse|qua|fes,add|G|5|1|prh|leg
Leg Extension|extension des jambes|qua||L|2.5|1|lex|
Seated Leg Curl|flexion des jambes assis|isc||L|2.5|1|lca|lc
Leg Curl|flexion des jambes allongé|isc||L|2.5|1|lcl|lc
Glute|poussée fessiers|fes|isc|G|2.5|2|kbm|
Glute Bridge|pont fessier|fes|isc|G|5|0|hip|ht
Hip Abduction|abducteurs|fes||L|2.5|0|abm|abd
Hip Adduction|adducteurs|add||L|2.5|0|adm|
Calf Extension|mollets|mol||L|5|1|mpr|cal
#Matrix|Ultra|mx|machine|Matrix
Dependent Arm Curl|curl assis à deux bras|bi||L|2.5|0|cpm|
Triceps Extension|extension des triceps|tri||L|2.5|1|etm|
Abdominal Crunch|crunch machine|abd||L|2.5|0|crm|
Back Extension|extension du dos|lom|fes|L|2.5|0|lbk|
Rotary Torso|rotation du buste|abd||L|2.5|2|rot|
Prone Leg Curl|flexion des jambes allongé|isc||L|2.5|1|lcl|lc
Hip Thrust|poussée de hanches|fes|isc|G|5|0|hip|ht
Converging Chest Press|développé convergent|pec|tri,avt|G|2.5|1|dcm|prs
Pectoral Fly|écarté assis|pec||L|2.5|1|ecm|
Rear Delt|oiseau|arr|dos|L|2.5|1|oim|
Converging Shoulder Press|développé épaules convergent|avt|tri,lat|G|2.5|1|dem|prs
Lateral Raise|élévations latérales|lat||L|2.5|1|elm|
Diverging Lat Pulldown|tirage vertical divergent|dos|bi|G|2.5|1|tvm|prise large;prise neutre
Diverging Seated Row|rowing divergent|dos|arr,bi|G|2.5|1|rap|prise large;prise neutre
Biceps Curl|curl assis|bi||L|2.5|1|cpm|
Triceps Press|dips assis|tri|pec|G|2.5|0|dtm|
Leg Press|presse|qua|fes,add|G|5|1|prh|leg
Calf Press|mollets à la presse|mol||L|5|1|mpr|cal
Leg Extension|extension des jambes|qua||L|2.5|1|lex|
Seated Leg Curl|flexion des jambes assis|isc||L|2.5|1|lca|lc
Hip Abductor|abducteurs|fes||L|2.5|0|abm|abd
Hip Adductor|adducteurs|add||L|2.5|0|adm|
Glute|poussée fessiers|fes|isc|G|2.5|2|kbm|
#Matrix|Magnum|mg|disques|Matrix
Vertical Bench Press|développé assis à disques|pec|tri,avt|G|2.5|1|dcm|prs
Supine Bench Press|développé couché allongé à disques|pec|tri,avt|G|2.5|1|dcm|
Incline Bench Press|développé incliné à disques|pec|tri,avt|G|2.5|1|dim|
Vertical Decline Bench Press|développé décliné à disques|pec|tri|G|2.5|1|ddm|
Seated Lateral Raise|élévations latérales à disques|lat||L|2.5|1|elm|
Decline Pec Fly|écarté décliné à disques|pec||L|2.5|1|ecm|
Shoulder Press|développé épaules à disques|avt|tri,lat|G|2.5|1|dem|prs
Lat Pulldown|tirage vertical à disques|dos|bi|G|2.5|1|tvm|
Seated Row|rowing assis à disques|dos|arr,bi|G|2.5|1|rap|prise large;prise neutre
T-Bar Row|rowing T-bar|dos|arr,bi|G|2.5|0|rtb|prise neutre;prise large
Incline Lever Row|rowing incliné à levier|dos|arr,bi|G|2.5|0|rtb|
High Row|rowing haut à disques|dos|arr,tra,bi|G|2.5|1|rap|
Low Row|rowing bas à disques|dos|arr,bi|G|2.5|1|rap|
Elevated Biceps Curl|curl bras hauts à disques|bi||L|2.5|0|cas|
Ab Crunch Bench|crunch à disques|abd||L|2.5|0|crm|
45-Degree Leg Press|presse à 45 degrés|qua|fes,add|G|5|1|pre|leg
Hack Squat|hack squat|qua|fes,add|G|5|0|hsq|leg
Kneeling Leg Curl|flexion des jambes à genoux|isc||L|2.5|2|lcd|
Reclining Leg Extension|extension des jambes inclinée|qua||L|2.5|1|lex|
Standing Hip Abductor|abduction debout à disques|fes||L|2.5|2|abp|
Standing Calf|mollets debout à disques|mol||L|5|1|mdm|cal
Seated Calf|mollets assis à disques|mol||L|2.5|1|mas|cal
Glute Trainer|poussée de hanches à disques|fes|isc|G|5|0|hip|ht
Squat Lunge|squat et fentes à disques|qua|fes,add|G|5|1|psq|
Pendulum Squat|squat pendulaire|qua|fes,add|G|5|0|pen|leg
Belt Squat|squat à la ceinture|qua|fes,add|G|5|0|bsq|sq
Standing Hip Thrust|poussée de hanches debout|fes|isc|G|5|0|hip|
Reverse Back Extension|extension inversée du dos|fes|isc,lom|L|2.5|0|rhy|
#Matrix|Versa|mv|machine|Matrix
Converging Chest Press|développé convergent|pec|tri,avt|G|2.5|1|dcm|prs
Pec Fly|écarté assis|pec||L|2.5|1|ecm|
Rear Delt|oiseau|arr|dos|L|2.5|1|oim|
Converging Shoulder Press|développé épaules convergent|avt|tri,lat|G|2.5|1|dem|prs
Diverging Lat Pulldown|tirage vertical divergent|dos|bi|G|2.5|1|tvm|prise large;prise neutre
Diverging Seated Row|rowing divergent|dos|arr,bi|G|2.5|1|rap|prise large;prise neutre
Bicep Curl|curl assis|bi||L|2.5|0|cpm|
Triceps Press|dips assis|tri|pec|G|2.5|0|dtm|
Back Extension|extension du dos|lom|fes|L|2.5|0|lbk|
Abdominal|crunch assis|abd||L|2.5|0|crm|
Leg Press|presse et mollets|qua|fes,add|G|5|1|prh|leg
Leg Extension|extension des jambes|qua||L|2.5|1|lex|
Seated Leg Curl|flexion des jambes assis|isc||L|2.5|1|lca|lc
Hip Abductor|abducteurs|fes||L|2.5|0|abm|abd
Hip Adductor|adducteurs|add||L|2.5|0|adm|
Glute|poussée fessiers|fes|isc|G|2.5|2|kbm|
Multi Press|développé assis réglable|pec|tri,avt|G|2.5|0|dcm|
Lat Pulldown Seated Row|tirage vertical et rowing|dos|bi|G|2.5|0|tiv|
Bicep Tricep|curl et extension des bras|bi|tri|L|2.5|0|cpm|
Ab Low Back|crunch et extension du dos|abd|lom|L|2.5|0|crm|
Chin Dip Assist|tractions et dips assistés|dos|bi,tri|G|5|0|trm|
Leg Extension Leg Curl|extension et flexion des jambes|qua|isc|L|2.5|0|lex|
#gym80|Sygnum, à poids guidés|gs|machine|gym80
Dual Chest Press|développé assis bras indépendants|pec|tri,avt|G|2.5|1|dcm|
Dual Incline Chest Press|développé incliné bras indépendants|pec|tri,avt|G|2.5|1|dim|
Dual Shoulder Press|développé épaules bras indépendants|avt|tri,lat|G|2.5|1|dem|
Dual Lat Pulldown|tirage vertical bras indépendants|dos|bi|G|2.5|1|tvm|
Dual Seated Row|rowing assis bras indépendants|dos|arr,bi|G|2.5|1|rap|
Dual Leg Press|presse jambes indépendantes|qua|fes|G|5|1|prh|leg
Dual Adjustable Pulley|poulies réglables, écarté debout|pec||L|2.5|1|ecp|
Seated Chest Press|développé assis|pec|tri,avt|G|2.5|1|dcm|prs
Incline Chest Press|développé incliné|pec|tri,avt|G|2.5|1|dim|
Inner Chest Press|développé intérieur des pecs|pec|tri|G|2.5|1|dsm|
Butterfly|écarté bras tendus|pec||L|2.5|1|ecm|
Butterfly With Pads|écarté avec coussins|pec||L|2.5|1|ecm|
Chest Crossover|écarté croisé|pec||L|2.5|1|ecp|
Standing Chest Crossover|écarté croisé debout|pec||L|2.5|1|ecp|
Butterfly Reverse|oiseau|arr|dos|L|2.5|1|oim|
Shoulder Press|développé épaules|avt|tri,lat|G|2.5|1|dem|prs
Neck Press|développé derrière la nuque|avt|tri,lat|G|2.5|1|dem|
Shoulder Lateral Raise|élévations latérales|lat||L|2.5|1|elm|
Standing Lateral Raise|élévations latérales debout|lat||L|2.5|1|emd|
Lat Pulldown|tirage vertical|dos|bi|G|2.5|0|tiv|lat
Iso Lat|tirage vertical bras indépendants|dos|bi|G|2.5|1|tvm|
Seated Row|rowing appui poitrine|dos|arr,bi|G|2.5|1|rap|row
Seated Row sans appui|rowing assis sans appui|dos|arr,bi,lom|G|2.5|1|rps|row
Rowing Station|rowing à la poulie|dos|arr,bi|G|2.5|1|rps|row
Pull Over|pull-over|dos||L|2.5|0|pom2|
Chinning Dipping|tractions et dips assistés|dos|bi,tri|G|2.5|0|trm|tractions;dips
Dip Machine|dips assis|tri|pec|G|2.5|0|dtm|
Biceps Machine|curl pupitre|bi||L|2.5|1|cpm|
Biceps Horizontal|curl bras à l’horizontale|bi||L|2.5|1|cas|
Triceps Extension|extension triceps|tri||L|2.5|1|etm|
Triceps Overhead|extension triceps au-dessus de la tête|tri||L|2.5|1|eom|
Forearms|avant-bras|ava||L|2.5|0|gri|flexion;extension
Abdominal|crunch|abd||L|2.5|0|crm|
Lying Abdominal|crunch allongé|abd||L|2.5|0|crm|
Special Abdominal|crunch complet|abd||L|2.5|0|cma2|
Twister|rotation du buste|abd||L|2.5|2|rot|
Lower Back|extension lombaire|lom||L|2.5|0|lbk|
Seated Leg Press|presse assise|qua|fes,add|G|5|1|prh|leg
Lying Leg Press|presse allongée|qua|fes,add|G|5|1|prh|leg
Leg Extension|extension des jambes|qua||L|2.5|1|lex|
Lying Leg Curl|flexion des jambes allongé|isc||L|2.5|1|lcl|lc
Seated Leg Curl|flexion des jambes assis|isc||L|2.5|1|lca|lc
Standing Leg Curl|flexion des jambes debout|isc||L|2.5|2|lcd|
Bootymizer|poussée de hanches|fes|isc|G|5|0|hip|ht
Kneeling Glutes Kick|poussée fessiers à genoux|fes|isc|L|2.5|2|kbm|
Radial Glutes Kick|poussée fessiers arrondie|fes|isc|L|2.5|2|kbm|
Total Hip|hanche multidirection|fes|add|L|2.5|2|abp|extension arrière;abduction;adduction;flexion avant
Abduction|abducteurs|fes||L|2.5|0|abm|abd
Standing Abduction|abduction debout|fes||L|2.5|2|abp|
Adduction|adducteurs|add||L|2.5|0|adm|
Standing Calf Raise|mollets debout|mol||L|5|1|mdm|cal
Seated Calf Press|mollets assis|mol||L|2.5|1|mas|cal
Donkey Calf Raise|mollets âne|mol||L|5|0|mda|
#gym80|Pure Kraft, à disques|gp|disques|Pure Kraft
Strong Bench Press Dual|développé couché, version Strong|pec|tri,avt|G|2.5|1|dcm|
Strong Incline Bench Press Dual|développé incliné, version Strong|pec|tri,avt|G|2.5|1|dim|
Strong Decline Bench Press Dual|développé décliné, version Strong|pec|tri|G|2.5|1|ddm|
Strong Shoulder Press Dual|développé épaules, version Strong|avt|tri,lat|G|2.5|1|dem|
Strong Leg Press Dual|presse jambes indépendantes, version Strong|qua|fes|G|5|1|pre|leg
High Row Movable Handles|rowing haut à poignées mobiles|dos|arr,bi|G|2.5|1|rap|
Butterfly Inclined|écarté à 50 degrés|pec||L|2.5|1|ecm|
Leverage Squat|squat à levier|qua|fes|G|5|0|psq|sq
Standing Abduction|abduction debout à disques|fes||L|2.5|2|abp|
Standing Leg Extension|extension de jambe debout|qua||L|2.5|2|lex|
Bench Press Dual|développé couché bras indépendants|pec|tri,avt|G|2.5|1|dcm|
Seated Chest Press Dual|développé assis bras indépendants|pec|tri,avt|G|2.5|1|dcm|
Incline Chest Press Dual|développé incliné bras indépendants|pec|tri,avt|G|2.5|1|dim|
Decline Chest Press Dual|développé décliné bras indépendants|pec|tri|G|2.5|1|ddm|
Chest Butterfly Dual|écarté bras indépendants|pec||L|2.5|1|ecm|
Chest Crossover Dual|écarté croisé bras indépendants|pec||L|2.5|1|ecp|
Lying Inner Chest Dual|développé intérieur des pecs allongé|pec|tri|G|2.5|1|dsm|
Shoulder Press Dual|développé épaules bras indépendants|avt|tri,lat|G|2.5|1|dem|
Neck Press|développé derrière la nuque|avt|tri,lat|G|2.5|0|dem|
Viking Press|développé debout|avt|tri,lat|G|2.5|0|dla|
Shoulder Lateral Raise Dual|élévations latérales bras indépendants|lat||L|2.5|1|elm|
Standing Lateral Raise|élévations latérales debout|lat||L|2.5|1|emd|
Butterfly Reverse Dual|oiseau bras indépendants|arr|dos|L|2.5|1|oim|
Lat Pulldown Dual|tirage vertical bras indépendants|dos|bi|G|2.5|1|tvm|
High Row Dual|rowing haut bras indépendants|dos|arr,tra,bi|G|2.5|1|rap|
Seated Row Dual|rowing assis bras indépendants|dos|arr,bi|G|2.5|1|rap|prise neutre;prise large
Power Row Dual|rowing puissance bras indépendants|dos|arr,bi|G|2.5|1|rap|
Low Row|rowing bas|dos|arr,bi|G|2.5|1|rap|
Bent Over Row|rowing buste penché|dos|arr,bi,lom|G|2.5|0|rtb|
Rowing 55 degrés|rowing incliné à 55 degrés|dos|arr,bi|G|2.5|0|rtc|
T-Bar Row|rowing T-bar appui poitrine|dos|arr,bi|G|2.5|0|rtc|prise neutre;prise large
Pullover|pull-over|dos||L|2.5|0|pom2|
Biceps Curl|curl pupitre|bi||L|2.5|0|cpm|
Biceps Curl Dual|curl bras indépendants|bi||L|2.5|1|cpm|
Biceps Overhead|curl bras au-dessus de la tête|bi||L|2.5|0|cph2|
Triceps Dip Dual|dips assis bras indépendants|tri|pec|G|2.5|1|dtm|
Triceps Extension|extension triceps|tri||L|2.5|1|etm|
Overhead Triceps|extension triceps au-dessus de la tête|tri||L|2.5|0|eom|
Abdominal Crunch|crunch|abd||L|2.5|0|crm|
Rotating Ab Crunch|crunch avec rotation|abd||L|2.5|0|crm|de face;de côté
Lying Abdominal|crunch allongé|abd||L|2.5|0|crm|
Ab Swing|relevé de bassin|abd||L|2.5|0|cma2|
Leg Press 45 linéaire|presse à 45 degrés|qua|fes,add|G|5|1|pre|leg
Leg Press 45 pivot|presse à 45 degrés à pivot|qua|fes,add|G|5|1|pre|leg
Seated Leg Press Dual|presse assise jambes indépendantes|qua|fes,add|G|5|1|prh|leg
Vertical Leg Press|presse verticale|qua|fes,add|G|5|0|pre|leg
Hack Squat|hack squat|qua|fes,add|G|5|0|hsq|leg
Pendulum Squat|pendulum squat|qua|fes,add|G|5|0|pen|sq
Belt Squat|squat à la ceinture|qua|fes,add|G|5|0|bsq|sq
Squat Machine|machine à squat|qua|fes,add|G|5|0|psq|sq
Leg Extension|extension des jambes|qua||L|2.5|1|lex|
Lying Leg Curl|flexion des jambes allongé|isc||L|2.5|1|lcl|lc
Standing Leg Curl|flexion des jambes debout|isc||L|2.5|2|lcd|
Inverse Leg Curl|nordic curl guidé|isc||G|2.5|0|nor|
Deadlift Dual|soulevé de terre guidé|isc|fes,dos,lom|G|5|0|sdt|poignées tournantes;double poignée
Booty Booster|poussée de hanches|fes|isc|G|5|0|hip|ht
Gluteus Kick|poussée fessiers|fes|isc|L|2.5|2|kbm|
Abduction 3D|abducteurs|fes||L|2.5|0|abm|abd
Standing Multi-Joint|poussée de jambe debout|fes|isc,qua|G|2.5|2|kbm|
Standing Calf Raise 55|mollets debout incliné|mol||L|5|0|mdm|cal
Seated Calf Raise|mollets assis|mol||L|2.5|0|mas|cal
Donkey Calf|mollets âne|mol||L|5|0|mda|
Tibia Dorsi Flexion|tibias|mol||L|2.5|0|tim|
`;
const TGP=`
Chest Press|développé assis à disques|pec|tri,avt|G|2.5|1|dcm|prs
Incline Chest Press|développé incliné à disques|pec|tri,avt|G|2.5|1|dim|
Wide Chest Press|développé prise large à disques|pec|tri,avt|G|2.5|1|dcm|
Shoulder Press|développé épaules à disques|avt|tri,lat|G|2.5|1|dem|
Seated Dip|dips assis à disques|tri|pec|G|2.5|0|dtm|
Pulldown|tirage vertical à disques|dos|bi|G|2.5|1|tvm|
Row|rowing à disques|dos|arr,bi|G|2.5|1|rap|prise neutre;prise large
Low Row|rowing bas à disques|dos|arr,bi|G|2.5|1|rap|
Pullover|pull-over à disques|dos||L|2.5|0|pom2|
Biceps|curl pupitre à disques|bi||L|2.5|1|cpm|
Deadlift|soulevé de terre guidé|isc|fes,dos,lom|G|5|0|sdt|
Leg Press|presse à disques|qua|fes,add|G|5|1|pre|leg
Linear Leg Press|presse linéaire à disques|qua|fes,add|G|5|1|pre|leg
Hack Squat|hack squat à disques|qua|fes,add|G|5|0|hsq|leg
Belt Squat|squat à la ceinture|qua|fes,add|G|5|0|bsq|sq
Leg Extension|extension des jambes à disques|qua||L|2.5|1|lex|
Standing Leg Curl|flexion des jambes debout|isc||L|2.5|2|lcd|
Hip Thrust|poussée de hanches à disques|fes|isc|G|5|0|hip|ht
Rear Kick|poussée arrière à disques|fes|isc|G|2.5|2|kbm|
Standing Abductor|abduction debout à disques|fes||L|2.5|2|abp|
T-Bar Row|rowing T-bar|dos|arr,bi|G|2.5|0|rtb|prise neutre;prise large
Calf|mollets à disques|mol||L|5|1|mdm|cal
Seated Calf|mollets assis à disques|mol||L|2.5|1|mas|cal
`;
const vlist=v=>(VA[v]||v||'').split(';').filter(Boolean);
const EX={};
EXR.trim().split('\n').forEach(l=>{const[id,n,m,s,mt,r,st,u,c,v]=l.split('|');EX[id]=[n,m,s?s.split(','):[],mt,r==='G'?G:L,+st,c,{u:+u,v:vlist(v)}]});
const tgAdd=(line,mod,mt,d)=>{const[f,m,s,r,st,u,c,v]=d.split('|');EX['tg'+line.replace(/[^A-Z0-9]/g,'')+'_'+mod.toLowerCase().replace(/[^a-z]/g,'')]=[mod+' '+line,m,s?s.split(','):[],mt,r==='G'?G:L,+st,EX[c][6],{u:+u,v:vlist(v),f,tg:line,br:'Technogym',bs:c}]};
for(const l in TGL)TGL[l][1].split(',').forEach(m=>tgAdd(l,m,TGL[l][0],TGM[m]));
TGP.trim().split('\n').forEach(l=>{const i=l.indexOf('|');tgAdd(PS,l.slice(0,i),'disques',l.slice(i+1))});
{let B;BRR.trim().split('\n').forEach(l=>{if(l[0]==='#'){B=l.slice(1).split('|');return}const[mod,f,m,c2,r,st,u,c,v]=l.split('|');EX[B[2]+'_'+mod.toLowerCase().replace(/[^a-z]/g,'')]=[mod+' '+B[4],m,c2?c2.split(','):[],B[3],r==='G'?G:L,+st,EX[c][6],{u:+u,v:vlist(v),f,tg:B[1],br:B[0],bs:c}]})}
const BR=['Technogym','Hammer Strength','gym80','Life Fitness','Matrix'];
// séances : [titre, type, focus, [[tours, exo1, exo2]...]]
