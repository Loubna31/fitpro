// ==================== PHOTOS ====================
const PHOTOS = {
  squat:     'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&h=120&fit=crop&auto=format',
  barbell:   'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=200&h=120&fit=crop&auto=format',
  dumbbell:  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=200&h=120&fit=crop&auto=format',
  cable:     'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=120&fit=crop&auto=format',
  machine:   'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=200&h=120&fit=crop&auto=format',
  kettlebell:'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&h=120&fit=crop&auto=format',
  band:      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&h=120&fit=crop&auto=format',
  pullup:    'https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=200&h=120&fit=crop&auto=format',
  cardio:    'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=200&h=120&fit=crop&auto=format',
  bench:     'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=200&h=120&fit=crop&auto=format',
  hip:       'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=200&h=120&fit=crop&auto=format',
  yoga:      'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=200&h=120&fit=crop&auto=format',
  lunge:     'https://images.unsplash.com/photo-1594737626072-90dc274bc2bd?w=200&h=120&fit=crop&auto=format',
  stepup:    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&h=120&fit=crop&auto=format',
  gym:       'https://images.unsplash.com/photo-1517838277336-5394bfb60b01?w=200&h=120&fit=crop&auto=format',
};

// ==================== HELPERS ====================
const D = (label,name,emoji,ex)=>({label,name,emoji,ex});
const R = (label,name,emoji)=>({label,name,emoji,rest:true});
const E = (name,tip,sets,reps,rest,p)=>({name,tip,sets,reps,rest,p});

// ==================== PROGRAMS ====================
// PROG[goal] = array of 4 weeks. Each week: {label, days[]}
const PROG = {
gain:[
// ── SEMAINE 1 ── Force de base
{label:'S1 — Force',days:[
  D('Lun','Jambes','🦵',[
    E('Squat barre','Dos droit, genoux dans l\'axe des pieds','4','8-10','90s','squat'),
    E('Presse à cuisses','Pieds écartés largeur épaules','3','10-12','75s','machine'),
    E('Fentes marchées halt.','Grand pas, genou avant à 90°','3','12/jambe','60s','lunge'),
    E('Leg curl couché','Ischio-jambiers, contraction finale','3','12-15','60s','machine'),
    E('Extensions quad.','Machine, tempo lent en descente','3','15','60s','machine'),
    E('Mollets debout','Amplitude complète, pause haute','4','20','45s','gym'),
  ]),
  D('Mar','Dos & Biceps','💪',[
    E('Tractions pronation','Barre fixe ou assistée','4','6-10','90s','pullup'),
    E('Rowing barre','Dos parallèle au sol, tirez nombril','3','8-10','90s','barbell'),
    E('Tirage horizontal câble','Coudes rentrés, serrez omoplates','3','10-12','75s','cable'),
    E('Tirage poulie haute','Grande poulie, prise large','3','12','60s','cable'),
    E('Curl haltères alternés','Supination en remontant','3','12/bras','60s','dumbbell'),
    E('Curl marteau','Prise neutre, cible long biceps','3','12','60s','dumbbell'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Triceps','🎯',[
    E('Développé militaire barre','Debout, gainage solide','4','8-10','90s','barbell'),
    E('Élévations latérales halt.','Légèrement fléchi, contrôle descente','3','15','60s','dumbbell'),
    E('Élévations frontales halt.','Alternées, bras légèrement fléchi','3','12','60s','dumbbell'),
    E('Oiseau deltoïdes post.','Penché, coudes semi-fléchis','3','15','60s','dumbbell'),
    E('Dips triceps (barres)','Corps droit, coudes serrés','3','10-15','75s','gym'),
    E('Extension triceps câble','Corde ou barre droite, coudes fixes','3','15','60s','cable'),
  ]),
  D('Ven','Pectoraux','🫁',[
    E('Développé couché barre','Omoplates serrées, descente contrôlée','4','6-10','90s','bench'),
    E('Développé incliné halt.','Banc 30-45°, étire en bas','3','10-12','75s','dumbbell'),
    E('Écarté câble croisé','Contraction maximale en haut','3','12-15','60s','cable'),
    E('Pompes déclinées','Pieds sur banc, corps droit','3','max','60s','gym'),
    E('Pec deck machine','Chemin guidé, coudes à hauteur épaules','3','15','60s','machine'),
  ]),
  D('Sam','Full Body & Cardio','🏃',[
    E('Burpees','Explosif à la montée','3','12','60s','cardio'),
    E('Kettlebell swing','Poussée hanches, bras relâchés','4','15','60s','kettlebell'),
    E('Mountain climbers','Gainage solide, genoux poitrine','3','20/jambe','45s','yoga'),
    E('Box jumps','Réception amortie, genoux fléchis','3','8','75s','stepup'),
    E('Gainage planche','Corps aligné, respiration lente','3','45s','30s','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 2 ── Hypertrophie
{label:'S2 — Hypertrophie',days:[
  D('Lun','Jambes','🦵',[
    E('Squat bulgare','Pied arrière sur banc, descente profonde','4','10/jambe','75s','lunge'),
    E('Leg press incliné 45°','Pieds hauts pour fessiers & ischio','3','12','75s','machine'),
    E('Deadlift roumain halt.','Hanches en arrière, dos droit','3','12','75s','dumbbell'),
    E('Leg curl assis','Genou à 90°, contraction iso','3','15','60s','machine'),
    E('Fentes latérales','Haltère, jambe droite en extension','3','12/jambe','60s','lunge'),
    E('Mollets assis machine','Genoux à 90°, soléaire ciblé','4','20','45s','machine'),
  ]),
  D('Mar','Dos & Biceps','💪',[
    E('Tractions supination','Prise serrée, biceps très sollicités','4','8','90s','pullup'),
    E('Rowing haltère unilatéral','Appui sur banc, coude haut en fin','3','12/bras','75s','dumbbell'),
    E('Tirage bas câble (prise serrée)','Coudes rentrés vers les hanches','3','12','60s','cable'),
    E('Pull-over haltère','Dos sur banc, bras tendus en arc','3','12','60s','dumbbell'),
    E('Curl barre EZ','Prise semi-pronée, moins de tension tendons','3','12','60s','barbell'),
    E('Curl concentré','Coude sur cuisse, isolation totale','3','12/bras','60s','dumbbell'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Triceps','🎯',[
    E('Développé Arnold haltères','Rotation du poignet en montant','4','10','75s','dumbbell'),
    E('Élévations latérales câble','Tension constante tout le mouvement','3','15','60s','cable'),
    E('Upright row haltères','Coudes au-dessus des épaules','3','12','60s','dumbbell'),
    E('Rear delt fly machine','Machine pour deltoïdes postérieurs','3','15','60s','machine'),
    E('Kickback triceps halt.','Bras parallèle au sol, extension complète','3','12/bras','60s','dumbbell'),
    E('French press haltères','EZ ou haltère, coudes fixes','3','12','60s','dumbbell'),
  ]),
  D('Ven','Pectoraux','🫁',[
    E('Développé couché halt.','Prise neutre possible, amplitude max','4','10','75s','dumbbell'),
    E('Développé décliné barre','Tête en bas, pectoraux inférieurs','3','10','75s','bench'),
    E('Écarté haltères plat','Ouvrir large, coudes légèrement fléchis','3','12','60s','dumbbell'),
    E('Dips lestés (pecs)','Inclinaison avant, chest dips','3','10','75s','gym'),
    E('Crossover câble haut vers bas','Mouvement de câlin, serrage en bas','3','15','60s','cable'),
  ]),
  D('Sam','Full Body & Cardio','🏃',[
    E('Thrusters haltères','Squat + développé enchaînés','4','10','75s','dumbbell'),
    E('Battle ropes (simulation)','Ondulations rapides bras alternés','3','30s','60s','cardio'),
    E('Jumping jacks','Cardio léger coordonné','3','30','45s','cardio'),
    E('Burpees avec pompe','Pompe ajoutée avant le saut','3','10','75s','cardio'),
    E('Planche latérale dynamique','Hanches qui montent et descendent','3','12/côté','30s','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 3 ── Intensité
{label:'S3 — Intensité',days:[
  D('Lun','Jambes','🦵',[
    E('Front squat','Barre en avant, buste droit','4','8','90s','squat'),
    E('Hack squat machine','Dos contre le pad, descente profonde','3','10','75s','machine'),
    E('Good morning barre','Hanches arrière, étirement ischio','3','10','90s','barbell'),
    E('Leg extension lent','4s en descente, brûlure intense','3','15','60s','machine'),
    E('Fentes sautées','Alterner rapidement, explosif','3','16','60s','cardio'),
    E('Mollets à une jambe','Unilatéral, amplitude maximale','3','15/jambe','45s','gym'),
  ]),
  D('Mar','Dos & Biceps','💪',[
    E('Tractions lestées','Ceinture ou gilet lesté','4','6-8','120s','pullup'),
    E('Rowing Pendlay','Barre au sol entre chaque rép.','3','8','90s','barbell'),
    E('Face pull câble','Corde, tirer vers le front','3','15','60s','cable'),
    E('Tirage poulie prise neutre','Prise en V, dos bas activé','3','12','60s','cable'),
    E('Curl incliné haltères','Assis incliné, étirement biceps','3','12','60s','dumbbell'),
    E('Curl Zottman','Supination montée, pronation descente','3','10','60s','dumbbell'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Triceps','🎯',[
    E('Push press barre','Légère impulsion jambes, explosif','4','8','90s','barbell'),
    E('Élévations latérales penché','Déloïdes post. + lat. simultanés','3','15','60s','dumbbell'),
    E('Face pull corde','Corde haute, rotation externe bras','3','15','60s','cable'),
    E('Élévations Y-T-W','Couché face contre incliné, 3 angles','3','10 chacun','60s','dumbbell'),
    E('Skull crusher EZ','Barre EZ, coudes fixes pointés haut','3','12','75s','barbell'),
    E('Dips entre bancs','Poids du corps, coudes serrés','3','max','60s','gym'),
  ]),
  D('Ven','Pectoraux','🫁',[
    E('Développé prise serrée','Mains à 30cm, triceps & pecs int.','4','10','75s','bench'),
    E('Développé incliné barre','Prise large, angle 30°','3','8','90s','barbell'),
    E('Écarté câble bas vers haut','Poulies basses, arc de bas en haut','3','12','60s','cable'),
    E('Pompes archer','Un bras plié, l\'autre tendu, alterné','3','8/côté','75s','gym'),
    E('Pec deck inversé','Deltoïdes post. en bonus','3','15','60s','machine'),
  ]),
  D('Sam','Full Body & Cardio','🏃',[
    E('Man makers haltères','Pompe + rowing + squat + press','3','8','90s','dumbbell'),
    E('Kettlebell snatch (léger)','Bras tendu au-dessus en fin','3','10/bras','75s','kettlebell'),
    E('Bear crawl','4 pattes, dos plat, avancer 20m','3','20m','60s','yoga'),
    E('Squat sauté','Descente profonde, saut maximal','3','10','75s','cardio'),
    E('Hollow body hold','Bas du dos au sol, jambes tendues','3','30s','30s','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 4 ── Pic & Variation
{label:'S4 — Pic',days:[
  D('Lun','Jambes','🦵',[
    E('Squat sumo haltère lourd','Pieds très écartés, descente lente','4','10','90s','dumbbell'),
    E('Box squat barre','S\'asseoir sur boîte, rebond contrôlé','3','8','90s','squat'),
    E('Nordic curl (ischio)','Genou fixé, descente lente, retenu','3','6','90s','yoga'),
    E('Leg press pied étroit','Quadriceps isolés, descente profonde','3','15','60s','machine'),
    E('Step-up chargé','Haltères, marche haute, fessier actif','3','12/jambe','60s','stepup'),
    E('Mollets debout lestés','Gilet ou barre, amplitude totale','4','15','45s','gym'),
  ]),
  D('Mar','Dos & Biceps','💪',[
    E('Tirage poulie prise serrée','V-bar, dos bas, omoplates serrées','4','10','75s','cable'),
    E('Rowing machine assis','Machine Hammer Strength ou Smith','3','12','75s','machine'),
    E('Shrugs barre lourde','Haussements d\'épaules, trapèzes','3','15','60s','barbell'),
    E('Tirage horizontal barre','Penché, mains larges, coudes hauts','3','10','75s','barbell'),
    E('Curl câble bas','Tension constante tout le mouvement','3','12','60s','cable'),
    E('Curl marteau câble','Prise neutre, corde en V','3','12','60s','cable'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Triceps','🎯',[
    E('Développé militaire haltères debout','Stabilisation max, core activé','4','10','75s','dumbbell'),
    E('Élévations 3 angles','Avant + latéral + arrière enchaîné','3','10 chacun','60s','dumbbell'),
    E('L-fly rotation externe','Bras à 90°, rotation externe haltère','3','12','60s','dumbbell'),
    E('Dips triceps lestés','Ceinture ou gilet, coudes serrés','3','10','90s','gym'),
    E('Extension overhead câble','Poulie haute, bras tendus en avant','3','12','60s','cable'),
    E('Diamond push-ups','Mains en diamant, triceps isolés','3','max','60s','gym'),
  ]),
  D('Ven','Pectoraux','🫁',[
    E('Développé couché prise large','Amplitude maximale, échauffement++','4','8','90s','bench'),
    E('Développé décliné halt.','Tête basse, pecs inférieurs ciblés','3','12','75s','dumbbell'),
    E('Pull-over haltère couché','Étirement pecs & grand dorsal','3','12','75s','dumbbell'),
    E('Pompes plyométriques','Mains décollent du sol, explosif','3','8','75s','gym'),
    E('Crossover câble bas','Poulies basses, arc montant','3','15','60s','cable'),
  ]),
  D('Sam','Full Body & Cardio','🏃',[
    E('Turkish get-up (léger)','Du sol au debout, haltère en l\'air','3','5/côté','90s','kettlebell'),
    E('Sprint sur place 30s','Genoux hauts, bras en course','5','30s','30s','cardio'),
    E('Circuit dips + tractions','Enchaîner sans repos entre les deux','3','8+8','90s','pullup'),
    E('Gainage roue abdominale','Lent, dos droit, ne creuse pas','3','10','60s','gym'),
    E('Gainage planche dynamique','Alternance haut-bas sur les bras','3','10','30s','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
],// end gain

loss:[
// ── SEMAINE 1 ──
{label:'S1 — Cardio base',days:[
  D('Lun','Jambes','🦵',[
    E('Squat barre tempo','4s en descente, brûlure maximale','4','12','60s','squat'),
    E('Fentes arrière halt.','Genou arrière effleure le sol','3','12/jambe','60s','lunge'),
    E('Leg press pied haut','Fessiers & ischio ciblés','3','15','60s','machine'),
    E('Leg curl assis','Contraction finale maintenue 2s','3','15','60s','machine'),
    E('Mollets machine','Amplitude complète, lent','3','20','45s','machine'),
  ]),
  D('Mar','Dos & Cardio','💪',[
    E('Tractions supination','Biceps + dos, prise serrée','3','max','90s','pullup'),
    E('Rowing haltère unilatéral','Appui banc, coude haut en fin','3','12/bras','60s','dumbbell'),
    E('Tirage poulie haute','Grande poulie prise large','3','15','60s','cable'),
    E('Gainage roue abdo','Lent et contrôlé, dos plat','3','10','60s','yoga'),
    E('HIIT vélo 20 min','30s sprint / 30s récup × 20','1','20 min','—','cardio'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Core','🎯',[
    E('Développé militaire halt. assis','Dos droit, tempo contrôlé','3','12','60s','dumbbell'),
    E('Élévations latérales','Léger, tempo 3s en descente','3','20','45s','dumbbell'),
    E('Face pull câble','Corde, hauteur visage','3','15','60s','cable'),
    E('Russian twist','Pieds levés, rotation ample','3','20','45s','yoga'),
    E('Crunch bicycle','Coude vers genou opposé','3','20','45s','yoga'),
  ]),
  D('Ven','HIIT Full Body','🔥',[
    E('Circuit : squat+pompe+burpee','Enchaîner sans pause entre exos','4','10 chacun','90s','cardio'),
    E('Fentes sautées','Alterner jambes explosif','3','20','60s','lunge'),
    E('Kettlebell swing','Poussée hanches, bras relâchés','3','20','60s','kettlebell'),
    E('Corde à sauter','Rythme rapide, chevilles souples','3','2 min','60s','cardio'),
    E('Gainage planche','Corps aligné, tête neutre','3','60s','30s','yoga'),
  ]),
  D('Sam','Cardio doux','🚶',[
    E('Marche rapide / jogging léger','Zone 2, on peut parler','1','35 min','—','cardio'),
    E('Étirements dynamiques','Mobilité globale, 10 exercices','1','15 min','—','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 2 ──
{label:'S2 — Brûle graisses',days:[
  D('Lun','Jambes','🦵',[
    E('Goblet squat haltère','Haltère poitrine, descente profonde','4','15','60s','dumbbell'),
    E('Fentes marchées halt.','Haltères en main, grand pas','3','14/jambe','60s','lunge'),
    E('Squat bulgare','Pied arrière sur banc','3','12/jambe','75s','lunge'),
    E('Deadlift roumain halt.','Ischio ciblé, dos droit','3','12','75s','dumbbell'),
    E('Mollets debout','Marches d\'escalier si possible','3','20','45s','gym'),
  ]),
  D('Mar','Dos & Cardio','💪',[
    E('Tirage horizontal câble','Coudes rentrés, serrez omoplates','3','15','60s','cable'),
    E('Rowing barre penché','Prise large, mains sous la barre','3','12','75s','barbell'),
    E('Tractions pronation assistées','Machine ou élastique','3','10','75s','pullup'),
    E('Russian twist lestée','Balle ou disque, pieds levés','3','20','45s','yoga'),
    E('HIIT tapis 20 min','1min course / 30s marche × 13','1','20 min','—','cardio'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Core','🎯',[
    E('Push press haltères','Légère impulsion jambes, explosif','3','12','60s','dumbbell'),
    E('Élévations frontales câble','Tension constante bras tendu','3','15','60s','cable'),
    E('Upright row haltères','Coudes au-dessus épaules','3','12','60s','dumbbell'),
    E('Planche latérale','Hanches levées, corps aligné','3','40s/côté','30s','yoga'),
    E('Dead bug','Bas du dos collé sol, alternée','3','12/côté','45s','yoga'),
  ]),
  D('Ven','HIIT Full Body','🔥',[
    E('Thrusters haltères légers','Squat + développé enchaîné','4','12','75s','dumbbell'),
    E('Box jumps','Monter sur banc, descendre prudemment','3','10','75s','stepup'),
    E('Mountain climbers rapides','Max vitesse, 30 secondes','3','30s','45s','yoga'),
    E('Battle ropes simulation','Ondulations bras alternés rapides','3','30s','60s','cardio'),
    E('Side planche dynamique','Hanches qui montent/descendent','3','10/côté','30s','yoga'),
  ]),
  D('Sam','Cardio doux','🚶',[
    E('Vélo ou elliptique','Rythme modéré régulier','1','40 min','—','cardio'),
    E('Yoga étirements','10 postures, 30s chacune','1','15 min','—','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 3 ──
{label:'S3 — Intensification',days:[
  D('Lun','Jambes','🦵',[
    E('Squat sumo barre','Pieds très écartés, pointes dehors','4','12','75s','squat'),
    E('Step-up chargé','Haltères, marche haute, fessier','3','12/jambe','60s','stepup'),
    E('Fentes latérales halt.','Jambe droite tendue, hanche basse','3','12/jambe','60s','lunge'),
    E('Nordic curl','Genou fixé, descente lente','3','6','90s','yoga'),
    E('Mollets à une jambe','Unilatéral, marche ou step','3','15/jambe','45s','gym'),
  ]),
  D('Mar','Dos & Cardio','💪',[
    E('Pull-over haltère','Dos sur banc, bras en arc large','3','12','60s','dumbbell'),
    E('Rowing machine Hammer','Machine, coudes serrés','3','12','75s','machine'),
    E('Face pull câble corde','Rotation externe, épaules saines','3','15','60s','cable'),
    E('Planche dynamique','Montée sur les mains alternée','3','10','60s','yoga'),
    E('Stepping cardio 20 min','Step, elliptique ou escaliers','1','20 min','—','cardio'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Core','🎯',[
    E('Développé Arnold','Rotation poignets, amplitude max','3','12','60s','dumbbell'),
    E('Rear delt fly machine','Coudes légèrement fléchis','3','15','60s','machine'),
    E('Élévations Y-T-W','Couché incliné, 3 angles enchaînés','3','8 chacun','60s','dumbbell'),
    E('V-ups complets','Jambes et buste simultanés','3','15','45s','yoga'),
    E('Mountain climbers croisés','Genou vers coude opposé','3','20','45s','yoga'),
  ]),
  D('Ven','HIIT Full Body','🔥',[
    E('Man makers légers','Pompe+rowing+squat+press enchaîné','3','8','90s','dumbbell'),
    E('Jumping lunges','Fentes sautées alternées','3','20','60s','lunge'),
    E('Burpees avec pompe','Pompe au sol avant le saut','3','10','75s','cardio'),
    E('Jump squat lestée','Petits haltères, explosif','3','12','75s','dumbbell'),
    E('Planche touchers épaules','Stabilisation anti-rotation','3','12/côté','30s','yoga'),
  ]),
  D('Sam','Cardio doux','🚶',[
    E('Natation ou marche soutenue','Zone 2, constante 40-45 min','1','45 min','—','cardio'),
    E('Foam rolling','Rouleau, récupération musculaire','1','15 min','—','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 4 ──
{label:'S4 — Pic brûlage',days:[
  D('Lun','Jambes','🦵',[
    E('Circuit jambes sans pause','Squat+fente+leg press enchaîné','4','10 chacun','90s','machine'),
    E('Box jumps sur banc','Descendre prudemment','3','10','75s','stepup'),
    E('Split squat isométrique','Tenir la position basse 20s','3','6/jambe','60s','lunge'),
    E('Leg curl couché','Tempo lent, 4s en descente','3','15','60s','machine'),
    E('Mollets sautés','Petits sauts sur pointes de pieds','3','20','45s','gym'),
  ]),
  D('Mar','Dos & Cardio','💪',[
    E('Tractions lestées','Ceinture, 3-4kg ajoutés','3','8','120s','pullup'),
    E('Rowing Pendlay','Barre repose sol entre chaque rép','3','8','90s','barbell'),
    E('Tirage bas câble prise serrée','V-bar, coudes vers hanches','3','12','60s','cable'),
    E('Crunch bicycle rapide','Max vitesse 30 secondes','3','30s','45s','yoga'),
    E('HIIT corde à sauter 20min','30s sprint / 30s marche × 20','1','20 min','—','cardio'),
  ]),
  R('Mer','Repos actif','🧘'),
  D('Jeu','Épaules & Core','🎯',[
    E('Développé militaire barre debout','Lourd, gainage maximal','3','10','75s','barbell'),
    E('Élévations 3 angles halt.','Avant + latéral + arrière enchaîné','3','10 chacun','60s','dumbbell'),
    E('Face pull corde haute','Rotation externe, épaules saines','3','15','60s','cable'),
    E('Flutter kicks','Dos au sol, jambes tendues alternées','3','20/jambe','45s','yoga'),
    E('Hollow body hold','Corps en arc, tension abdominale','3','30s','30s','yoga'),
  ]),
  D('Ven','HIIT Full Body','🔥',[
    E('Turkish get-up léger','Haltère léger, chaque côté','3','5/côté','90s','kettlebell'),
    E('Sprint sur place 30s/30s','Genoux hauts × 8 rounds','8','30s','30s','cardio'),
    E('Fentes sautées + pompes','5 fentes + 5 pompes enchaîné','3','3 rounds','90s','lunge'),
    E('Gainage roue abdo','Contrôlé, ne creuse pas le dos','3','10','60s','gym'),
    E('V-ups lestés','Balle légère entre les mains','3','12','45s','yoga'),
  ]),
  D('Sam','Cardio doux','🚶',[
    E('Trail léger ou marche inclinée','Rythme léger, profiter du plein air','1','35 min','—','cardio'),
    E('Étirements profonds','10 postures, 45s chacune','1','15 min','—','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
],// end loss

glutes:[
// ── SEMAINE 1 ──
{label:'S1 — Éveil fessiers',days:[
  D('Lun','Fessiers & Ischio','🍑',[
    E('Hip thrust barre','Dos sur banc, bassin monte haut','4','12','75s','hip'),
    E('Squat sumo haltère','Pieds très écartés, pointes dehors','3','15','60s','dumbbell'),
    E('Kickback câble bas','Genou fléchi, fessier contracté en haut','3','15/jambe','45s','cable'),
    E('Leg curl couché','Ischio-jambiers, contraction finale','3','15','60s','machine'),
    E('Abductions machine assise','Écarter les genoux vers l\'ext.','3','20','45s','machine'),
    E('Pont fessier unilatéral','Au sol, jambe tendue levée','3','15/jambe','30s','yoga'),
  ]),
  D('Mar','Dos & Épaules','💎',[
    E('Tirage horizontal câble','Coudes rentrés, omoplates serrées','3','12','60s','cable'),
    E('Rowing haltère unilatéral','Appui banc, coude haut en fin','3','12/bras','60s','dumbbell'),
    E('Tirage poulie haute','Grande poulie, prise large','3','12','60s','cable'),
    E('Développé épaules halt.','Assis, dos droit, contrôlé','3','12','60s','dumbbell'),
    E('Élévations latérales','Coudes légèrement fléchis','3','15','45s','dumbbell'),
    E('Face pull câble','Corde à hauteur des yeux','3','15','45s','cable'),
  ]),
  R('Mer','Repos / Yoga','🧘'),
  D('Jeu','Fessiers & Quad','🍑',[
    E('Squat goblet haltère','Haltère poitrine, descente profonde','4','15','60s','dumbbell'),
    E('Fentes arrière haltères','Grand pas, dos droit','3','12/jambe','60s','lunge'),
    E('Hip thrust unilatéral','Une jambe tendue, bassin haut','3','12/jambe','60s','hip'),
    E('Leg press pied haut & large','Position haute pour les fessiers','3','15','60s','machine'),
    E('Step-up sur banc','Monter lentement, fessier en travail','3','12/jambe','45s','stepup'),
    E('Abductions élastique debout','Bande chevilles, jambe ouverte','3','20/jambe','30s','band'),
  ]),
  D('Ven','Core & HIIT','🔥',[
    E('Squat sauté','Descente profonde, saut explosif','3','15','60s','cardio'),
    E('Fentes sautées','Alterner jambes en l\'air','3','20','60s','lunge'),
    E('Crunch bicycle','Coude vers genou opposé','3','20','45s','yoga'),
    E('Planche latérale','Hanches levées, corps aligné','3','30s/côté','30s','yoga'),
    E('Dead bug','Bas du dos au sol, alternée lente','3','12/côté','45s','yoga'),
    E('Corde à sauter','Cardio final de séance','3','2 min','60s','cardio'),
  ]),
  D('Sam','Full Body léger','✨',[
    E('Hip thrust poids du corps','Fort squeeze en haut, tenir 2s','4','20','30s','hip'),
    E('Squat sumo élastique','Bande autour des genoux','3','20','30s','band'),
    E('Kickback quadrupédie','Dos plat, genou à 90°','3','15/jambe','30s','yoga'),
    E('Marche rapide 30 min','Légèrement inclinée si possible','1','30 min','—','cardio'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 2 ──
{label:'S2 — Isolation & charge',days:[
  D('Lun','Fessiers & Ischio','🍑',[
    E('Hip thrust unilatéral barre','Poids sur une seule jambe','4','10/jambe','75s','hip'),
    E('Deadlift roumain haltères','Hanches arrière, dos plat, ischio','3','12','75s','dumbbell'),
    E('Kickback quadrupédie lestée','Cheville lestée, genou 90°','3','15/jambe','45s','yoga'),
    E('Leg curl assis','Genou 90°, contraction iso 2s','3','15','60s','machine'),
    E('Clamshell élastique','Bande genoux, rotation externe','3','20/côté','30s','band'),
    E('Pont fessier bilatéral lent','4s montée, 4s descente','3','15','45s','yoga'),
  ]),
  D('Mar','Dos & Épaules','💎',[
    E('Rowing barre','Prise large, mains sous barre','3','12','75s','barbell'),
    E('Tractions supination','Prise serrée, biceps activés','3','8','90s','pullup'),
    E('Tirage bas câble prise serrée','V-bar, dos bas activé','3','12','60s','cable'),
    E('Développé Arnold','Rotation poignets en montant','3','12','60s','dumbbell'),
    E('Élévations frontales halt.','Bras légèrement fléchi','3','12','45s','dumbbell'),
    E('Rear delt fly haltères','Penché, coudes semi-fléchis','3','15','45s','dumbbell'),
  ]),
  R('Mer','Repos / Yoga','🧘'),
  D('Jeu','Fessiers & Quad','🍑',[
    E('Squat sumo goblet lourd','Haltère lourd, pieds très écartés','4','12','75s','dumbbell'),
    E('Split squat bulgare','Pied arrière sur banc, profond','3','10/jambe','75s','lunge'),
    E('Hip thrust avec bande','Bande sur hanches + poids','3','12','75s','hip'),
    E('Fentes marchées lestées','Haltères lourds, grand pas','3','12/jambe','60s','lunge'),
    E('Step-up latéral sur banc','Monter de côté, fessier med.','3','12/jambe','45s','stepup'),
    E('Clamshell lestée','Poids sur cuisse, rotation ext.','3','15/côté','30s','band'),
  ]),
  D('Ven','Core & HIIT','🔥',[
    E('Burpees','Explosif à la montée, saut haut','3','12','60s','cardio'),
    E('Mountain climbers','Max vitesse, 30 secondes','3','30s','45s','yoga'),
    E('Russian twist lestée','Balle ou disque, pieds levés','3','20','45s','yoga'),
    E('Side planche étoile','Bras + jambe levés','3','20s/côté','30s','yoga'),
    E('Hollow body hold','Tension abdominale totale','3','25s','30s','yoga'),
    E('Jumping jacks','Cardio de fin','3','30','30s','cardio'),
  ]),
  D('Sam','Full Body léger','✨',[
    E('Pont fessier isométrique tenu','Bassin haut, tenir 30s × 4','4','30s','30s','yoga'),
    E('Fentes poids du corps','Lentes et profondes','3','15/jambe','30s','lunge'),
    E('Abductions allongée','Sur le côté, jambe du dessus','3','20/côté','30s','band'),
    E('Marche inclinée 30 min','Légèrement inclinée, pace régulière','1','30 min','—','cardio'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 3 ──
{label:'S3 — Force fessiers',days:[
  D('Lun','Fessiers & Ischio','🍑',[
    E('Hip thrust haltère lourd','Haltère sur les hanches, lourd','4','10','90s','hip'),
    E('Squat sumo large lestée','Très écartée, haltère entre jambes','3','12','75s','dumbbell'),
    E('Kickback debout élastique','Bande cheville, genou fléchi','3','20/jambe','45s','band'),
    E('Nordic curl ischio','Genou fixé, descente très lente','3','5','90s','yoga'),
    E('Abductions debout câble','Poulie basse, jambe ouverte côté','3','15/jambe','45s','cable'),
    E('Frog pump','Plantes de pied jointes, dos au sol','3','20','30s','yoga'),
  ]),
  D('Mar','Dos & Épaules','💎',[
    E('Pull-over haltère','Dos sur banc, bras en grand arc','3','12','60s','dumbbell'),
    E('Rowing machine Hammer','Machine, coudes rentrés','3','12','75s','machine'),
    E('Tractions prise neutre','Paumes face à face (si barre)','3','8','90s','pullup'),
    E('Push press haltères','Légère impulsion jambes, explosif','3','10','75s','dumbbell'),
    E('Upright row câble','Corde ou barre, coudes hauts','3','12','60s','cable'),
    E('Oiseau debout haltères','Penché, arc large arrière','3','15','45s','dumbbell'),
  ]),
  R('Mer','Repos / Yoga','🧘'),
  D('Jeu','Fessiers & Quad','🍑',[
    E('Squat barre arrière bas','Barre sur trapèzes bas, fessiers++','4','10','90s','squat'),
    E('Fentes latérales haltères','Jambe droite tendue en extension','3','12/jambe','60s','lunge'),
    E('Hip thrust banc poids corps','Focus : vitesse & squeeze','4','15','45s','hip'),
    E('Leg press pied large & haut','Fessiers & ischio actifs','3','15','60s','machine'),
    E('Reverse lunge haltères','Pas arrière, genou effleure sol','3','12/jambe','60s','lunge'),
    E('Donkey kicks élastique','Bande cheville, jambe arrière','3','20/jambe','30s','band'),
  ]),
  D('Ven','Core & HIIT','🔥',[
    E('Thrusters haltères légers','Squat + développé enchaîné','3','12','75s','dumbbell'),
    E('Fentes sautées 180°','Saut + rotation, atterrir fente','3','10/côté','60s','lunge'),
    E('V-ups complets','Jambes et buste simultanés','3','15','45s','yoga'),
    E('Planche avec rotation','Rotation hanche vers sol alternée','3','10/côté','30s','yoga'),
    E('Flutter kicks','Jambes tendues alternées rapides','3','20/jambe','45s','yoga'),
    E('High knees sprint','Genoux hauts, bras en course','3','30s','45s','cardio'),
  ]),
  D('Sam','Full Body léger','✨',[
    E('Hip thrust avec bande légère','Bande sur genoux, amplitude max','4','20','30s','band'),
    E('Squat sauté léger','Petit saut, focus fessiers','3','15','30s','cardio'),
    E('Clamshell élastique','Rotation externe de hanche','3','20/côté','30s','band'),
    E('Jogging léger 20 min','Récupération active','1','20 min','—','cardio'),
  ]),
  R('Dim','Repos complet','😴'),
]},
// ── SEMAINE 4 ──
{label:'S4 — Pic fessiers',days:[
  D('Lun','Fessiers & Ischio','🍑',[
    E('Barbell glute bridge au sol','Barre sur hanches, pieds proches','4','12','75s','hip'),
    E('Deadlift roumain barre','Charge lourde, ischio étirement max','3','10','90s','barbell'),
    E('Kickback machine','Machine dédiée ou câble bas','3','15/jambe','45s','cable'),
    E('Leg curl couché lent','4s en descente, ischio brûlure','3','12','60s','machine'),
    E('Side-lying abduction','Allongée côté, jambe du dessus','3','20/côté','30s','yoga'),
    E('Pont isométrique tenu','Bassin en haut, tenir 3s','3','15','30s','yoga'),
  ]),
  D('Mar','Dos & Épaules','💎',[
    E('Tirage horizontal barre','Prise large, coudes hauts','3','10','75s','barbell'),
    E('Rowing Pendlay','Barre sol entre rép., explosif','3','8','90s','barbell'),
    E('Tirage poulie prise serrée','V-bar, dos bas activé','3','12','60s','cable'),
    E('Développé militaire barre','Debout, gainage solide','3','10','75s','barbell'),
    E('Y-T-W haltères','Couché incliné, 3 angles fessiers haut','3','8 chacun','60s','dumbbell'),
    E('Face pull corde','Rotation externe, épaules en santé','3','15','45s','cable'),
  ]),
  R('Mer','Repos / Yoga','🧘'),
  D('Jeu','Fessiers & Quad','🍑',[
    E('Hip thrust barre lourd','Charge max, bassin haut, tenir 1s','4','8','90s','hip'),
    E('Squat sauté lestée','Petits haltères, explosif','4','12','75s','dumbbell'),
    E('Fentes arrière sautées','Alterner côtés en l\'air','3','16','60s','lunge'),
    E('Hack squat machine','Dos contre pad, descente profonde','3','12','75s','machine'),
    E('Box step-up chargé','Marche haute, haltères lourds','3','10/jambe','60s','stepup'),
    E('Hip abduction câble debout','Poulie basse, jambe s\'ouvre côté','3','15/jambe','45s','cable'),
  ]),
  D('Ven','Core & HIIT','🔥',[
    E('Squat + overhead press','Enchaîner squat + press haltères','3','12','75s','dumbbell'),
    E('Box jumps','Monter sur banc, descendre prudem.','3','10','75s','stepup'),
    E('Crunch obliques lestés','Disque ou balle, rotation lat.','3','15/côté','45s','yoga'),
    E('Planche dynamique','Montée sur mains alternée','3','10','30s','yoga'),
    E('Leg raises','Dos au sol, jambes tendues en l\'air','3','15','45s','yoga'),
    E('Corde à sauter sprint','30s effort maximal','4','30s','30s','cardio'),
  ]),
  D('Sam','Full Body léger','✨',[
    E('Circuit fessiers au sol','Pont+kickback+clamshell, 10 chacun','4','1 circuit','45s','yoga'),
    E('Step-touch cardio','Cardio doux latéral rythmé','3','2 min','30s','cardio'),
    E('Side steps élastique','Bande genoux, pas latéraux','3','20 pas','30s','band'),
    E('Stretching fessiers','Pigeon, 4 chiffre, 45s par pose','1','15 min','—','yoga'),
  ]),
  R('Dim','Repos complet','😴'),
]},
],// end glutes
};

// ==================== MEALS ====================
const MEALS = {
  gain:{meals:[
    {name:'Petit-déjeuner',icon:'ti-sun',kcal:650,foods:[
      {n:'Flocons d\'avoine (100g)',m:'Glucides: 60g | Prot: 12g'},
      {n:'Banane',m:'Glucides: 27g | Fibres'},
      {n:'Œufs entiers x3',m:'Prot: 18g | Lipides: 15g'},
      {n:'Lait demi-écrémé (250ml)',m:'Prot: 8g | Calcium'}
    ]},
    {name:'Collation matin',icon:'ti-apple',kcal:300,foods:[
      {n:'Yaourt grec nature (200g)',m:'Prot: 20g'},
      {n:'Noix de cajou (30g)',m:'Lipides: 15g | Magnésium'},
      {n:'Fruit de saison',m:'Vitamines | Fibres'}
    ]},
    {name:'Déjeuner',icon:'ti-tools-kitchen-2',kcal:700,foods:[
      {n:'Poulet grillé (200g)',m:'Prot: 46g'},
      {n:'Riz basmati (150g cru)',m:'Glucides: 120g'},
      {n:'Légumes variés sautés',m:'Fibres | Vitamines'},
      {n:'Huile d\'olive (1 c.s.)',m:'Lipides sains: 14g'}
    ]},
    {name:'Collation post-training',icon:'ti-bolt',kcal:400,foods:[
      {n:'Whey protéine (30g)',m:'Prot: 24g'},
      {n:'Patate douce (200g)',m:'Glucides: 40g'},
      {n:'Beurre de cacahuète (20g)',m:'Lipides: 12g'}
    ]},
    {name:'Dîner',icon:'ti-moon',kcal:600,foods:[
      {n:'Saumon (200g)',m:'Prot: 40g | Oméga-3'},
      {n:'Quinoa (100g cru)',m:'Glucides: 60g | Prot: 14g'},
      {n:'Brocoli vapeur (200g)',m:'Fibres | Vitamine C'},
      {n:'Avocat (½)',m:'Lipides sains: 15g'}
    ]}
  ]},
  loss:{meals:[
    {name:'Petit-déjeuner',icon:'ti-sun',kcal:400,foods:[
      {n:'Œufs brouillés x3',m:'Prot: 18g | Rassasiant'},
      {n:'Épinards sautés',m:'Faible calorie | Fer'},
      {n:'Pain complet x1 tranche',m:'Glucides complexes: 15g'},
      {n:'Thé vert ou café noir',m:'Métabolisme | Antioxydants'}
    ]},
    {name:'Collation',icon:'ti-apple',kcal:180,foods:[
      {n:'Yaourt grec 0% (150g)',m:'Prot: 15g | Faible cal.'},
      {n:'Framboises ou myrtilles',m:'Antioxydants | Fibres'}
    ]},
    {name:'Déjeuner',icon:'ti-tools-kitchen-2',kcal:500,foods:[
      {n:'Blanc de poulet (180g)',m:'Prot: 41g | Faible gras'},
      {n:'Légumes grillés (300g)',m:'Fibres | Volume'},
      {n:'Lentilles (100g cuites)',m:'Prot: 9g | Glucides: 20g'},
      {n:'Huile d\'olive (½ c.s.)',m:'Lipides sains: 7g'}
    ]},
    {name:'Collation post-training',icon:'ti-bolt',kcal:220,foods:[
      {n:'Whey protéine isolat (30g)',m:'Prot: 26g | Pauvre en gras'},
      {n:'Pomme',m:'Glucides naturels: 25g'}
    ]},
    {name:'Dîner',icon:'ti-moon',kcal:380,foods:[
      {n:'Cabillaud ou thon (200g)',m:'Prot: 42g | Très maigre'},
      {n:'Haricots verts (200g)',m:'Fibres | Très faible cal.'},
      {n:'Tomates cerise + Cottage cheese',m:'Vitamine C | Prot: 12g'}
    ]}
  ]},
  glutes:{meals:[
    {name:'Petit-déjeuner',icon:'ti-sun',kcal:500,foods:[
      {n:'Flocons d\'avoine (80g)',m:'Glucides: 48g | Fibres'},
      {n:'Yaourt grec 2% (150g)',m:'Prot: 15g'},
      {n:'Myrtilles (100g)',m:'Antioxydants | Fibres'},
      {n:'Amandes (20g)',m:'Lipides sains | Vitamine E'}
    ]},
    {name:'Collation matin',icon:'ti-apple',kcal:250,foods:[
      {n:'Banane + beurre d\'amande (20g)',m:'Glucides: 32g | Lipides: 12g'},
      {n:'Lait végétal (200ml)',m:'Calcium | Faible cal.'}
    ]},
    {name:'Déjeuner',icon:'ti-tools-kitchen-2',kcal:600,foods:[
      {n:'Saumon ou thon (150g)',m:'Prot: 36g | Oméga-3'},
      {n:'Patate douce (200g)',m:'Glucides complexes: 34g'},
      {n:'Brocoli + courgettes vapeur',m:'Fibres | Vitamines'},
      {n:'Huile d\'olive (1 c.s.)',m:'Oméga-9 | Anti-inflammatoire'}
    ]},
    {name:'Collation post-training',icon:'ti-bolt',kcal:300,foods:[
      {n:'Whey protéine (25g)',m:'Prot: 20g | Rapide'},
      {n:'Riz soufflé (30g)',m:'Glucides rapides: 25g'},
      {n:'Banane petite',m:'Potassium | Glucides: 20g'}
    ]},
    {name:'Dîner',icon:'ti-moon',kcal:480,foods:[
      {n:'Poulet grillé (170g)',m:'Prot: 39g | Maigre'},
      {n:'Quinoa (80g cru)',m:'Prot: 11g | Glucides: 50g'},
      {n:'Épinards + tomates',m:'Fer | Lycopène'},
      {n:'Avocat (¼)',m:'Lipides sains: 8g'}
    ]}
  ]}
};
