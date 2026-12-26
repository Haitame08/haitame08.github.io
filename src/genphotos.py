# photo officielle de chaque machine : affichée depuis le site de la marque, jamais copiée
import json,re
t=open('modeles.js').read().split('\n')[1]
M=json.loads(t[len('const MD='):].rstrip(';'))
P={}
# Technogym : chemin après /default/
for k,v in M.items():
    if k.startswith('tgPS_') and v[1]: P[k]='T'+f"product/{v[1]}/{v[2][:-5]}_gallery01.jpg"
S='standing-calf dw5e85e382/product/MN5P/selection-900-standing-calf-MN5-white.jpg|glute-press dwaebfc338/product/MN4P/selection-900-glute-press-MN4-white.jpg|hip-thrust dw8bef9e2c/product/MNP2/selection-900-hip-thrust-MN2-white.jpg|prone-leg-curl dw4f66349c/product/MNUP/selection_pro_prone_leg_curl_related_2.jpg|abdominal-crunch dw16dbc2c5/product/MNBP/selection_pro_abdominal_crunch_related_1.jpg|reverse-fly dwc84ee5a7/product/MNXP/selection_pro_reverse_fly_related_2.jpg'
D={a.split()[0].replace('-',''):a.split()[1] for a in S.split('|')}
for k,v in M.items():
    if k.startswith('tgS900_') and v[1]:
        s=k[7:]; nm=v[0].replace('Selection 900 ','').lower().replace(' ','_')
        P[k]='T'+(D.get(s) or f"product/{v[1]}/selection_900_{nm}_related.jpg")
P['tgS900_pulldown']='Tdw1e7c822e/product/MNVP/selection_900_pulldown_related.jpg'
P['tgS_upperback']='TdwaAb'
P['tgS_upperback']='Tdwaab4bb56/product/MN1P/selection_900_upper_back_related.jpg'
A='''abductor dw01de3236/product/MK18EH/abductor_artis_related_9.jpg
legcurl dw02ed8f4d/product/MK90EH/MK90EH-gallery01.jpg
legextension dw7a6d46ff/product/MK91EH/MK91EH-gallery01.jpg
pectoral dw36a1e928/product/MK13EH/pectoral_artis_related_9.jpg
squat dw8aba0929/product/MK16EH/squat_artis_related_9.jpg
rotarytorso dw329e1969/product/MK50EH/rotary_artis_related_9.jpg
shoulderpress dw85b3d9d8/product/MK69EH/shoulder_artis_related_9.jpg
legpress dw303d90de/product/MK51EH/legpress_artis_related_9.jpg
chestpress dwd8fc7c81/product/MK70EH/chest_artis_related_9.jpg
armcurl dw4759eb46/product/MK92EH/arm_curl_artis_related_9.jpg
lowrow dwfa04fa04/product/MK80EH/lowrow_artis_related_9.jpg
verticaltraction dw045558d3/product/MK71EH/vertical_artis_related_9.jpg
latmachine dw9710efde/product/MK12EH/latmachine_artis_related_9.jpg
multihip dw9db5884e/product/MK67EH/multihip_artis_related_9.jpg
reardeltrow dw627cda4a/product/MK46EH/reardeltrow_artis_related_9.jpg
lowerback dwd5ff75c9/product/MK58EH/lowerback_artis_related_9.jpg
totalabdominal dwf985b681/product/MK83EH/totalabdominal_artis_related_9.jpg
adductor dwec222eef/product/MK17EH/adductor_artis_related_1.jpg
armextension dwa29c4370/product/MK45EH/arm_ext_artis_related_9%5B1%5D.jpg'''
for l in A.split('\n'):a,b=l.split();P['tgA_'+a]='T'+b
B='''armcurl dw2cc70b85/product/MM92/Biostrength-Arm-curl-white.jpg
lowerback dw27307c24/product/MM58/Biostrength-lower-back-pdp-white.jpg
lowrow dwcd03b2c0/product/MM80/Biostrength-low-row-white.jpg
armextension dw9749e14d/product/MM45/Biostrength-arm-extension-pdp-white.jpg
abductor dw033880ff/product/MM18/Biostrength-Abductor-pdp-white.jpg
verticaltraction dwd0235ac4/product/MM71/Biostrength-vertical-trcation-white.jpg
shoulderpress dw5c7f3517/product/MM69/Biostrength-shoulder-press-pdp.jpg
chestpress product/MM70/Biostrength-chest-press-pdp-white.jpg
adductor dw0b7fef58/product/MM17/Biostrength-Adductor-pdp-white.jpg
legcurl dw6bb87be2/product/MM90/Biostrength-leg-curl-white-pdp.jpg
reversefly dw22478229/product/MM31/Biostrength-reverse-fly-pdp-white.jpg
legextension dw53ab32db/product/MM91/Biostrength-leg-extension-pdp-white.jpg
pectoral dw98a60130/product/MM13/Biostrength-pectoral-pdp-white%5B1%5D.jpg
totalabdominal dw58efe452/product/MM83/Biostrength-total-abdominal-white.jpg
legpress dwcf8f350f/product/MM51/Biostrength-leg-press-pdp-white.jpg'''
for l in B.split('\n'):a,b=l.split();P['tgB_'+a]='T'+b
# gym80 : nom de fichier dans uploads/2025/07
G='''3001_Beinstrecker 3002_Beinbeuger_Liegend 3003_beinbeuger_sitzend 3004_gluteus_kick_Kniend 3005_gluteus_kick_radial 3006_kickmaschine 3007_rueckenstrecker 3008_klappsitz 3010_bizepsmaschine 3011_trizepsmaschine 3012n_ueberzugmaschine 3013_beinbeuger_stehend 3014_brustmaschine 3016_brustpresse 3017_klimmzug-barrenmaschine 3018_wandenmaschine_stehend 3020_rueckenzugmaschine 3021_butterfly_mit_pads 3022_butterfly 3023n_schraegbank 3025_butterfly_reverse 3027_wandenpresse_sitzend 3028_abduktionsmaschine 3029_addunktionsmaschine 3030_beinpresse_sitend 3031_beinpresse_liegend 3032_schulterpresse 3034_klappsitz_liegend 3036_dipmaschine 3037_bauchmuskelmaschine 3038_rueckensterecker 3039_rudermaschine_ohne_brustpolster 3040_rudermaschine 3041_brustpresse_dual 3042_schraegbank_dual 3043_schultepresse_dual 3044_rueckenzugmaschine_dual 3045_rundermaschine_dual 3046_beinpresse_dual 3047_iso_lat 3050_seithebemaschine 3069_stehende_abduktion 3071_unterarmmaschin 3094_donkey_calf_raise 3095_trizeps_ueberkopf 3096_neckpress 3097_inner_chest_press 3098_bizeps_horizontal 3225_rotationsrmaschine 4016_ruderstation 4018_pure_kraf_rundermaschine_t-bar 4023_pure_kraft_45_grad_beinpresse 4026_pure_kraft_wadnenmaschine_sitzend 4034_dual_verstellbarer_seilzug 4159n_pure_kraft_hackenschmidt 4307_pure_kraft_bauchmuskelbank 4311_rueckenzugmaschine_dual 4314_pure_kraft_beinpresse_sitzend_dual 4317_pure_kraf_bauchmuskelmaschine_abswing 4318_pure_kraf_bodenhantel_multi-grip 4319_low_row 4320_pure_kraft_schultermaschine_dual 4321_pure_kraft_gluteus_kick_maschine 4322_pure_kraft_rudermaschine_sitzend_dual 4324_pure_kraft_45_grad_pivot_beinpresse 4325_pure_kraft_seithebemaschine_dual 4326_pure_kraf_brustmaschine_dual 4327_pure_kraft_power_row_dual 4328_pure_kraft_bankdrueckmaschine_sitzend_dual 4329n_pure_kraft_schraegbank_dual 4331_pure_kraft_drueckbank_liegend_dual 4332_pure_kraft_deadlift_drehgriffe_dual 4335_pure_kraft_triyeps_dip_maschine_dual 4336n_pure_kraft_beinstreckermaschine 4337n_pure_kraft_beinbeuegermachine 4338n_pure_kraft_bizepsmaschine 4339n_pure_kraft_trizepsmaschine 4340_pure_kraft_high_row_dual 4341_pure_kraft_butterfly_dual 4342n_pure_kraft__klappsitz 4343_pure_kraft_bauchmuskelmaschine_crunch 4344_pure_kraft_butterfly_reverse_dual 4345_pure_kraft_55_grad_wadenmaschine 4346_pure_kraft_negativdrueckbank_dual 4348_pure_kraft_tibialismaschine_sitzend 4350n_pure_kraft_ueberzugmaschine 4352_pure_kraft_booty_booster 4353n_pendulum_squat 4354_pure_kraft_vertikale_beinpresse 4355_pure_kraft_bizepsmaschine_dual 4360_pure_kraft_belt_squat 4361_pure_kraft_strong_beinpresse 4362_pure_kraft_strong_negativdrueckbank 4363_pure_kraft_strong_schulterdrueckmaschine 4364_pure_kraft_strong_drueckbank 4365_pure_kraft_strong_schraegbank 4366_pure_kraft_bizeps_ueberkopf 4371_neckpress 4372_multigelenk 4373_beinbeuger_stehend 4374_stehende_abduktion 4375_inverse_leg_curl 4376_inner_chest_liegend 4379_trizeps_ueberkopf 4380_pure_kraft_donkey_calf 4382_highrow_mit_beweglichen_griffen 4388_viking_press 4416_bootymizer'''.split()
g={x.split('_')[0]:'G'+x for x in G}
U='https://gym80.de/wp-content/uploads/'
g.update({'4389':'g2026/04/gym80_4389_leverage_squat_overview.webp','4390':'g2026/04/gym80_4390_pure_kraft_butterfly_50_overview.webp','4392':'g2026/04/gym80_4392_pure_kraft_standing_leg_extension_overview.webp','4038n':'g2026/04/gym80_4038n_pure_kraft_squat_machine_NC_overview.webp','3099':'g2025/11/3099_standing_shoulder_lateral_raise_NC.webp','3121':'g2026/03/gym80_3121_standing_chest_crossover_machine_NC_overview.webp','4383':'g2026/03/gym80_4383_pure_kraft_55_degree_rowing_machine_NC_overveiw.webp','4384':'g2026/03/gym80_4384_pure_kraft_abduction_3d_NC_overview.webp','4385':'g2026/03/gym80_4385_standing_shoulder_lateral_raise_NC_side.webp'})
for k,v in M.items():
    if k[:3]in('gs_','gp_'):
        r='4371' if k=='gp_neckpress' else v[1].lower()
        if r in g:P[k]=g[r]
        else:print('gym80 sans photo',k,r)
# Life Fitness et Hammer Strength : chemin après LifeFitnessImages/
I='Equipment/Strength/Selectorised/Insignia%20Series/'
L={'li_chestpress':I+'Insignia%20Chest%20Press/LF-INSIGNIA-Chest-Press-Black-Thumbnail.png','li_pectoralfly':I+'Insignia%20Pectoral%20Fly%20Read%20Deltoid/LF-INSIGNIA-Pectoral-Fly-Rear-Deltoid-Black-Thumbnail.png','li_shoulderpress':I+'Insignia%20Shoulder%20Press/LF-INSIGNIA-Shoulder-Press-Black-Thumbnail.png','li_abdominaladvanced':I+'Insignia%20Dual%20Abdominal%20Advanced/Selectorized-Insignia-Dual-Abdominal-Advanced-1.png','li_arclegpress':I+'Insignia%20Dual%20Arc%20Leg%20Press/LF-INSIGNIA-Arc-Leg-Press-Black-Thumbnail.png','li_glutebridge':I+'Strength-Insignia-Series-Glute-Bridge.png','li_dualaxischestpress':I+'Insignia%20Dual%20Axis%20Chest%20Press/LF-INSIGNIA-Chest-Press-Dual-Axis-Black-Thumbnail.png','li_dualaxispulldown':I+'Insignia%20Dual%20Axis%20Pulldown/LF-INSIGNIA-Pulldown-Dual-Axis-Black-Thumbnail.png','hi_isotbarrow':'Equipment/Strength/Plate-Loaded/Iso-Lateral%20-%20T-Bar%20Row%20(IL-TBR)/Hammer-Strength-t-bar-row-render.webp','hp_reversevsquat':'Equipment/Strength/Plate-Loaded/V-Squat/Reverse%20V-Squat%20(PL-RVSQ)/Reverse-V-Squat-(PL-RVSQ)-Render.webp'}
L['li_reardeltoid']=L['li_pectoralfly']
for l in '''li_lateralraise 427-253-lateral-raise.png
li_pulldown 291-66-pulldown.png
li_row 405-232-row.png
li_assistdipchin 322-995-assist-dip-chin.png
li_bicepscurl 459-241-biceps-curl.png
li_tricepsextension 254-79-insignia-series-triceps-extension.png
li_tricepspress 448-906-triceps-press.png
li_abdominal 43-047-insignia-series-abdominal-1-.jpg
li_torsorotation 413-701-torso-rotation.png
li_backextension 42-118-insignia-series-back-extension-1-.jpg
li_legextension 42-794-insignia-series-leg-extension-1-.jpg
li_seatedlegcurl 437-994-seated-leg-curl.png
li_legcurl 349-22-leg-curl.png
li_glute 404-431-glute.png
li_hipabduction 346-14-insgnia-haa-12-17-2021-1-.png
li_hipadduction 419-678-hip-adduction.png
li_calfextension 42-411-insignia-series-calf-extension-1-.jpg
hi_legpress 397-33-hs-plate-loaded-iso-lateral-leg-press-l.png
hz_chestpress 26-789-hammer-strength-select-chest-press-image-new.jpg
hz_assistdipchin 208-949-hammer-strength-select-assist-dip-image.png
hz_bicepcurl 28-614-hammer-strength-select-biceps-curl-image-new.jpg
hz_fixedpulldown 28-055-hammer-strength-select-fixed-pulldown-image-new.jpg
hz_latpulldown 20-483-hammer-strength-select-lat-pulldown-image-new.jpg
hz_lateralraise 31-695-hammer-strength-select-lateral-raise-image.jpg
hz_seatedrow 27-21-hammer-strength-select-seated-row-image-new.jpg
hz_shoulderpress 28-421-hammer-strength-select-shoulder-press-image-new.jpg
hz_tricepsextension 27-118-hammer-strength-select-triceps-extension-image-new.jpg
hz_pectoralfly 23-02-hammer-strength-select-pectoral-fly-image-new.jpg
hz_abdominalcrunch 24-774-hammer-strength-select-abdominal-crunch-image-new.jpg
hz_backextension 31-362-hammer-strength-select-back-extension-image-new.jpg
hz_hipabduction 29-76-hammer-strength-select-hip-abduction-image-new.jpg
hz_hipadduction 31-16-hammer-strength-select-hip-adduction-image-new.jpg
hz_hipandglute 26-198-hammer-strength-select-hip-and-glute-image-new.jpg
hz_horizontalcalf 31-244-hammer-strength-select-horizontal-calf-image-new.jpg
hz_legcurl 28-585-hammer-strength-select-leg-curl-image-new.jpg
hz_legextension 27-028-hammer-strength-select-leg-extension-image-new.jpg
hz_seatedlegpress 32-082-hammer-strength-select-seated-leg-press-image-new.jpg
hz_standingcalf 28-173-hammer-strength-select-standing-calf-image-new.jpg
hz_seatedlegcurl 29-496-hammer-strength-select-seated-leg-curl-image.jpg'''.split('\n'):a,b=l.split();L[a]='MediaSync/'+b
for l in '''hi_benchpress Bench%20Press/Strength-PlateLoaded-IsoLateral-BenchPress-9.png
hi_horizontalbenchpress Horizontal%20Bench%20Press/Strength-PlateLoaded-IsoLateral-HorizontalBenchPress-8.png
hi_inclinepress Iso%20Lateral%20Incline%20Press/Strength-PlateLoaded-IsoLateralInclinePress-8.png
hi_superinclinepress Super%20Incline%20Press/Strength-PlateLoaded-SuperInclinePress-Thumbnail-1.png
hi_widechest Wide%20Chest/Strength-PlateLoaded-IsoLateral-WideChest-Thumbnail-1.png
hi_shoulderpress Iso-Lateral%20Shoulder%20Press/Strength-PlateLoaded-IsoLateralShoulderPress-Render-2.png
hi_row Iso-Lateral%20Row/Strength-PlateLoaded-IsoLateral-Row-Thumbnail-1.png
hi_lowrow Iso-Lateral%20Low%20Row/Strength-PlateLoaded-IsoLateralLowRow-8.png
hi_highrow High%20Row/Strength-PlateLoaded-IsoLateral-HighRow-7.png
hi_widepulldown Iso-Lateral%20Wide%20Pulldown/Strength-PlateLoaded-IsoLateralWidePulldown-Render-2.png
hi_legcurl Iso-Lateral%20Leg%20Curl/Strength-PlateLoaded-IsoLateralLegCurl-8.png
hi_kneelinglegcurl Kneeling%20Leg%20Curl/Strength-PlateLoaded-IsoLateral-KneelingLegCurl-Thumbnail-1.png
hi_dyrow DY%20Row/Strength-PlateLoaded-IsoLateral-DYRow-Thumbnail-1.png
hi_legextension Iso-Lateral%20Leg%20Extension/Strength-PlateLoaded-IsoLateralLegExtension-8.PNG
hp_superfly Super%20Fly/Strength-PlateLoaded-SuperFly-Thumbnail-1.png
hp_lateralraise Lateral%20Raise/Strength-PlateLoaded-LateralRaise-Thumbnail-1.png
hp_tbarrow T-Bar%20Row/Strength-PlateLoaded-TBarRow-Render-1.png
hp_pullover Pullover/Strength-PlateLoaded-Pullover-Thumbnail-1.png
hp_seatedbiceps Seated%20Biceps/Strength-PlateLoaded-SeatedBiceps-Thumbnail-1.png
hp_seateddip Seated%20Dip/Strength-PlateLoaded-SeatedDip-Thumbnail-1.png
hp_seatedstandingshrug Seated%20Standing%20Shrug/Seated-Standing-Shrug-1.PNG
hp_gripper Gripper/Strength-PlateLoaded-Gripper-Thumbnail-1.png
hp_abdominalobliquecrunch Abdominal%20Oblique%20Crunch/Strength-PlateLoaded-AbObCr-10.png
hp_linearlegpress Linear%20Leg%20Press/Strength-PlateLoaded-LinearLegPress-Thumbnail-1.png
hp_hacksquat Hack%20Squat/LF-Hack-Squat-Render.png
hp_pendulumxsquat Pendulum-X%20Squat/Strength-PlateLoaded-PendulumXSquat-Thumbnail-1.png
hp_supersquatpress Super%20Squat%20Press/Strength-PlateLoaded-SuperSquatPress-Render.png
hp_beltsquat Belt%20Squat/Strength-PlateLoaded-BeltSquat-7.png
hp_glutedrive Glute%20Drive/Strength-PlateLoaded-GluteDrive-8.png
hp_glutehamreversehyper Glute%20Ham%20Reverse%20Hyper/Strength-PlateLoaded-GluteHamReverseHyper-Render-2.png
hp_assistednordicham Assisted%20Nordic%20Ham/Strength-PlateLoaded-AssistedNordicHam-Thumbnail-1.png
hp_seatedcalfraise Seated%20Calf%20Raise/Strength-PlateLoaded-SeatedCalfRaise-8.png
hp_tibiadorsiflexion Tibia%20Dorsi%20Flexion/Strength-PlateLoaded-TibiaDorsiFlexion-8.png
hp_groundbasejammer Jammer/Strength-PlateLoaded-GroundBase-Jammer-9.png
hp_groundbasecombotwist Ground%20Base%20Combo%20Twist/Strength-PlateLoaded-GroundBase-ComboTwist-10.png
hp_groundbasesquathighpull Squat%20-%20High%20Pull/Strength-PlateLoaded-SquatHighPull-6.png
hp_groundbasemultisquat Multi-Squat/Strength-PlateLoaded-GroundBase-MultiSquat-10.png'''.split('\n'):a,b=l.split();L[a]='Equipment/Strength/Plate-Loaded/'+b
L['hi_declinechestpress']='MediaSync/474-94-plate-loaded-isolateral-declinepress-4882.png';L['hi_frontlatpulldown']='MediaSync/290-064-download-2-copy.png'
for a,b in L.items():P[a]='L'+b
P.update(json.load(open('ph_matrix.json')));P['tgS_multihip']='Tdw7064aeba/product/MNDP/selection_900_multihip_related.jpg'
UL=dict(l.split() for l in '''S13 323e9e0156e491ca216b7354178d3a4c87d38676
S21 7704d5824a6b9afdf730d8b3d502d22ea1e47438
S22 9d5891d4b3fe860ca0e5cc8294ce5772779b348a
S23 bfc84f186e8d50e62ceb36869b62919ee94579ab
S33 e74ad7913759f0a6141d9629e704fc7af149d391
S34 388229737c02e4a675585fd2f38a4550d302ba7e
S40 edcf820acb4edc7e1934c3a6f318ab4cfb5a5047
S41 d32cd2f05533ded8022aae58ed84ba78fa405df4
S42 c4a1be1cbfde27c09852c3e2815c5d3678a702a8
S45 e680d9c7abd9a90ac03afe477010e4a4232d900d
S51 be2350b57e5cfcb37ac03bd6e329b0e95575a84e
S52 87d48414e2f5d5e820b331f12ae04e8aa4da6eb9
S55 7abba6f04271b11d85d6a12a0428cb05bf53bd80
S70 f3f2fe3a5b7cefd6c5363719614834d312ee0253
S71 44f487d03d6a5cb42e5192dc250cfab31bb4f4dd
S72 c6634bc030c9577d30b7087f5057a45aec845ccc
S73 6f9d3ecd61ff3ea390fb25871eaaeb55782f2152
S74 8781392e7ba72bdc5c80ca38f40ca95c44f2b6df
S75 edd0fcf9258634765093efe3e01f8f364441e3e4
S77 4d71377dca53c7015169793518736ad4c1186d73
S78 42321373128817ad521e11c54753240a7e2d984d
S79 7009f01e67a38682b80793e4a115254c9a852db2'''.split('\n'))
for k,v in M.items():
    if k.startswith('mx_') and v[1].startswith('G7-') and v[1][3:] in UL:P[k]='M'+UL[v[1][3:]]
P={k:v for k,v in P.items() if k in M}
JS='''const PHB={T:'https://webapi-prod.technogym.com/dw/image/v2/BFLQ_PRD/on/demandware.static/-/Sites-tg-catalog-master/default/',G:'https://gym80.de/wp-content/uploads/2025/07/',g:'https://gym80.de/wp-content/uploads/',L:'https://www.lifefitness.com/Kentico13CoreBase/media/LFMedia/LifeFitnessImages/',M:'https://assets.jhtbrand.co/files/product/'};
const pho=(id,g)=>{const p=PHO[id]||(/^[MTGLg]/.test(id)&&id.length>30?id:'');if(!p)return'';const t=p[0],r=p.slice(1);return PHB[t]+(t==='T'?r+`?sw=${g?900:340}&sh=${g?900:340}&q=80`:t==='G'?r+`_NC-${g?'1024x640':'300x188'}.webp`:t==='L'?r+`?w=${g?900:340}`:t==='M'?r+'/':r)};'''
if __name__=='__main__':
    open('photos.js','w').write('// photo officielle : T Technogym, G/g gym80, L Life Fitness et Hammer Strength, M Matrix\nconst PHO='+json.dumps(P,separators=(',',':'),ensure_ascii=False)+';\n'+JS+'\n')
    miss=[k for k,v in M.items() if k not in P and not(v[3] and v[4]=='of')]
    print(len(P),'photos ; sans rien :',miss)
    h='<!DOCTYPE html><meta charset=utf-8><meta name=robots content=noindex><title>verif</title><style>body{margin:4px;font:10px sans-serif}div{display:inline-block;width:150px;height:128px;margin:2px;border:1px solid #ccc;vertical-align:top;overflow:hidden}img{width:150px;height:104px;object-fit:contain}</style><p id=b>...</p><main></main><script>'+open('photos.js').read()+'''
const q=new URLSearchParams(location.search),K=Object.keys(PHO).filter(k=>k.startsWith(q.get('p')||'')),bad=[];let n=0;const S=q.get('n')|0,E=K.slice(S,S+63);
E.forEach(k=>{const d=document.createElement('div'),i=new Image;i.onload=()=>{n++;if(n===E.length)fin()};i.onerror=()=>{bad.push(k);n++;if(n===E.length)fin()};i.src=pho(k,q.get('g'));d.append(i,document.createElement('br'),k);document.querySelector('main').append(d)});
function fin(){b.textContent='FINI '+E.length+' KO: '+bad.join(' ')}</script>'''
    pass
