/* =========================================================
   CONTENU DE LA RUBRIQUE « APPRENDRE » — Sensei Karaté Do
   Pour ajouter une fiche : copier une ligne { ... }, la coller
   dans la bonne liste, changer le texte. Rien d'autre à toucher.
   ========================================================= */
window.CONTENU = {

  /* TARIFS DE LA SAISON — LA SEULE SOURCE DES PRIX
     Chaque année : changer saison, licence et les cotisations ici.
     Le site (partie Tarifs, Inscription) et la boutique se mettent à jour tout seuls.
     Prix d'une adhésion = licence FFK + cotisation club. */
  adhesion: {
    saison: "2026-2027",
    licence: 39,
    reductionFamille: 30,   /* réduction par membre à partir du 2e d'une même famille */
    formules: [
      { id: "enfant",      libelle: "Enfants de 7 à 12 ans", court: "7-12 ans",         cours: "mardi 18h-19h15", cotisation: 90 },
      { id: "ado-adulte",  libelle: "13 ans et adultes",     court: "13 ans et adultes", cours: "samedi 14h-16h",  cotisation: 100 }
    ]
  },

  /* DON LIBRE AU CLUB (association loi 1901)
     recuFiscal : true = proposer le reçu fiscal (Cerfa 11580) ; ne le laisser actif
     que si le club remplit les conditions d'intérêt général. */
  don: { actif: true, recuFiscal: true, suggestions: [10, 20, 50] },

  /* BOUTIQUE DU CLUB
     Pour ajouter un article : copier une ligne d'articles et changer le texte.
     image = chemin d'une photo dans medias/ (laisser "" tant qu'il n'y a pas de photo).
     tailles = liste des tailles proposées ([] = taille unique). dispo: false pour le masquer. */
  boutique: {
    paypalMe: "Senseikaratedo",  /* nom PayPal.me du club, ex. "SenseiKarateDo" : active le bouton PayPal */
    retrait: "Les articles sont à retirer au dojo, aux heures de cours.",
    articles: [
      { id: "casquette-blanche", nom: "Casquette blanche Sensei Karaté Do", prix: 10, description: "Casquette blanche brodée au nom du club.", tailles: [], image: "", dispo: true }
    ]
  },

  /* ANNONCE ÉPHÉMÈRE — bandeau en haut du site.
     Elle s'affiche jusqu'à la veille de "finLe" (AAAA-MM-JJ), puis disparaît toute seule.
     Pour la retirer avant : mettre annonce: null */
  annonce: {
    texte: "Week-end de compétition : pas de cours le samedi 28 et le dimanche 29 novembre. Reprise le mardi 1er décembre à 18h.",
    lien: "#competition",
    lienTexte: "Le calendrier",
    finLe: "2026-12-01"
  },

  /* ACTU DE LA SEMAINE — n'est plus affichée sur le site (depuis le 4/11/2026).
     Remplacée par « Nos dernières publications », qui lit directement posts/index.json
     (les 4 derniers posts publiés, datés). Ce bloc peut rester tel quel. */
  actu: {
    date: "2026-11-02",
    titre: "Le salut",
    texte: "Ce mois-ci, nos ceintures blanches découvrent le premier geste du karaté : le salut. Debout (ritsu-rei), talons joints, mains le long des cuisses, on s'incline sans quitter l'autre des yeux. À genoux (za-rei), depuis seiza, dos droit. On salue en entrant au dojo, au début et à la fin du cours, devant chaque partenaire. Jamais à la va-vite : c'est là que commence le respect."
  },

  /* PASS'SPORT — encart dans les tarifs, masqué tout seul à partir de "finLe" (lendemain de la date limite).
     Saison suivante : mettre à jour le texte et la date (vérifier sur pass.sports.gouv.fr). */
  passSport: {
    texte: "Pass'Sport accepté : 50 € de réduction pour les jeunes éligibles (6-17 ans selon le quotient familial CAF ou MSA, et certains bénéficiaires de l'AEEH, de l'AAH ou d'une bourse étudiante). Code à transmettre au club avant le 31 décembre 2026.",
    lien: "https://www.pass.sports.gouv.fr",
    finLe: "2027-01-01"
  },

  /* LE CLUB EN IMAGES — déposer les fichiers dans le dossier medias/ puis ajouter une ligne.
     Photos : { fichier: "medias/salut.jpg", legende: "Le salut en début de cours" }
     Vidéos : { fichier: "medias/kata.mp4", titre: "..." }  ou  { youtube: "https://youtu.be/XXXX", titre: "..." }
     Règle du club : enfants de dos ou avec l'accord des parents, jamais de nom d'enfant. */
  galerie: {
    photos: [],
    videos: [
      { fichier: "medias/kata-dojo.mp4", titre: "Julie, kata au dojo" }
    ]
  },

  /* COMPÉTITION — mis à jour chaque lundi depuis le doc Drive « Classement kata - données ».
     On ne publie QUE la ligne de Julie, jamais celle des autres athlètes.
     Accord de Fred (29/11/2026) : on peut écrire que Julie s'entraîne au SKB Solesmes sous la direction
     de Yves Bardreau (champ « entrainement »). Ses résultats restent les siens : ne jamais les présenter
     comme ceux de Sensei Karaté Do, où elle est assistante de l'entraîneur. */
  competition: {
    majLe: "2026-11-23",
    athlete: "Julie",
    entrainement: "au SKB Solesmes, sous la direction de Yves Bardreau",
    discipline: "Kata",
    classements: [
      { rang: "27e", libelle: "française", detail: "Juniors filles, top français" },
      { rang: "328e", libelle: "mondiale", detail: "Juniors filles, classement WKF" }
    ],
    /* Résultats positifs : date (AAAA-MM-JJ), competition, lieu, place, categorie */
    palmares: [
      { date: "2026-11-29", competition: "Championnat régional Hauts-de-France kata (qualificatif France)", lieu: "Sin-le-Noble (59)", place: "2e", categorie: "Juniors F" },
      { date: "2026-11-29", competition: "Championnat régional Hauts-de-France kata (qualificatif France)", lieu: "Sin-le-Noble (59)", place: "3e", categorie: "Seniors F" },
      { date: "2026-10-18", competition: "Championnat départemental Nord kata", lieu: "Sin-le-Noble (59)", place: "2e", categorie: "Juniors F" },
      { date: "2026-10-18", competition: "Championnat départemental Nord kata", lieu: "Sin-le-Noble (59)", place: "3e", categorie: "Seniors F" }
    ],
    /* Calendrier kata de la saison (pas forcément les inscriptions de Julie).
       etoiles : 1 à 5, valeur de la compétition (barème du bot d'inscriptions).
       type : "qualif" = parcours obligatoire vers le Championnat de France (départemental, régional, France),
              "france" = autre compétition française, "inter" = compétition internationale. */
    calendrier: [
      { date: "2026-11-28", fin: "2026-11-29", nom: "Championnat régional Hauts-de-France", lieu: "Sin-le-Noble (59) · juniors et seniors le dimanche 29",             niveau: "Régional", etoiles: 2, type: "qualif" },
      { date: "2026-12-05", fin: "2026-12-06", nom: "Championnat de France kata",           lieu: "Villebon-sur-Yvette (91)",      niveau: "National, sur sélection", etoiles: 3, type: "qualif" },
      { date: "2026-12-09", fin: "",           nom: "Venice Cup",                           lieu: "Venise (Italie)",               niveau: "Open international", etoiles: 3, type: "inter" },
      { date: "2026-12-10", fin: "",           nom: "Karate 1 Youth League",                lieu: "Venise (Italie)",               niveau: "WKF", etoiles: 4, type: "inter" },
      { date: "2027-01-15", fin: "2027-01-17", nom: "Grand Prix Croatia",                   lieu: "Rijeka (Croatie)",              niveau: "Open international", etoiles: 3, type: "inter" },
      { date: "2027-02-05", fin: "",           nom: "Championnats d'Europe cadets, juniors, U21", lieu: "Erevan (Arménie)",        niveau: "EKF", etoiles: 5, type: "inter" },
      { date: "2027-02-12", fin: "2027-02-14", nom: "Grand Prix Slovakia",                  lieu: "Bratislava (Slovaquie)",        niveau: "Open international", etoiles: 4, type: "inter" },
      { date: "2027-04-10", fin: "2027-04-11", nom: "Coupe de France kata",                 lieu: "Villebon-sur-Yvette (91)",      niveau: "National, sur sélection", etoiles: 2, type: "france" }
    ],
    /* Inscriptions de Julie pour la saison (1er septembre → 31 août), ordre chronologique.
       Le site n'affiche que la saison en cours : « Inscrite » tant que la date de fin n'est pas passée, puis « Terminée ». */
    inscriptions: [
      { saison: "2026-2027", date: "2026-11-28", fin: "2026-11-29", nom: "Championnat régional Hauts-de-France kata", lieu: "Sin-le-Noble (59)",        categories: "Juniors F, Seniors F" },
      { saison: "2026-2027", date: "2026-12-05", fin: "2026-12-06", nom: "Championnat de France kata (qualifiée)", lieu: "Villebon-sur-Yvette (91)", categories: "Juniors F, Seniors F" },
      { saison: "2026-2027", date: "2027-01-15", fin: "2027-01-17", nom: "Grand Prix Croatia",                        lieu: "Rijeka (Croatie)",         categories: "Juniors F, Seniors F" },
      { saison: "2026-2027", date: "2027-02-12", fin: "2027-02-14", nom: "Grand Prix Slovakia",                       lieu: "Bratislava (Slovaquie)",   categories: "Juniors F, Seniors F" }
    ]
  },

  /* CEINTURE DU MOIS
     debut = lundi de la semaine 1 (AAAA-MM-JJ). Le site affiche la semaine en cours tout seul.
     Pour passer à la ceinture suivante : remplacer ce bloc. */
  ceintureDuMois: {
    ceinture: "Blanche",
    couleur: "#FFFFFF",
    debut: "2026-11-02",
    intro: "La plus belle, car on découvre le karaté avec ses rêves et ses envies. On découvre le respect, le salut, les partenaires, le premier déplacement et le premier coup de poing.",
    semaines: [
      { titre: "Le salut", texte: "Tout commence et tout finit par le salut : en entrant au dojo, au début et à la fin du cours, devant chaque partenaire.",
        points: ["Debout (ritsu-rei) : talons joints, mains le long des cuisses, on s'incline sans quitter l'autre des yeux.",
                 "À genoux (za-rei) : depuis seiza, les mains se posent devant soi, on s'incline, dos droit.",
                 "On salue avec sérieux, jamais à la va-vite."] },
      { titre: "Le partenaire", texte: "Sans partenaire, pas de progrès. On travaille avec lui, pas contre lui.",
        points: ["On salue avant et après chaque exercice.",
                 "On contrôle ses techniques : on ne cherche pas à faire mal.",
                 "On aide celui qui débute, comme on a été aidé."] },
      { titre: "Le premier déplacement", texte: "On apprend à avancer en zenkutsu-dachi, la position avant.",
        points: ["Genou avant au-dessus du pied, jambe arrière tendue.",
                 "Les hanches restent à la même hauteur pendant le déplacement.",
                 "Le pied qui avance passe près du pied d'appui avant de se reposer."] },
      { titre: "Le premier coup de poing", texte: "Choku-zuki, le coup de poing direct, sur place, en heiko-dachi.",
        points: ["Poing bien fermé : les doigts repliés, le pouce par-dessus.",
                 "L'autre main revient à la hanche (hikite) en même temps.",
                 "Le poing tourne à la toute fin, épaules basses, on expire."] }
    ]
  },

  /* CEINTURE SUIVANTE — préparée à l'avance, pas encore affichée par le site.
     Le lundi de "debut", ce bloc remplace ceintureDuMois (puis on le retire). */
  ceintureSuivante: {
    ceinture: "Jaune",
    couleur: "#F2C200",
    debut: "2026-11-30",
    intro: "La ceinture jaune, c'est la première étape après la découverte. On pose des bases solides : une position, un poing, une jambe, un déplacement, et les valeurs qui donnent un sens à tout le reste.",
    semaines: [
      { titre: "La position de base", texte: "Kiba-dachi, la position du cavalier, et on revoit zenkutsu-dachi.",
        points: ["Kiba-dachi : pieds parallèles, écartés environ deux largeurs d'épaules.",
                 "Genoux poussés vers l'extérieur, au-dessus des pieds ; le poids réparti sur les deux jambes.",
                 "Dos droit, bassin placé, épaules basses.",
                 "Zenkutsu-dachi : genou avant au-dessus du pied, jambe arrière tendue."] },
      { titre: "Le poing et la jambe", texte: "Oi-zuki, le coup de poing en avançant, et mae-geri, le coup de pied de face.",
        points: ["Oi-zuki : on avance en zenkutsu-dachi, le poing part du côté de la jambe qui arrive devant.",
                 "Le poing arrive au moment où le pied se pose, l'autre main revient à la hanche (hikite).",
                 "Mae-geri : le genou monte d'abord, puis on frappe avec le bol du pied (koshi), orteils relevés.",
                 "La jambe revient aussitôt, genou levé, avant de se reposer."] },
      { titre: "Le déplacement", texte: "Avancer et reculer en zenkutsu-dachi, avec gedan-barai et age-uke.",
        points: ["Les hanches restent à la même hauteur, on ne sautille pas.",
                 "Le pied qui se déplace passe près du pied d'appui.",
                 "Gedan-barai : le poing part près de l'oreille opposée et balaie vers le bas, au-dessus du genou.",
                 "Age-uke : l'avant-bras monte en tournant et s'arrête au-dessus du front."] },
      { titre: "Les valeurs du karaté", texte: "Le karaté ne s'arrête pas aux techniques. Maître Gichin Funakoshi a laissé vingt préceptes (niju kun) pour guider le pratiquant.",
        points: ["« Le karaté commence et finit par le salut. »",
                 "« Il n'y a pas de première attaque en karaté. »",
                 "« L'esprit d'abord, la technique ensuite. »",
                 "« L'étude du karaté dure toute la vie. »"] }
    ]
  },

  /* Mots du dojo : jp = mot japonais, dire = prononciation, sens = traduction */
  lexique: [
    { jp: "Rei",         dire: "rèï",          sens: "Salut. On salue en entrant et en sortant du dojo." },
    { jp: "Ritsu-rei",   dire: "ri-tsou-rèï",  sens: "Le salut debout, talons joints, mains le long des cuisses." },
    { jp: "Za-rei",      dire: "za-rèï",       sens: "Le salut à genoux, depuis seiza, dos droit." },
    { jp: "Oss",         dire: "oss",          sens: "J'ai compris, je suis prêt. Marque l'engagement." },
    { jp: "Sensei",      dire: "sèn-sèï",      sens: "Professeur, celui qui est né avant." },
    { jp: "Senpai",      dire: "sèn-païe",     sens: "Élève plus ancien, qui montre l'exemple." },
    { jp: "Onegaishimasu", dire: "o-nè-gaï-chi-mass", sens: "« S'il vous plaît » : on le dit en saluant son partenaire avant de travailler avec lui." },
    { jp: "Dojo",        dire: "do-djo",       sens: "Lieu où l'on étudie la voie." },
    { jp: "Karategi",    dire: "ka-ra-té-gui", sens: "La tenue de karaté (on dit souvent kimono)." },
    { jp: "Obi",         dire: "o-bi",         sens: "La ceinture." },
    { jp: "Seiza",       dire: "sèï-za",       sens: "Position assise à genoux." },
    { jp: "Dachi",       dire: "da-tchi",      sens: "Position. Zenkutsu-dachi, kiba-dachi, kokutsu-dachi : chaque position porte ce nom." },
    { jp: "Mokuso",      dire: "mo-kou-so",    sens: "Yeux fermés, on se concentre en silence." },
    { jp: "Yoi",         dire: "yoï",          sens: "Prêt ! Position d'attente." },
    { jp: "Hajime",      dire: "ha-dji-mé",    sens: "Commencez !" },
    { jp: "Yame",        dire: "ya-mé",        sens: "Stop !" },
    { jp: "Kiai",        dire: "ki-aï",        sens: "Le cri qui concentre l'énergie." },
    { jp: "Kime",        dire: "ki-mé",        sens: "La décision : toute la force au point d'impact." },
    { jp: "Niju kun",    dire: "ni-djou kounne", sens: "Les vingt préceptes laissés par Maître Gichin Funakoshi, fondateur du Shotokan. Le premier : le karaté commence et finit par le salut." },
    { jp: "Zanshin",     dire: "zan-chine",    sens: "Rester vigilant après la technique." },
    { jp: "Kihon",       dire: "ki-onne",      sens: "Les techniques de base." },
    { jp: "Kata",        dire: "ka-ta",        sens: "Enchaînement codifié contre des adversaires imaginaires." },
    { jp: "Kumite",      dire: "kou-mi-té",    sens: "Le combat, avec un partenaire." },
    { jp: "Ichi, ni, san", dire: "i-tchi, ni, sanne", sens: "Un, deux, trois." },
    { jp: "Shi, go, roku", dire: "chi, go, ro-kou",  sens: "Quatre, cinq, six." },
    { jp: "Shichi, hachi", dire: "chi-tchi, ha-tchi", sens: "Sept, huit." },
    { jp: "Ku, ju",      dire: "kou, djou",    sens: "Neuf, dix." }
  ],

  /* Techniques de base : groupe = Positions / Coups de poing / Blocages / Coups de pied */
  kihon: [
    { groupe: "Positions", jp: "Heiko-dachi",    sens: "Position naturelle, pieds parallèles écartés largeur d'épaules." },
    { groupe: "Positions", jp: "Zenkutsu-dachi", sens: "Position avant : genou avant fléchi, jambe arrière tendue." },
    { groupe: "Positions", jp: "Kokutsu-dachi",  sens: "Position arrière : le poids surtout sur la jambe arrière." },
    { groupe: "Positions", jp: "Kiba-dachi",     sens: "Position du cavalier : pieds parallèles, genoux poussés vers l'extérieur." },
    { groupe: "Coups de poing", jp: "Choku-zuki",  sens: "Coup de poing direct, sur place (souvent en heiko-dachi), l'autre main revient à la hanche (hikite)." },
    { groupe: "Coups de poing", jp: "Oi-zuki",     sens: "Coup de poing en avançant, du même côté que la jambe avant." },
    { groupe: "Coups de poing", jp: "Gyaku-zuki",  sens: "Coup de poing du bras opposé à la jambe avant, avec rotation des hanches." },
    { groupe: "Coups de poing", jp: "Kizami-zuki", sens: "Coup de poing rapide du bras avant." },
    { groupe: "Blocages", jp: "Gedan-barai", sens: "Balayage vers le bas, protège le ventre et les jambes." },
    { groupe: "Blocages", jp: "Age-uke",     sens: "Blocage montant, protège le visage." },
    { groupe: "Blocages", jp: "Soto-uke",    sens: "Blocage de l'extérieur vers l'intérieur, niveau moyen." },
    { groupe: "Blocages", jp: "Uchi-uke",    sens: "Blocage de l'intérieur vers l'extérieur, niveau moyen." },
    { groupe: "Blocages", jp: "Shuto-uke",   sens: "Blocage avec le tranchant de la main, souvent en kokutsu-dachi." },
    { groupe: "Coups de pied", jp: "Mae-geri",      sens: "Coup de pied de face." },
    { groupe: "Coups de pied", jp: "Mawashi-geri",  sens: "Coup de pied circulaire." },
    { groupe: "Coups de pied", jp: "Yoko-geri",     sens: "Coup de pied de côté (keage : fouetté, kekomi : pénétrant)." },
    { groupe: "Coups de pied", jp: "Ushiro-geri",   sens: "Coup de pied arrière." }
  ],

  /* Katas Shotokan : mouv = nombre de mouvements */
  katas: [
    { nom: "Heian Shodan", sens: "Esprit paisible, 1er niveau", mouv: 21, note: "Le premier kata : gedan-barai, oi-zuki, age-uke, shuto-uke." },
    { nom: "Heian Nidan",  sens: "Esprit paisible, 2e niveau", mouv: 26, note: "Apparition de mae-geri et yoko-geri." },
    { nom: "Heian Sandan", sens: "Esprit paisible, 3e niveau", mouv: 20, note: "Travail en kiba-dachi et blocages combinés." },
    { nom: "Heian Yondan", sens: "Esprit paisible, 4e niveau", mouv: 27, note: "Plus de rythme et d'équilibre." },
    { nom: "Heian Godan",  sens: "Esprit paisible, 5e niveau", mouv: 23, note: "Se termine par un saut." },
    { nom: "Tekki Shodan", sens: "Cavalier de fer, 1er niveau", mouv: 29, note: "Entièrement en kiba-dachi, déplacements latéraux." },
    { nom: "Bassai Dai",   sens: "Prendre la forteresse", mouv: 42, note: "Kata de ceinture marron et noire, puissant." },
    { nom: "Kanku Dai",    sens: "Regarder le ciel", mouv: 65, note: "Le plus long des katas de base." },
    { nom: "Jion",         sens: "Nom d'un temple", mouv: 47, note: "Kata solide et ancré." },
    { nom: "Empi",         sens: "Vol de l'hirondelle", mouv: 37, note: "Changements de hauteur rapides." }
  ],

  /* Nunchaku : rubrique en construction, on ajoute au fur et à mesure */
  nunchaku: [
    { titre: "On commence en mousse", texte: "Toujours un nunchaku en mousse pour débuter : on apprend les gestes sans risque de se blesser." },
    { titre: "Bien le tenir", texte: "On le tient par le haut d'une branche, sans serrer, pour garder le contrôle." },
    { titre: "Les premiers balancements", texte: "Lents et réguliers, d'un côté puis de l'autre, avant de chercher la vitesse." }
  ]
};
