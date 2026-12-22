/* Histoire du karaté : un épisode par semaine, le jeudi à 18h.
   Un épisode s'affiche tout seul à partir de `publier_le` (heure de Paris). Rien à faire chaque semaine.
   Pour en ajouter un : copier un bloc, changer `id`, `publier_le` et les textes.
   Voir tous les épisodes avant leur date : histoire.html?apercu=1

   schema.type : "carte"   (carte Chine, Okinawa, Japon)
                 "chemin"  etapes: [{t, s}]            une suite avec des flèches
                 "source"  de: [{t, s}], vers: {t, s}  plusieurs origines, un résultat
                 "branches" items: [{t, s, d}]         des cartes côte à côte
                 "paires"  items: [[avant, après, sens]]
                 "kanji"   avant: {k, l, s}, apres: {k, l, s}
   partie : "racines", "naissance" ou "katas" (titres dans PARTIES) */
window.PARTIES = {
  racines: "Les racines, avant Okinawa",
  naissance: "La naissance du karaté",
  katas: "Les katas Shotokan, un par un"
};

window.HISTOIRE = [
  {
    id: "origines", partie: "racines", publier_le: "2026-12-24T18:00:00+01:00", epoque: "Antiquité",
    titre: "Il y a 4 000 ans, déjà des lutteurs",
    schema: {"type":"chemin","etapes":[{"t":"Vers 2000 av. J.-C.","s":"Égypte : les lutteurs de Beni Hassan"},{"t":"648 av. J.-C.","s":"Grèce : le pancrace aux Jeux olympiques"},{"t":"Ier siècle","s":"Chine : un livre cite six chapitres sur le combat à mains nues"}]},
    texte: [
      "Se battre à mains nues est aussi vieux que l'humanité. Mais quand commence-t-on à l'étudier ? En Égypte, il y a environ 4 000 ans, des peintres couvrent les murs de tombes, à Beni Hassan, de plus de 400 couples de lutteurs. On dirait un manuel en images.",
      "En 648 avant J.-C., les Grecs ajoutent le pancrace aux Jeux olympiques : poings, pieds, clés et étranglements, presque tout est permis.",
      "Chaque peuple a donc inventé ses façons de combattre. Le karaté est une branche tardive de cette très longue histoire."
    ],
    legende: { dit: "Le karaté descendrait du pancrace grec, transmis à l'Inde puis à la Chine par les soldats d'Alexandre le Grand.",
               sait: "Aucune preuve. Un corps humain a deux bras et deux jambes : des peuples éloignés peuvent trouver les mêmes gestes sans se copier." },
    sources: [["Lutteurs de Beni Hassan (en anglais)","https://egypt-museum.com/wrestling/"],["Histoire des arts martiaux (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/History_of_martial_arts"]]
  },
  {
    id: "shaolin", partie: "racines", publier_le: "2026-12-31T18:00:00+01:00", epoque: "Ve-XVIIe siècle",
    titre: "Shaolin, le vrai et la légende",
    schema: {"type":"chemin","etapes":[{"t":"621","s":"Des moines aident un futur empereur"},{"t":"728","s":"Une pierre gravée raconte l'épisode"},{"t":"XVIe siècle","s":"Leur bâton est célèbre"},{"t":"XVIIe siècle","s":"La main nue passe au premier plan"}]},
    texte: [
      "Le monastère de Shaolin existe bien, dans le centre de la Chine. Une grande pierre gravée en 728 l'atteste : en 621, ses moines ont pris les armes aux côtés d'un prince, Li Shimin, qui devint empereur.",
      "Mais cette pierre ne parle d'aucune technique ni d'aucun entraînement. Les textes qui décrivent leur art viennent bien plus tard, sous la dynastie Ming. Leur spécialité est d'abord le bâton. Le combat à mains nues s'impose ensuite.",
      "Le nom est resté magique. À Okinawa, plusieurs écoles s'appellent Shorin-ryu : Shorin est la lecture japonaise de Shaolin."
    ],
    legende: { dit: "Le moine indien Bodhidharma aurait créé la boxe de Shaolin, donc l'ancêtre du karaté.",
               sait: "Les historiens ont remonté la piste : la légende vient d'un manuel de gymnastique daté de 1624, plus de mille ans après lui." },
    sources: [["Meir Shahar, The Shaolin Monastery (en anglais)","https://uhpress.hawaii.edu/title/the-shaolin-monastery-history-religion-and-the-chinese-martial-arts/"],["Shaolin (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Shaolin_kung_fu"]]
  },
  {
    id: "general-qi", partie: "racines", publier_le: "2027-01-07T18:00:00+01:00", epoque: "Vers 1560",
    titre: "Le général qui dessinait la boxe",
    schema: {"type":"source","de":[{"t":"Les boxes populaires","s":"Le général compare les styles de son temps"},{"t":"L'armée","s":"Des soldats à former contre les pirates"}],"vers":{"t":"32 postures","s":"Un chapitre de son manuel militaire"}},
    texte: [
      "Vers 1560, les côtes chinoises sont attaquées par des pirates. Le général Qi Jiguang forme des troupes et écrit un grand manuel militaire. Un chapitre surprend : il y présente 32 postures de combat à mains nues.",
      "C'est l'un des plus anciens textes connus sur la boxe chinoise. Il cite plusieurs styles de son époque et en garde les meilleurs gestes.",
      "Son but n'est pas de gagner une bataille avec les poings. Il l'écrit : à la guerre, la main nue ne sert presque à rien. Mais elle assouplit le corps et sert de porte d'entrée au débutant. Voilà une idée que nous partageons encore au dojo."
    ],
    legende: { dit: "La boxe chinoise serait restée la même depuis des millénaires.",
               sait: "Les styles que nous connaissons datent pour la plupart des derniers siècles. Avant Qi Jiguang, les textes précis sont rarissimes." },
    sources: [["Le manuel de Qi Jiguang (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Jixiao_Xinshu"],["Traduction universitaire de son chapitre (en anglais)","https://apps.dtic.mil/sti/tr/pdf/ADA268051.pdf"]]
  },
  {
    id: "grue-blanche", partie: "racines", publier_le: "2027-01-14T18:00:00+01:00", epoque: "XVIIe-XIXe siècle",
    titre: "La femme qui se battait comme une grue",
    schema: {"type":"chemin","etapes":[{"t":"Yongchun, Fujian","s":"Naissance de la boxe de la grue blanche"},{"t":"Fuzhou","s":"Le port où arrivent les gens d'Okinawa"},{"t":"Okinawa","s":"Le Bubishi, recopié par les maîtres"}]},
    texte: [
      "Au sud de la Chine, dans le Fujian, on raconte l'histoire de Fang Qiniang. Au XVIIe siècle, cette jeune femme observe une grue qui esquive et frappe du bec. Elle s'en inspire pour transformer la boxe apprise de son père.",
      "La boxe de la grue blanche se répand dans la région, juste en face d'Okinawa. C'est l'un des styles chinois les plus proches des racines du karaté.",
      "Un recueil en garde la trace : le Bubishi. Il rassemble des textes sur la grue blanche, les points vitaux, les remèdes et les saisies. Les maîtres d'Okinawa se le recopiaient à la main."
    ],
    legende: { dit: "Fang Qiniang aurait tout inventé en regardant un oiseau.",
               sait: "Son histoire est une tradition orale, avec plusieurs versions. Mais le style existe bien, et le Bubishi prouve qu'il était étudié à Okinawa." },
    sources: [["La boxe de la grue blanche (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Fujian_White_Crane"],["Le Bubishi, Fighting Arts (en anglais)","https://fightingarts.com/enter-the-bubishi-part-1-introduction-origins/"]]
  },
  {
    id: "ryukyu", partie: "naissance", publier_le: "2027-01-21T18:00:00+01:00", epoque: "1372-1879",
    titre: "Avant le karaté, un royaume",
    schema: {"type":"carte","legende":"Okinawa, en pleine mer entre la Chine et le Japon. Carte simplifiée."},
    texte: [
      "Le karaté ne naît ni en Chine ni à Tokyo, mais à Okinawa. L'île est alors le cœur d'un royaume indépendant, les Ryukyu, qui vit du commerce en mer.",
      "Dès 1372, le royaume entretient des relations officielles avec la Chine. La tradition raconte qu'en 1392, des familles du Fujian s'installent près de Naha, à Kume. Des marchands, des lettrés et des envoyés voyagent dans les deux sens pendant des siècles. Les techniques de combat voyagent avec eux.",
      "En 1609, le clan japonais de Satsuma envahit les Ryukyu. En 1879, le Japon annexe le royaume, qui devient la préfecture d'Okinawa."
    ],
    legende: { dit: "Le karaté aurait été inventé en secret par des paysans désarmés, pour se défendre contre les samouraïs.",
               sait: "Belle histoire, mais sans preuve solide. Les premiers maîtres connus viennent surtout de familles nobles ou au service du roi." },
    sources: [["Royaume de Ryukyu (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Ryukyu_Kingdom"],["Gregory Smits, Asia-Pacific Journal (en anglais)","https://apjjf.org/wp-content/uploads/2023/11/article-2694.pdf"]]
  },
  {
    id: "techniques", partie: "naissance", publier_le: "2027-01-28T18:00:00+01:00", epoque: "XVIIIe siècle",
    titre: "D'où viennent les techniques ?",
    schema: {"type":"source","de":[{"t":"Le te","s":"La « main » : les pratiques de combat d'Okinawa"},{"t":"La boxe du Fujian","s":"Sud de la Chine, dont le style de la grue blanche"}],"vers":{"t":"Tode 唐手","s":"La « main de Chine »"}},
    texte: [
      "À Okinawa, on appelle simplement cet art « te », la main. Il se mélange peu à peu avec les boxes chinoises, surtout celles du Fujian, dont la grue blanche.",
      "Une trace écrite existe. En 1762, un bateau d'Okinawa s'échoue au Japon. Un lettré interroge les passagers et note leur récit : ils décrivent un Chinois, Kusanku, très habile au combat. Son nom est resté à un kata, que nous appelons Kanku.",
      "Le karaté ancien n'était pas fait que de poings et de pieds. On y trouvait aussi des saisies, des clés et des projections. Beaucoup se cachent encore dans les katas."
    ],
    legende: { dit: "Kusanku aurait apporté à Okinawa le kata qui porte son nom.",
               sait: "Le récit de 1762 décrit un homme habile en saisies, mais ne parle d'aucun kata. Le reste est une supposition." },
    sources: [["Kusanku et le récit d'Oshima (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/K%C5%ABsank%C5%AB"],["Le récit d'Oshima, par Jesse Enkamp (en anglais)","https://www.karatebyjesse.com/kusankun-the-oshima-incident"]]
  },
  {
    id: "trois-villes", partie: "naissance", publier_le: "2027-02-04T18:00:00+01:00", epoque: "XIXe siècle",
    titre: "Trois villes, trois couleurs",
    schema: {"type":"branches","items":[{"t":"Shuri","s":"La ville du roi","d":"Sokon Matsumura, puis Anko Itosu. Rapide et direct."},{"t":"Tomari","s":"Le petit port","d":"Proche de Shuri, avec ses propres versions des katas."},{"t":"Naha","s":"Le grand port","d":"Kanryo Higaonna. Respiration, ancrage, courte distance."}]},
    texte: [
      "Au XIXe siècle, on s'entraîne dans trois villes voisines. On parlera plus tard de Shuri-te, Tomari-te et Naha-te : la « main » de chaque ville.",
      "À Shuri, Sokon Matsumura sert les rois des Ryukyu et forme toute une génération, dont Anko Itosu. À Naha, Kanryo Higaonna (1853-1915) part étudier la boxe chinoise à Fuzhou, dans le Fujian, puis enseigne à son retour.",
      "Notre karaté Shotokan descend surtout de la lignée de Shuri."
    ],
    legende: { dit: "Il y aurait eu trois écoles bien séparées, chacune avec ses secrets.",
               sait: "Ces villes se touchent presque, et les maîtres se connaissaient. Le classement en trois styles est venu après coup." },
    sources: [["Sokon Matsumura (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/S%C5%8Dkon_Matsumura"],["Higaonna à Fuzhou, université MSU Denver (en anglais)","https://msudenver.edu/wp-content/uploads/2025/01/Brothers-in-Strange-Lands-Rowdy-Scholar.pdf"]]
  },
  {
    id: "itosu", partie: "naissance", publier_le: "2027-02-11T18:00:00+01:00", epoque: "1900-1915",
    titre: "Itosu fait entrer le karaté à l'école",
    schema: {"type":"chemin","etapes":[{"t":"Avant","s":"Un maître, quelques élèves, souvent en privé"},{"t":"Vers 1904","s":"Le karaté enseigné dans les écoles d'Okinawa"},{"t":"1908","s":"Itosu écrit ses dix préceptes"}]},
    texte: [
      "Sans Anko Itosu (1831-1915), nous ne ferions sans doute pas de karaté à Haussy. Au début du XXe siècle, il obtient que cet art soit enseigné aux écoliers d'Okinawa.",
      "Il faut alors tout adapter. On travaille en groupe, par étapes, avec des gestes moins dangereux. Pour les débutants, il met au point cinq katas courts : les Pinan, que nous appelons Heian.",
      "En 1908, il résume sa vision dans une lettre en dix points. Le karaté y devient aussi une éducation du corps et du caractère."
    ],
    legende: { dit: "Itosu aurait inventé les Pinan à partir de rien.",
               sait: "Il s'est appuyé sur des katas plus anciens, dont Kusanku, et sans doute sur une forme appelée Channan." },
    sources: [["Anko Itosu (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Anko_Itosu"],["Les Pinan (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Pinan"]]
  },
  {
    id: "funakoshi", partie: "naissance", publier_le: "2027-02-18T18:00:00+01:00", epoque: "1922",
    titre: "1922 : Funakoshi arrive à Tokyo",
    schema: {"type":"chemin","etapes":[{"t":"Okinawa","s":"Élève d'Asato et d'Itosu"},{"t":"Tokyo, 1922","s":"Démonstration, puis invitation au Kodokan"},{"t":"1924","s":"Club de l'université Keio, premiers dan"}]},
    texte: [
      "Gichin Funakoshi (1868-1957) est instituteur à Okinawa. Au printemps 1922, il présente le karaté à Tokyo, lors d'une exposition du ministère de l'Éducation. Il apporte des photos de positions et de katas, collées sur de longs rouleaux.",
      "Jigoro Kano, le fondateur du judo, l'invite à faire une démonstration dans son dojo. Funakoshi pensait rentrer chez lui. Il restera.",
      "Le judo a beaucoup inspiré la suite : la tenue blanche, les ceintures et les grades. Funakoshi décerne les premiers dan de karaté en 1924."
    ],
    legende: { dit: "Funakoshi serait le premier et le seul à avoir fait connaître le karaté au Japon.",
               sait: "Il a joué le rôle le plus important, mais Choki Motobu, Kenwa Mabuni et Chojun Miyagi y ont aussi enseigné." },
    sources: [["Funakoshi, Japan Karate Association (en anglais)","https://www.jka.or.jp/en/about-jka/supreme-master-funakoshi-gichin"],["Le club de l'université Keio (en anglais)","https://www.keio.ac.jp/en/about/public-relations/mita-hyoron/other/202205-1"]]
  },
  {
    id: "main-vide", partie: "naissance", publier_le: "2027-02-25T18:00:00+01:00", epoque: "1905-1936",
    titre: "De la main de Chine à la main vide",
    schema: {"type":"kanji","avant":{"k":"唐手","l":"Kara-te","s":"La main de Chine"},"apres":{"k":"空手","l":"Kara-te","s":"La main vide"}},
    texte: [
      "Le mot « karaté » a changé de sens sans changer de son. Au départ, il s'écrit avec le signe de la Chine. Mais « kara » peut aussi s'écrire avec un autre signe, qui veut dire « vide ».",
      "Chomo Hanashiro emploie cette écriture dès 1905. Funakoshi et le club de l'université Keio l'adoptent autour de 1929. Le 25 octobre 1936, des maîtres réunis à Naha choisissent officiellement « main vide ».",
      "On ajoute aussi « do », la voie, comme dans judo ou kendo. C'est le « Do » de Sensei Karaté Do."
    ],
    legende: { dit: "« Main vide » voudrait seulement dire « sans arme ».",
               sait: "C'est le premier sens. Funakoshi y voyait aussi un esprit vidé de l'orgueil. Et le contexte a compté : le Japon des années 1930, en conflit avec la Chine, préférait un nom japonais." },
    sources: [["La réunion de 1936, compte rendu (en anglais)","https://www.oocities.org/sanzinsoo/meeting.html"],["Le changement de nom, Fighting Arts (en anglais)","https://fightingarts.com/whats-in-a-name/"]]
  },
  {
    id: "ecoles", partie: "naissance", publier_le: "2027-03-04T18:00:00+01:00", epoque: "Années 1930",
    titre: "Quatre grandes écoles",
    schema: {"type":"branches","items":[{"t":"Shotokan","s":"Gichin Funakoshi","d":"Positions longues, puissance. C'est notre école."},{"t":"Goju-ryu","s":"Chojun Miyagi","d":"« Dur et souple » : respiration, courte distance."},{"t":"Shito-ryu","s":"Kenwa Mabuni","d":"Réunit Shuri et Naha, avec un très grand nombre de katas."},{"t":"Wado-ryu","s":"Hironori Otsuka","d":"« Voie de la paix » : esquives venues du jujitsu."}]},
    texte: [
      "Dans les années 1930, les organisations japonaises d'arts martiaux demandent à chaque maître de donner un nom à son style. Les écoles que nous connaissons prennent forme à ce moment-là.",
      "« Shoto » était le nom de poète de Funakoshi. Il veut dire « les vagues des pins », le bruit du vent dans les arbres. Ses élèves appellent son dojo Shotokan, la maison de Shoto.",
      "Shito-ryu vient des noms des deux maîtres de Mabuni : Itosu et Higaonna. Il existe bien d'autres écoles, à Okinawa comme ailleurs."
    ],
    legende: { dit: "Funakoshi aurait créé une école nommée Shotokan.",
               sait: "C'était le nom de son dojo, à Tokyo, détruit par les bombardements de 1945. Lui parlait simplement de karaté." },
    sources: [["Kenwa Mabuni et le Shito-ryu (en anglais)","https://ryukyu-bugei.com/?p=5404"],["Le Shotokan (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Shotokan"]]
  },
  {
    id: "evolution", partie: "naissance", publier_le: "2027-03-11T18:00:00+01:00", epoque: "1920-1950",
    titre: "Comment les techniques ont changé",
    schema: {"type":"paires","tete":["À Okinawa","Au Japon","Pourquoi"],"items":[["Positions hautes","Positions longues et basses","Renforcer les jambes, travailler l'allonge"],["Courte distance","Longue distance","Le combat entre élèves"],["Un ou deux élèves","De grands groupes en ligne","L'école et l'université"],["Saisies et clés","Poings et pieds en avant","Se distinguer du judo"]]},
    texte: [
      "Compare une vieille photo d'Okinawa et un cours d'aujourd'hui : ce n'est plus tout à fait le même karaté. En passant par les universités japonaises, il s'est allongé, abaissé et accéléré.",
      "Yoshitaka Funakoshi (1906-1945), le fils de Gichin, a beaucoup compté dans ce changement. On lui attribue souvent les positions très basses et le développement de coups de pied comme mawashi-geri.",
      "C'est aussi l'époque où le combat à deux, le kumite, prend sa place à côté du kihon et du kata."
    ],
    legende: { dit: "Le karaté d'aujourd'hui serait exactement celui des anciens maîtres.",
               sait: "Il a toujours évolué. Funakoshi l'écrivait lui-même : le karaté de son époque n'était déjà plus celui de sa jeunesse." },
    sources: [["Le Shotokan (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Shotokan"],["Le karaté (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Karate"]]
  },
  {
    id: "monde", partie: "naissance", publier_le: "2027-03-18T18:00:00+01:00", epoque: "1949-1975",
    titre: "Le karaté conquiert le monde, et la France",
    schema: {"type":"chemin","etapes":[{"t":"1949","s":"La Japan Karate Association"},{"t":"1970","s":"Premiers Mondiaux, à Tokyo"},{"t":"1972","s":"Paris : la France titrée par équipe"},{"t":"1975","s":"La fédération française reconnue"}]},
    texte: [
      "Après la guerre, les élèves de Funakoshi s'organisent et envoient des instructeurs à l'étranger. Le karaté devient aussi un sport, avec des règles et des arbitres.",
      "En France, le pionnier s'appelle Henry Plée. Né à Arras en 1923, presque un voisin, il fait connaître le karaté à Paris dans les années 1950. On l'appelle le père du karaté européen.",
      "En 1970, 33 pays se retrouvent à Tokyo pour les premiers championnats du monde. Deux ans plus tard, à Paris, la France remporte le titre par équipe."
    ],
    legende: { dit: "Le Japon aurait toujours dominé le karaté sportif.",
               sait: "En 1972, il quitte Paris sans une médaille. Les titres vont à la France et au Brésilien Luiz Watanabe." },
    sources: [["Mondiaux 1972 (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/1972_World_Karate_Championships"],["Karaté, encyclopédie Larousse","https://www.larousse.fr/encyclopedie/divers/karat%C3%A9/63741"],["Henry Plée (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Henry_Pl%C3%A9e"]]
  },
  {
    id: "aujourdhui", partie: "naissance", publier_le: "2027-03-25T18:00:00+01:00", epoque: "Aujourd'hui",
    titre: "Des Jeux olympiques à Haussy",
    schema: {"type":"chemin","etapes":[{"t":"Okinawa","s":"Matsumura, Itosu"},{"t":"Tokyo","s":"Funakoshi"},{"t":"Paris","s":"Les pionniers français"},{"t":"Haussy","s":"Sensei Karaté Do, depuis 2023"}]},
    texte: [
      "En août 2021, le karaté entre aux Jeux olympiques, à Tokyo. Le Français Steven Da Costa gagne l'or en combat, en moins de 67 kg. En kata, l'or masculin revient à Ryo Kiyuna, né à Okinawa. La boucle est bouclée.",
      "Le karaté n'était pas au programme de Paris en 2024 et ne sera pas à celui de Los Angeles en 2028. Il se pratique pourtant partout : la France compte près de 250 000 licenciés.",
      "Et depuis 2023, un petit dojo du Cambrésis continue l'histoire. À chaque salut, tu ajoutes une ligne."
    ],
    legende: { dit: "Le karaté serait soit un sport, soit un art martial.",
               sait: "Il est les deux, et aussi une éducation. Itosu le défendait déjà dans les écoles, il y a plus de cent ans." },
    sources: [["Lettre ouverte de la FFKaraté, 2021","https://www.ffkarate.fr/wp-content/uploads/2021/08/Lettre-ouverte-karate-2024.pdf"],["Le karaté aux Jeux (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Karate_at_the_Summer_Olympics"],["Ville de Paris, 2025","https://www.paris.fr/pages/ou-faire-du-karate-a-paris-30017"]]
  },
  {
    id: "katas", partie: "katas", publier_le: "2027-04-01T18:00:00+02:00", epoque: "Les katas",
    titre: "Le kata, un livre sans papier",
    schema: {"type":"branches","items":[{"t":"Les anciens","s":"Origine chinoise ou inconnue","d":"Kanku, Bassai, Hangetsu, Empi…"},{"t":"Ceux de l'école","s":"Itosu, début du XXe siècle","d":"Les cinq Heian, pour apprendre par étapes."},{"t":"Les plus récents","s":"Japon, XXe siècle","d":"Les Taikyoku : une seule idée, répétée."}]},
    texte: [
      "Comment transmettre un art du combat presque sans écrits ? En le faisant apprendre par cœur au corps. C'est le rôle du kata : une suite de gestes qui garde les techniques en mémoire.",
      "Un kata n'est pas figé. Chaque maître l'a un peu modifié, et c'est pourquoi le même kata change d'une école à l'autre.",
      "Au dojo, on commence par les plus récents, Taikyoku puis Heian, avant de remonter vers les plus anciens. On apprend donc l'histoire à l'envers !"
    ],
    legende: { dit: "Un kata serait un combat contre des adversaires qui arrivent de tous les côtés.",
               sait: "On y voit plutôt une collection de réponses à des situations. L'étude de leur sens s'appelle le bunkai." },
    sources: [["Les katas de karaté (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Karate_kata"],["Les 15 katas de Funakoshi, Fighting Arts (en anglais)","https://fightingarts.com/?p=6250"]]
  },
  {
    id: "les-26", partie: "katas", publier_le: "2027-04-08T18:00:00+02:00", epoque: "Les katas",
    titre: "Les 26 katas Shotokan : 15, puis 11",
    schema: {"type":"branches","items":[{"t":"Les 15 de Funakoshi","s":"Enseignés dès 1922","d":"5 Heian, 3 Tekki, Bassai Dai, Kanku Dai, Empi, Hangetsu, Jion, Jitte, Gankaku."},{"t":"Les 11 ajoutés","s":"Surtout à partir des années 1930","d":"Bassai Sho, Kanku Sho, Chinte, Jiin, Meikyo, Wankan, Nijushiho, Sochin, Unsu, Gojushiho Dai et Sho."}]},
    texte: [
      "On compte en général 26 katas en Shotokan, plus les Taikyoku. Ils ne sont pas arrivés tous ensemble.",
      "Gichin Funakoshi en emporte 15 à Tokyo et les décrit dans ses livres. Les autres entrent dans l'école plus tard, en grande partie grâce à son fils Yoshitaka et à Kenwa Mabuni, le fondateur du Shito-ryu, qui connaissait un nombre immense de katas.",
      "Dans les prochains épisodes, nous les prenons famille par famille : d'où ils viennent, qui les a transmis, et ce que l'on ignore encore."
    ],
    legende: { dit: "Les 26 katas formeraient un ensemble ancien, pensé d'un bloc.",
               sait: "C'est une collection. Elle réunit des katas de Shuri, de Tomari et de Naha, remaniés à des époques différentes." },
    sources: [["Comparatif des katas par style, Penn State (en anglais)","https://sites.psu.edu/shotokan/files/2018/11/KataSyllabusByStyle-2l75imj.pdf"],["Les 15 katas de Funakoshi, Joe Swift (en anglais)","https://fightingarts.com/?p=6249"]]
  },
  {
    id: "noms-katas", partie: "katas", publier_le: "2027-04-15T18:00:00+02:00", epoque: "Les katas",
    titre: "Pourquoi nos katas ont changé de nom",
    schema: {"type":"paires","tete":["À Okinawa","En Shotokan","Le sens"],"items":[["Pinan","Heian","Paix et tranquillité"],["Naihanchi","Tekki","Cavalier de fer"],["Passai","Bassai","Prendre la forteresse"],["Kushanku","Kanku","Regarder le ciel"],["Wanshu","Empi","Vol de l'hirondelle"],["Chinto","Gankaku","Grue sur un rocher"],["Seisan","Hangetsu","Demi-lune"]]},
    texte: [
      "En arrivant au Japon, les katas portaient des noms d'Okinawa ou de Chine, difficiles à comprendre pour les élèves de Tokyo. Funakoshi leur donne des noms japonais, souvent très imagés.",
      "D'autres écoles ont gardé les noms anciens. En compétition, il est donc normal d'entendre annoncer Kushanku ou Seisan.",
      "Un piège à connaître : Funakoshi a aussi inversé les deux premiers Pinan. Notre Heian Shodan correspond au Pinan Nidan des autres écoles."
    ],
    legende: { dit: "Le nom d'un kata expliquerait toujours son contenu.",
               sait: "Parfois seulement. Dans Kanku, le premier geste regarde bien le ciel. Mais le sens d'origine de Passai ou de Naihanchi reste discuté." },
    sources: [["Tableau des noms de katas (en anglais)","https://www.oocities.org/matsubayashiryu/kata_history.html"],["Passai (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Passai"]]
  },
  {
    id: "taikyoku", partie: "katas", publier_le: "2027-04-22T18:00:00+02:00", epoque: "Les katas",
    titre: "Les Taikyoku, les plus jeunes",
    schema: {"type":"chemin","etapes":[{"t":"Heian Shodan","s":"Le modèle : le même tracé"},{"t":"Années 1930","s":"Yoshitaka Funakoshi le simplifie"},{"t":"Taikyoku","s":"Un blocage, une attaque, une position"}]},
    texte: [
      "Ce sont les premiers que l'on apprend, et pourtant les plus récents. Les Taikyoku naissent au Japon, dans les années 1930. On les doit à Yoshitaka Funakoshi, et c'est son père Gichin qui les présente et leur donne leur nom.",
      "Il fallait enseigner à de grands groupes d'étudiants. L'idée est simple : garder le tracé de Heian Shodan et enlever tout le reste.",
      "Taikyoku s'écrit 太極, comme le « tai-chi » chinois. On traduit par « grand ultime » ou « cause première » : le point d'où tout part."
    ],
    legende: { dit: "Taikyoku serait un kata pour enfants.",
               sait: "Funakoshi voyait au contraire dans ce kata très simple un exercice auquel l'expert finit par revenir." },
    sources: [["Taikyoku (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Taikyoku"]]
  },
  {
    id: "heian", partie: "katas", publier_le: "2027-04-29T18:00:00+02:00", epoque: "Les katas",
    titre: "Les cinq Heian et le mystère Channan",
    schema: {"type":"chemin","etapes":[{"t":"Channan ?","s":"Une forme plus ancienne, aujourd'hui perdue"},{"t":"Pinan, 1904","s":"Itosu les introduit à Okinawa"},{"t":"Heian","s":"Funakoshi change la lecture du nom"}]},
    texte: [
      "Les Heian sont l'œuvre d'Anko Itosu. Il les introduit à Okinawa vers 1904, pour les élèves des écoles. On y reconnaît des morceaux de katas plus longs, surtout de Kanku.",
      "Choki Motobu, qui l'a connu, raconte une scène étonnante. Il voit un jour des élèves faire un kata qu'il connaissait sous le nom de Channan, un peu différent. Itosu lui répond que la forme a changé, et que les élèves préfèrent le nom Pinan.",
      "Pinan et Heian s'écrivent avec les mêmes signes, 平安 : paix et tranquillité. Seule la prononciation change."
    ],
    legende: { dit: "Itosu aurait appris ces katas d'un naufragé chinois.",
               sait: "C'est une théorie parmi d'autres. Les témoins directs, dont Motobu, désignent Itosu comme leur créateur." },
    sources: [["Pinan et Naihanchi, Joe Swift (en anglais)","https://fightingarts.com/?p=6250"],["Channan, le kata perdu ? (en anglais)","https://fightingarts.com/?p=5121"]]
  },
  {
    id: "tekki", partie: "katas", publier_le: "2027-05-06T18:00:00+02:00", epoque: "Les katas",
    titre: "Tekki, le cavalier de fer",
    schema: {"type":"chemin","etapes":[{"t":"Naihanchi","s":"Kata ancien de Shuri, origine chinoise probable"},{"t":"Itosu","s":"Il développe la série"},{"t":"Tekki","s":"Funakoshi le rebaptise au Japon"}]},
    texte: [
      "Trois katas, une seule ligne, une seule position : kiba-dachi, le cavalier. Tekki Shodan est le plus ancien. C'était un kata de base à Okinawa, avant l'arrivée des Pinan.",
      "Nidan et Sandan sont le plus souvent attribués à Itosu. Autre hypothèse : les trois formaient au départ un seul long kata, coupé ensuite.",
      "Choki Motobu, combattant célèbre, en faisait le cœur de sa pratique. Funakoshi, lui, raconte avoir passé environ dix ans sur ces trois katas."
    ],
    legende: { dit: "On se déplacerait de côté parce qu'on se bat dos à un mur, ou sur un bateau.",
               sait: "Aucune source solide ne le confirme. On y voit plutôt du combat rapproché : saisies, contrôles et coups courts." },
    sources: [["Naihanchi (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Naihanchi"],["Naihanchi, par Iain Abernethy (en anglais)","https://iainabernethy.co.uk/node/25"]]
  },
  {
    id: "bassai", partie: "katas", publier_le: "2027-05-13T18:00:00+02:00", epoque: "Les katas",
    titre: "Bassai, une forteresse aux mille versions",
    schema: {"type":"chemin","etapes":[{"t":"Matsumura","s":"La version la plus chinoise"},{"t":"Oyadomari","s":"La version de Tomari"},{"t":"Itosu","s":"Passai Dai, notre Bassai Dai"}]},
    texte: [
      "Passai est sans doute le kata d'Okinawa qui a le plus de versions connues. Chaque maître avait la sienne. La nôtre, Bassai Dai, vient d'Anko Itosu.",
      "On traduit souvent par « prendre la forteresse ». Cela va bien à ce kata puissant, mais cette traduction est venue tard. Le sens d'origine est perdu : certains y entendent « léopard et lion », d'autres « huit forteresses », d'autres un nom propre.",
      "Bassai Sho, le petit frère, est attribué à Itosu. Funakoshi ne l'avait pas mis dans ses 15 katas."
    ],
    legende: { dit: "Bassai voudrait dire, depuis toujours, « prendre la forteresse ».",
               sait: "Au départ, le nom ne s'écrivait qu'avec des sons. Les signes ont été choisis après, pour lui donner un sens." },
    sources: [["Passai, Joe Swift (en anglais)","https://fightingarts.com/?p=6250"],["Passai (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Passai"]]
  },
  {
    id: "kanku", partie: "katas", publier_le: "2027-05-20T18:00:00+02:00", epoque: "Les katas",
    titre: "Kanku, le visiteur de 1762",
    schema: {"type":"chemin","etapes":[{"t":"1762","s":"Un récit écrit cite Koshankin"},{"t":"Kushanku","s":"Plusieurs lignées à Okinawa"},{"t":"Kanku","s":"« Regarder le ciel », selon Funakoshi"}]},
    texte: [
      "Rares sont les katas liés à un document daté. En 1762, le lettré Tobe Ryoen interroge les passagers d'un bateau d'Okinawa échoué au Japon. L'un d'eux décrit un Chinois, Koshankin, qui montrait une technique de saisie.",
      "Notre kata porte son nom. Funakoshi l'a rebaptisé Kanku, « regarder le ciel », d'après le premier geste : les mains montent et encadrent le ciel.",
      "Kanku Dai est l'un de nos plus longs katas. Itosu y a puisé pour créer les Heian. Kanku Sho, plus court, lui est attribué aussi."
    ],
    legende: { dit: "Ce serait un kata de combat de nuit, où l'on cherche l'adversaire dans le noir.",
               sait: "Le chercheur Joe Swift n'a trouvé cette idée dans aucune source ancienne. Et on ignore si Koshankin était un nom, un titre ou un surnom." },
    sources: [["Kushanku, Joe Swift (en anglais)","https://fightingarts.com/?p=6250"],["Le récit d'Oshima (en anglais)","https://www.karatebyjesse.com/kusankun-the-oshima-incident"]]
  },
  {
    id: "empi", partie: "katas", publier_le: "2027-05-27T18:00:00+02:00", epoque: "Les katas",
    titre: "Empi et l'ambassadeur",
    schema: {"type":"source","de":[{"t":"Wang Ji ?","s":"Un envoyé chinois, venu en 1683"},{"t":"« Maître Wang » ?","s":"Un professeur chinois inconnu"},{"t":"« Prince » ?","s":"Wansu, un titre de cour à Okinawa"}],"vers":{"t":"Wanshu","s":"Devenu Empi, le vol de l'hirondelle"}},
    texte: [
      "Avec ses montées, ses descentes et son saut, Empi porte bien son nom : le vol de l'hirondelle. C'est Funakoshi qui l'a choisi. À Okinawa, ce kata lié à Tomari s'appelle Wanshu.",
      "On l'attribue souvent à Wang Ji, envoyé de l'empereur de Chine en 1683. L'homme a existé, son voyage est bien documenté, il a même écrit un livre sur les Ryukyu.",
      "Mais rien ne le relie au kata. C'était un lettré de haut rang, resté quelques mois. L'historien Andreas Quast, qui a cherché, propose une piste plus simple : à Okinawa, « wansu » se disait pour « prince »."
    ],
    legende: { dit: "Empi serait le kata d'un ambassadeur expert en boxe chinoise.",
               sait: "Possible, mais jamais prouvé. Les premiers livres de Funakoshi n'écrivaient déjà plus ce nom qu'avec des sons : son sens était oublié." },
    sources: [["Wanshu et Wang Ji, Ryukyu Bugei (en anglais)","https://ryukyu-bugei.com/?p=4675"],["Wanshu, Joe Swift (en anglais)","https://fightingarts.com/?p=6252"]]
  },
  {
    id: "hangetsu", partie: "katas", publier_le: "2027-06-03T18:00:00+02:00", epoque: "Les katas",
    titre: "Hangetsu, vu par l'envoyé de Chine",
    schema: {"type":"chemin","etapes":[{"t":"Fujian","s":"Une parenté probable avec la grue blanche"},{"t":"1867","s":"Seisan montré devant un envoyé chinois"},{"t":"Hangetsu","s":"« Demi-lune », comme le pas du kata"}]},
    texte: [
      "Le 24 mars 1867, à Shuri, Seisho Aragaki présente son art devant un envoyé chinois. Au programme figure Seisan : c'est l'une des plus anciennes démonstrations de kata dont on ait la date.",
      "Seisan est notre Hangetsu. Son nom veut dire « treize ». Treize quoi ? Techniques, énergies, principes : personne ne le sait.",
      "Avec sa respiration et ses positions serrées, il ne ressemble à aucun autre kata Shotokan. Il rappelle les katas de Naha. Funakoshi l'a rebaptisé « demi-lune », comme l'arc que dessine le pied."
    ],
    legende: { dit: "Il aurait été créé par un Chinois appelé Seishan.",
               sait: "Sans fondement, selon Joe Swift. Certains pensent que Funakoshi l'aurait appris à Tomari, et non de ses maîtres de Shuri." },
    sources: [["Seisan, Joe Swift (en anglais)","https://fightingarts.com/?p=6252"],["Seisho Aragaki (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Arakaki_Seish%C5%8D"]]
  },
  {
    id: "jion", partie: "katas", publier_le: "2027-06-10T18:00:00+02:00", epoque: "Les katas",
    titre: "Jion, Jitte, Jiin : les trois frères",
    schema: {"type":"branches","items":[{"t":"Jion","s":"Le nom d'un temple ?","d":"Les bases du Shotokan, grandes et franches."},{"t":"Jitte","s":"« Dix mains »","d":"Court et solide. Peut-être un ancien kata de bâton."},{"t":"Jiin","s":"Le plus rare","d":"Sorti du programme de la JKA, gardé par d'autres groupes."}]},
    texte: [
      "Ces trois katas commencent par le même geste : le poing droit dans la main gauche. C'est un salut que l'on retrouve dans la boxe chinoise. On les rattache à Tomari, le petit port d'Okinawa.",
      "Jion et Jitte font partie des 15 katas de Funakoshi. Dès 1914, il décrit Jitte dans un journal. Itosu, qui a modifié tant de katas, semble avoir peu touché à ceux-là.",
      "Jiin a eu moins de chance. Le manuel de référence de Masatoshi Nakayama ne le reprend pas, et beaucoup de clubs ne l'enseignent plus."
    ],
    legende: { dit: "Jion viendrait d'un temple chinois du même nom, le Jion-ji.",
               sait: "Le maître Hirokazu Kanazawa l'a supposé, à cause du nom. Aucun document ne le confirme." },
    sources: [["Le groupe Jion (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Jion_kata_group"],["Jitte et Jion, Joe Swift (en anglais)","https://fightingarts.com/?p=6252"],["Jiin, Richard Overill (en anglais)","https://nms.kcl.ac.uk/richard.overill/Ji'in.pdf"]]
  },
  {
    id: "gankaku", partie: "katas", publier_le: "2027-06-17T18:00:00+02:00", epoque: "Les katas",
    titre: "Gankaku, Chinte et le naufragé",
    schema: {"type":"source","de":[{"t":"Un naufragé d'Annan","s":"Il enseigne à Tomari, puis rentre chez lui"}],"vers":{"t":"Un kata par élève","s":"Chinto (Gankaku), Chinte, Jiin, Jitte"}},
    texte: [
      "En janvier 1914, Funakoshi publie un article dans un journal d'Okinawa, d'après les souvenirs de son maître Asato. Il y raconte qu'un naufragé venu d'« Annan » a enseigné à Tomari. Pressé de repartir, il aurait confié un kata différent à chaque élève.",
      "Chinto est devenu Gankaku, « la grue sur un rocher », pour ses équilibres sur une jambe. Notre version vient d'Itosu.",
      "Chinte veut dire « mains rares ». On y trouve des gestes absents des autres katas Shotokan : grands cercles, main ouverte, pique des doigts. Funakoshi a voulu le renommer Shoin. Ses élèves n'ont pas suivi."
    ],
    legende: { dit: "Chinto serait un pirate chinois que Matsumura n'arrivait pas à battre.",
               sait: "Belle scène, mais sans preuve. Le texte de 1914 parle seulement d'un naufragé, et sans doute de Matsumora, de Tomari, plutôt que de Matsumura." },
    sources: [["Chinto, Joe Swift (en anglais)","https://fightingarts.com/?p=6252"],["Chinte, Richard Overill (en anglais)","https://nms.kcl.ac.uk/richard.overill/Chinte.pdf"]]
  },
  {
    id: "meikyo-wankan", partie: "katas", publier_le: "2027-06-24T18:00:00+02:00", epoque: "Les katas",
    titre: "Meikyo et Wankan, les discrets",
    schema: {"type":"branches","items":[{"t":"Meikyo","s":"« Miroir poli »","d":"Tiré de Rohai, un kata de Tomari qu'Itosu avait décliné en trois."},{"t":"Wankan","s":"« Couronne du roi »","d":"Le plus court du Shotokan : 21 mouvements, un seul kiai."}]},
    texte: [
      "Meikyo vient de Rohai, un nom qui évoque le héron. Il en existe trois versions en Shito-ryu. Funakoshi se serait appuyé surtout sur la deuxième pour créer Meikyo, « le miroir poli ».",
      "Wankan est le plus mystérieux. À Tomari, Kokan Oyadomari (1827-1905) l'enseignait. En Shotokan, il serait arrivé avec Yoshitaka Funakoshi, mort en 1945 avant d'avoir fini de l'adapter.",
      "Cela expliquerait pourquoi il s'arrête si vite. Dans les autres écoles, Wankan est nettement plus long."
    ],
    legende: { dit: "Wankan serait la couronne des rois d'Okinawa.",
               sait: "Traduction douteuse : les rois des Ryukyu ne portaient pas ce genre de couronne. Et le rôle de Yoshitaka repose sur un témoignage oral." },
    sources: [["Wankan, Richard Overill (en anglais)","https://nms.kcl.ac.uk/richard.overill/Wankan.pdf"],["Meikyo et Rohai, Richard Overill (en anglais)","https://nms.kcl.ac.uk/richard.overill/Meikyo-rohai.pdf"]]
  },
  {
    id: "aragaki", partie: "katas", publier_le: "2027-07-01T18:00:00+02:00", epoque: "Les katas",
    titre: "Nijushiho, Sochin, Unsu : l'héritage d'Aragaki",
    schema: {"type":"chemin","etapes":[{"t":"Seisho Aragaki","s":"1840-1918, okinawaïen formé à la boxe chinoise"},{"t":"Kenwa Mabuni","s":"Il conserve ses katas"},{"t":"Yoshitaka Funakoshi","s":"Il les apporte au Shotokan"}]},
    texte: [
      "Le même Aragaki qui montra Seisan en 1867 est lié à trois autres katas : Niseishi, Sochin et Unsu. Il n'a pas fondé d'école, mais il a formé ou influencé plusieurs grands maîtres.",
      "Ces katas passent par Kenwa Mabuni. Dans les années 1930, Yoshitaka Funakoshi les étudie avec lui et les adapte au style Shotokan.",
      "Le changement est visible. Son Sochin repose sur une position basse et enracinée, fudo-dachi, là où l'ancien utilisait des positions plus courtes. Unsu, « mains en nuage », et son saut tournant sont devenus un grand classique de compétition."
    ],
    legende: { dit: "Unsu serait un kata Shotokan moderne, fait pour la compétition.",
               sait: "Sa forme a évolué, mais une version d'Unsu était déjà enseignée par Aragaki au XIXe siècle." },
    sources: [["Seisho Aragaki (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Arakaki_Seish%C5%8D"],["Histoire de Sochin (en anglais)","https://www.historyoffighting.com/the-blog/the-history-of-sochin"]]
  },
  {
    id: "gojushiho", partie: "katas", publier_le: "2027-07-08T18:00:00+02:00", epoque: "Les katas",
    titre: "Gojushiho, deux noms échangés",
    schema: {"type":"chemin","etapes":[{"t":"Useishi","s":"« Cinquante-quatre », lignée de Matsumura"},{"t":"Itosu","s":"Il en transmet sa version"},{"t":"Dai et Sho","s":"Deux katas en Shotokan"}]},
    texte: [
      "Voici le sommet du programme. Gojushiho veut dire « cinquante-quatre pas ». À Okinawa, on dit Useishi. La tradition le fait remonter à Sokon Matsumura, et son style reste très chinois.",
      "Cinquante-quatre, c'est la moitié de 108, un nombre sacré dans le bouddhisme. Lien réel ou coïncidence ? On ne sait pas.",
      "Le Shotokan en pratique deux : Dai et Sho. Mais attention, selon les organisations, les deux noms sont inversés. Avant une compétition ou un stage, mieux vaut vérifier !"
    ],
    legende: { dit: "Un champion aurait annoncé le mauvais nom en compétition, et la JKA aurait tout inversé pour ne pas lui faire honte.",
               sait: "L'anecdote circule beaucoup, mais elle est contestée. Kanazawa a expliqué avoir lui-même changé les noms en fondant son organisation." },
    sources: [["Gojushiho (Wikipédia, en anglais)","https://en.wikipedia.org/wiki/Goj%C5%ABshiho"],["Histoire de Gojushiho (en anglais)","https://historyoffighting.com/the-blog/the-history-of-the-gojushiho-kata"]]
  }
];
