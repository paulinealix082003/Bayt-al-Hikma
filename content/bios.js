/* Biographies et postérité de chaque savant.
   PREMIER JET À VÉRIFIER (dates, filiations, attributions) avant toute publication.
   influenced : [nom, comment, id si le savant est au catalogue] */
"use strict";

const BIOS = {
 "ibnhazm": {"formation":"Né à Cordoue en 994 dans une famille proche du pouvoir omeyyade, il reçoit une éducation soignée en religion et en lettres.","career":"La guerre civile bouleverse sa vie : exil, prison et fonctions de vizir. Il se consacre ensuite au savoir, adopte l'école zahirite et meurt en 1064 près de Niebla.","works":"Tawq al-Hamâma sur l'amour, Al-Muhallâ en droit, Al-Ihkâm sur les fondements, Al-Fisal sur les religions et les écoles, Al-Akhlâq wa-l-Siyar en morale.","legacy":"Penseur indépendant et polémiste vigoureux. Ses positions, notamment sur les Attributs divins et l'analogie, sont discutées par d'autres savants sunnites.","influenced":[["Al-Humaydî","son élève"],["Ibn Taymiyya","le lit et critique certaines de ses thèses","ibntaymiyya"]]},
 "ibntaymiyya": {
  "formation": "Né à Harran en 1263 dans une famille de savants hanbalites, il fuit enfant l'avancée mongole et grandit à Damas. Il étudie le hadith, le droit et la théologie, et succède très jeune à son père comme enseignant.",
  "career": "Il prend position dans les débats de son temps, encourage la résistance aux Mongols et entre en conflit avec plusieurs savants et autorités. Il est emprisonné à plusieurs reprises, au Caire, à Alexandrie et à Damas, où il meurt à la citadelle en 1328.",
  "works": "Son œuvre est très vaste : traités de croyance, de méthode, de droit et de nombreux avis juridiques, réunis plus tard dans de grands recueils de fatwas.",
  "legacy": "Son influence sur la tradition athârie est profonde, de son vivant par ses élèves et bien plus encore à l'époque moderne. Certaines de ses positions restent discutées entre écoles sunnites.",
  "influenced": [
   [
    "Ibn al-Qayyim",
    "son élève le plus proche",
    "ibnqayyim"
   ],
   [
    "Ibn Kathîr",
    "étudie auprès de lui",
    "ibnkathir"
   ],
   [
    "Al-Dhahabî",
    "le fréquente et écrit sur lui",
    "dhahabi"
   ],
   [
    "Al-Sa'dî",
    "lecteur assidu de ses œuvres",
    "saadi"
   ]
  ]
 },
 "ibnqudama": {
  "formation": "Né en 1147 à Jammâ'îl, près de Naplouse, il gagne enfant Damas avec sa famille. Il complète sa formation à Bagdad auprès de maîtres hanbalites.",
  "career": "De retour à Damas, il enseigne dans le quartier d'al-Sâlihiyya et accompagne la période de Saladin. Il meurt en 1223.",
  "works": "Il compose Al-Mughnî, grande encyclopédie de droit comparé, des manuels progressifs de droit hanbalite, Rawdat al-Nâzir sur les fondements du droit et Lum'at al-I'tiqâd sur la croyance.",
  "legacy": "Ses manuels structurent durablement l'enseignement hanbalite.",
  "influenced": [
   [
    "Ibn Taymiyya",
    "héritier de son école",
    "ibntaymiyya"
   ],
   [
    "Les étudiants hanbalites",
    "apprennent encore le droit par ses manuels"
   ]
  ]
 },
 "lalakai": {
  "formation": "Originaire du Tabaristan, il s'établit à Bagdad où il étudie le hadith et le droit chaféite.",
  "career": "On connaît peu sa vie. Il enseigne à Bagdad et meurt à Dînawar vers 1027.",
  "works": "Son Sharh Usûl I'tiqâd classe, avec leurs chaînes, des paroles des premières générations sur la croyance.",
  "legacy": "L'ouvrage sert de réservoir de textes à de nombreux auteurs postérieurs.",
  "influenced": [
   [
    "Les auteurs athâris",
    "citent largement sa compilation"
   ]
  ]
 },
 "ajurri": {
  "formation": "Né dans la région de Bagdad, il étudie le hadith auprès de plusieurs maîtres irakiens.",
  "career": "Il s'installe à La Mecque, où des pèlerins de nombreux pays viennent l'écouter, et y meurt en 970.",
  "works": "Al-Sharî'a rassemble des textes sur la croyance ; il écrit aussi sur l'éthique des porteurs du Coran et des savants.",
  "legacy": "Ses traités d'éthique du savoir restent lus.",
  "influenced": [
   [
    "Abû Nu'aym al-Isfahânî",
    "transmet d'après lui"
   ]
  ]
 },
 "barbahari": {
  "formation": "Formé auprès d'élèves de l'imam Ahmad, il devient une figure du hanbalisme à Bagdad.",
  "career": "Prédicateur écouté, il est mêlé aux tensions religieuses de la capitale et finit sa vie caché, vers 941.",
  "works": "Le Sharh al-Sunna qui lui est attribué énonce des principes courts de croyance et de conduite ; l'attribution est discutée.",
  "legacy": "Le texte reste commenté dans les milieux athâris.",
  "influenced": [
   [
    "Ibn Battah",
    "compte parmi ceux qui transmettent son enseignement",
    "ibnbattah"
   ]
  ]
 },
 "abdallah": {
  "formation": "Fils de l'imam Ahmad ibn Hanbal, né en 828 à Bagdad, il apprend le hadith d'abord auprès de son père.",
  "career": "Il consacre sa vie à transmettre cet héritage et meurt en 903.",
  "works": "Il joue un rôle central dans la transmission du Musnad de son père, qu'il complète, et compile un livre intitulé Al-Sunna.",
  "legacy": "Sans lui, une grande part de l'œuvre de son père se serait transmise moins complètement.",
  "influenced": [
   [
    "Al-Khallâl",
    "puise dans la même tradition",
    "khallal"
   ]
  ]
 },
 "bukhari": {
  "formation": "Né à Boukhara en 810, Al-Bukhârî est élevé par sa mère après la mort de son père. Doué d'une mémoire réputée exceptionnelle, il étudie le hadith dès l'enfance et accomplit vers seize ans le pèlerinage, après lequel il reste au Hedjaz pour apprendre.",
  "career": "Il voyage pendant de longues années à travers le Hedjaz, l'Irak, la Syrie, l'Égypte et le Khorassan, interrogeant un très grand nombre de transmetteurs. Une controverse à Nichapour, puis des tensions avec le gouverneur de Boukhara, assombrissent la fin de sa vie ; il meurt à Khartank, près de Samarcande.",
  "works": "Son Sahîh retient, selon des critères stricts de continuité et de fiabilité des chaînes, quelques milliers de traditions classées par thèmes. Il compose aussi Al-Adab al-Mufrad, sur le comportement, et un grand dictionnaire biographique des transmetteurs.",
  "legacy": "Le Sahîh est tenu dans le sunnisme pour le recueil de hadith le plus sûr. Il a suscité d'innombrables commentaires.",
  "influenced": [
   [
    "Muslim ibn al-Hajjâj",
    "son élève, qui lui voue une grande admiration",
    "muslim"
   ],
   [
    "Al-Tirmidhî",
    "élève, marqué par sa critique du hadith"
   ],
   [
    "Al-Nawawî",
    "commente une partie de son recueil",
    "nawawi"
   ],
   [
    "Ibn Hajar al-'Asqalânî",
    "auteur du plus célèbre commentaire du Sahîh"
   ]
  ]
 },
 "abuubayd": {
  "formation": "Né à Hérat vers 774, il étudie la langue arabe et les sciences religieuses en Irak, auprès de grands maîtres. On le compte aussi parmi ceux qui ont fréquenté al-Shâfi'î.",
  "career": "Il exerce la fonction de juge à Tarse, travaille à Bagdad, puis se rend à La Mecque, où il meurt en 838.",
  "works": "Il écrit sur le vocabulaire rare du hadith, sur les finances publiques (Kitâb al-Amwâl), sur le Coran et sur la foi.",
  "legacy": "Ses travaux de lexicographie et de finances restent des références.",
  "influenced": [
   [
    "Les lexicographes",
    "reprennent son travail sur les mots rares"
   ]
  ]
 },
 "khallal": {
  "formation": "Il étudie auprès d'élèves directs de l'imam Ahmad, notamment Abû Bakr al-Marrûdhî.",
  "career": "Il voyage pour recueillir les réponses de l'imam puis enseigne à Bagdad. Il meurt en 923.",
  "works": "Al-Jâmi' et Al-Sunna rassemblent les avis de l'imam Ahmad sur le droit et la croyance.",
  "legacy": "Il est considéré comme le principal collecteur de la tradition hanbalite.",
  "influenced": [
   [
    "L'école hanbalite",
    "s'appuie sur ses collectes"
   ]
  ]
 },
 "ibnbattah": {
  "formation": "Né à 'Ukbarâ en 917, il voyage pour étudier le hadith et le droit.",
  "career": "Revenu dans sa ville, il mène une vie d'étude retirée et meurt en 997.",
  "works": "Al-Ibâna rassemble des textes sur la croyance, en version longue et en version abrégée.",
  "legacy": "Ouvrage souvent cité par les auteurs hanbalites postérieurs.",
  "influenced": [
   [
    "Ibn Taymiyya",
    "cite ses ouvrages",
    "ibntaymiyya"
   ]
  ]
 },
 "ibnkhuzayma": {
  "formation": "Né à Nichapour en 838, il voyage jeune pour le hadith et le droit, de l'Irak à l'Égypte.",
  "career": "Il devient l'une des grandes autorités de Nichapour et meurt en 924.",
  "works": "Il laisse un recueil appelé Sahîh Ibn Khuzayma, conservé en partie, et le Kitâb al-Tawhîd.",
  "legacy": "Son recueil figure parmi ceux consultés après les six livres.",
  "influenced": [
   [
    "Ibn Hibbân",
    "son élève, auteur d'un recueil réputé"
   ]
  ]
 },
 "ibnqayyim": {
  "formation": "Né à Damas en 1292, Ibn al-Qayyim doit son nom à la fonction de son père, directeur de l'école al-Jawziyya. Il étudie le droit hanbalite, la langue, la théologie et le hadith.",
  "career": "À partir de 1312, il s'attache à Ibn Taymiyya et partage son emprisonnement à la citadelle de Damas. Après la mort de son maître, il enseigne et écrit abondamment.",
  "works": "Madârij al-Sâlikîn, Zâd al-Ma'âd sur la conduite du Prophète et I'lâm al-Muwaqqi'în sur la méthode juridique sont parmi ses titres majeurs.",
  "legacy": "Son style clair et spirituel lui vaut une large audience, particulièrement à l'époque moderne.",
  "influenced": [
   [
    "Ibn Rajab",
    "son élève, savant hanbalite majeur"
   ],
   [
    "Ibn Kathîr",
    "compagnon proche à Damas"
   ],
   [
    "Al-Shawkânî",
    "le cite abondamment"
   ]
  ]
 },
 "tabari": {
  "formation": "Né à Amol, au Tabaristan, au sud de la Caspienne, Al-Tabarî commence ses études très jeune. Il part ensuite à Rayy, puis à Bagdad, Bassora et Koufa, avant de gagner la Syrie et l'Égypte pour recueillir hadiths, lectures coraniques et avis juridiques auprès des maîtres de son temps.",
  "career": "Installé à Bagdad, il vit modestement de ses revenus familiaux et décline des charges officielles pour se consacrer à l'enseignement et à l'écriture. Juriste d'abord formé à plusieurs écoles, il développe sa propre méthode, au point qu'une école « jarîrite » se réclame un temps de lui.",
  "works": "Son commentaire du Coran rassemble, verset par verset, les interprétations attribuées aux premières générations, les compare et tranche. Son Histoire des prophètes et des rois suit le monde depuis la création jusqu'au début du Xe siècle, en conservant plusieurs versions d'un même événement.",
  "legacy": "Ses deux grandes œuvres restent des sources incontournables, aussi bien pour les exégètes que pour les historiens, car elles préservent des matériaux aujourd'hui perdus.",
  "influenced": [
   [
    "Ibn Kathîr",
    "reprend largement ses matériaux d'exégèse",
    "ibnkathir"
   ],
   [
    "Ibn al-Athîr",
    "s'appuie sur son Histoire pour les premiers siècles",
    "ibnathir"
   ],
   [
    "Al-Tha'labî",
    "héritier de la tradition exégétique"
   ],
   [
    "Miskawayh",
    "utilise sa chronique dans sa propre histoire"
   ]
  ]
 },
 "ibnkathir": {
  "formation": "Né près de Bosra, en Syrie, Ibn Kathîr perd son père très jeune et grandit à Damas. Il y étudie le droit chaféite et le hadith, notamment auprès du traditionniste al-Mizzî, dont il épouse la fille.",
  "career": "Il est proche d'Ibn Taymiyya, dont certaines positions marquent son approche. À Damas, il enseigne le hadith et le tafsîr, rend des avis juridiques et acquiert une grande réputation sous les Mamelouks.",
  "works": "Son Tafsîr explique d'abord le Coran par le Coran, puis par le hadith et les dires des Compagnons. Al-Bidâya wa-l-Nihâya raconte l'histoire depuis les origines jusqu'à son époque.",
  "legacy": "Son commentaire est aujourd'hui l'un des plus diffusés dans le monde, souvent sous forme abrégée et traduite.",
  "influenced": [
   [
    "Ibn Hajar al-'Asqalânî",
    "puise dans la tradition historique et critique de son milieu"
   ],
   [
    "Al-Suyûtî",
    "salue la valeur de son commentaire"
   ],
   [
    "Les abrégés modernes du Tafsîr",
    "nombreux au XXe siècle"
   ]
  ]
 },
 "saadi": {
  "formation": "Né à 'Unayza en 1889, orphelin jeune, il mémorise le Coran et étudie auprès des savants de sa région.",
  "career": "Il enseigne dans sa ville, y prêche et accueille de nombreux étudiants. Il meurt en 1957.",
  "works": "Son Taysîr explique le Coran dans une langue claire. Il écrit aussi sur le droit et ses règles.",
  "legacy": "Son commentaire est largement traduit et diffusé.",
  "influenced": [
   [
    "Ibn 'Uthaymîn",
    "son élève le plus connu"
   ]
  ]
 },
 "suyuti": {
  "formation": "Né au Caire en 1445, orphelin tôt, il mémorise le Coran enfant et étudie auprès de nombreux maîtres.",
  "career": "Il enseigne au Caire, puis se retire pour écrire. Il meurt en 1505.",
  "works": "On lui attribue des centaines de titres : l'Itqân, le Tafsîr al-Jalâlayn qu'il achève, des ouvrages de hadith, de langue et d'histoire.",
  "legacy": "Ses synthèses restent parmi les plus consultées.",
  "influenced": [
   [
    "Les étudiants du Coran",
    "utilisent l'Itqân et le Jalâlayn"
   ]
  ]
 },
 "wahidi": {
  "formation": "Originaire d'une famille marchande, il étudie à Nichapour la langue et l'exégèse, notamment auprès d'al-Tha'labî.",
  "career": "Il enseigne à Nichapour et y meurt en 1076.",
  "works": "Il compose trois commentaires du Coran de tailles différentes et Asbâb al-Nuzûl.",
  "legacy": "Son ouvrage sur les circonstances de révélation est devenu une référence du genre.",
  "influenced": [
   [
    "Al-Suyûtî",
    "compose à son tour sur le même sujet",
    "suyuti"
   ]
  ]
 },
 "muslim": {
  "formation": "Né à Nichapour vers 821, Muslim ibn al-Hajjâj commence tôt l'étude du hadith. Il voyage en Irak, au Hedjaz, en Syrie et en Égypte pour entendre les transmetteurs.",
  "career": "De retour à Nichapour, il vit notamment du commerce et enseigne. Il fréquente Al-Bukhârî lorsque celui-ci séjourne dans la ville et prend sa défense lors de la controverse qui l'oppose à d'autres savants.",
  "works": "Son Sahîh se distingue par son organisation : il rassemble au même endroit les différentes chaînes et formulations d'une tradition, ce qui facilite leur comparaison. Son introduction expose des principes de critique des transmetteurs.",
  "legacy": "Avec le recueil d'Al-Bukhârî, il forme les « deux Sahîh », référence majeure du sunnisme.",
  "influenced": [
   [
    "Al-Tirmidhî",
    "transmet de lui"
   ],
   [
    "Ibn Khuzayma",
    "traditionniste de Nichapour de la génération suivante"
   ],
   [
    "Al-Nawawî",
    "auteur de son commentaire le plus lu",
    "nawawi"
   ],
   [
    "Al-Hâkim al-Naysâbûrî",
    "compose un complément aux deux Sahîh"
   ]
  ]
 },
 "abudawud": {
  "formation": "Né en 817 au Sijistân, il voyage jeune en Irak, en Syrie, en Égypte et au Hedjaz ; il étudie auprès d'Ahmad ibn Hanbal.",
  "career": "Il s'établit à Bassora, où il enseigne jusqu'à sa mort en 889.",
  "works": "Ses Sunan rassemblent surtout les traditions utiles au droit, avec des remarques sur certaines faiblesses.",
  "legacy": "L'un des six recueils de référence du sunnisme.",
  "influenced": [
   [
    "Al-Tirmidhî",
    "transmet d'après lui",
    "tirmidhi"
   ],
   [
    "Al-Nasâ'î",
    "rapporte aussi par lui",
    "nasai"
   ]
  ]
 },
 "tirmidhi": {
  "formation": "Né près de Termez vers 824, il voyage au Khorassan, en Irak et au Hedjaz ; al-Bukhârî est son maître principal.",
  "career": "Il perd la vue à la fin de sa vie et meurt en 892 près de sa ville.",
  "works": "Son Jâmi' indique le degré des hadiths et les avis des juristes ; il compose aussi les Shamâ'il sur le portrait du Prophète.",
  "legacy": "Sa manière d'évaluer les traditions a beaucoup servi aux savants postérieurs.",
  "influenced": [
   [
    "Les spécialistes du hadith",
    "s'appuient sur ses appréciations"
   ]
  ]
 },
 "nasai": {
  "formation": "Né à Nasâ en 829, il part jeune étudier, notamment auprès de Qutayba ibn Sa'îd.",
  "career": "Il vit longtemps en Égypte, passe par Damas et meurt en 915.",
  "works": "Ses Sunan sont réputés pour la rigueur sur les transmetteurs.",
  "legacy": "L'un des six recueils de référence.",
  "influenced": [
   [
    "Al-Tahâwî",
    "étudie auprès de lui"
   ],
   [
    "Al-Tabarânî",
    "rapporte d'après lui"
   ]
  ]
 },
 "ibnmajah": {
  "formation": "Né à Qazvîn en 824, il voyage en Irak, en Syrie, en Égypte et au Hedjaz.",
  "career": "Il revient dans sa ville et y meurt en 887.",
  "works": "Ses Sunan sont classés par chapitres de droit. Il avait aussi écrit un commentaire du Coran et une histoire, perdus.",
  "legacy": "Compté comme le sixième des six livres, avec des traditions de valeur inégale.",
  "influenced": [
   [
    "Les savants du hadith",
    "étudient les traditions propres à son recueil"
   ]
  ]
 },
 "malik": {
  "formation": "Né à Médine vers 711, Mâlik grandit dans la ville du Prophète, où vivent les héritiers des premières générations. Il étudie auprès de nombreux maîtres, dont Nâfi', affranchi d'Ibn 'Umar, et le traditionniste al-Zuhrî.",
  "career": "Il quitte très peu Médine et y enseigne pendant des décennies. Très respecté pour sa prudence, il hésite à répondre quand il n'est pas sûr. Il subit une flagellation sur ordre du gouverneur, à la suite d'un avis jugé politiquement gênant.",
  "works": "Al-Muwatta' associe hadiths, avis des Compagnons et pratique reconnue des Médinois. Ses réponses juridiques sont ensuite rassemblées par ses élèves, notamment dans la Mudawwana.",
  "legacy": "Il est à l'origine de l'école malikite, aujourd'hui dominante au Maghreb et en Afrique de l'Ouest.",
  "influenced": [
   [
    "Al-Shâfi'î",
    "son élève à Médine",
    "shafii"
   ],
   [
    "Al-Shaybânî",
    "disciple d'Abû Hanîfa, transmet le Muwatta'"
   ],
   [
    "Ibn al-Qâsim",
    "principal transmetteur de sa doctrine"
   ],
   [
    "Sahnûn",
    "diffuse la Mudawwana à Kairouan"
   ],
   [
    "Ibn Rushd",
    "juriste de tradition malikite",
    "ibnrushd"
   ],
   [
    "Al-Bukhârî",
    "reprend des hadiths transmis par lui",
    "bukhari"
   ]
  ]
 },
 "nawawi": {
  "formation": "Né en 1233 à Nawâ, dans le Hauran, Al-Nawawî vient à Damas vers dix-neuf ans. Ses biographes décrivent un étudiant d'une assiduité extrême, suivant de nombreux cours chaque jour.",
  "career": "Il enseigne à Dâr al-Hadîth al-Ashrafiyya, mène une vie d'ascète et n'hésite pas à adresser des remontrances au sultan Baybars. Il meurt dans sa ville natale vers quarante-quatre ans, sans s'être marié.",
  "works": "Les Quarante hadiths, Riyâd al-Sâlihîn, son commentaire du Sahîh Muslim et de grands traités de droit chaféite forment une œuvre considérable pour une vie si courte.",
  "legacy": "Ses livres sont parmi les plus lus aujourd'hui, du débutant au spécialiste.",
  "influenced": [
   [
    "Ibn al-'Attâr",
    "élève proche et biographe"
   ],
   [
    "Al-Mizzî",
    "traditionniste qui a étudié auprès de lui"
   ],
   [
    "Ibn Hajar al-Haytamî",
    "s'appuie sur son droit chaféite"
   ],
   [
    "Ibn Hajar al-'Asqalânî",
    "commente des recueils de sa tradition"
   ]
  ]
 },
 "ibnhajar": {
  "formation": "Né en 1372 au Caire, orphelin, il se passionne pour le hadith et étudie notamment auprès d'al-'Irâqî.",
  "career": "Il voyage au Hedjaz et en Syrie, enseigne au Caire et y exerce comme grand juge chaféite. Il meurt en 1449.",
  "works": "Fath al-Bârî, son commentaire du Sahîh d'al-Bukhârî, la Nukhba, l'Isâba et Bulûgh al-Marâm sont toujours étudiés.",
  "legacy": "Il reste une référence centrale des sciences du hadith.",
  "influenced": [
   [
    "Al-Sakhâwî",
    "son élève et biographe"
   ],
   [
    "Al-Suyûtî",
    "poursuit plusieurs de ses travaux",
    "suyuti"
   ]
  ]
 },
 "shakir": {
  "formation": "Né au Caire en 1892 dans une famille de savants, il étudie à al-Azhar.",
  "career": "Juge dans les tribunaux religieux égyptiens, il consacre le reste de son temps à l'édition de textes. Il meurt en 1958.",
  "works": "Il édite la Risâla d'al-Shâfi'î et une partie du Musnad d'Ahmad, et compose Al-Bâ'ith al-Hathîth.",
  "legacy": "Ses éditions critiques sont appréciées des chercheurs.",
  "influenced": [
   [
    "Les éditeurs de textes classiques",
    "reprennent sa méthode"
   ]
  ]
 },
 "shafii": {
  "formation": "Né à Gaza en 767, orphelin de père, Al-Shâfi'î est emmené enfant à La Mecque. Il y mémorise le Coran, s'imprègne de la langue arabe classique et de la poésie, puis étudie à Médine auprès de Mâlik ibn Anas.",
  "career": "Après une fonction au Yémen, il est conduit en Irak, où il débat avec les juristes héritiers d'Abû Hanîfa, notamment al-Shaybânî. Il enseigne à Bagdad puis s'établit en Égypte, où il révise une partie de ses positions : on parle de son « ancienne » et de sa « nouvelle » doctrine.",
  "works": "Al-Risâla formule une méthode explicite pour déduire les règles : Coran, Sunna, consensus et raisonnement par analogie. Al-Umm rassemble ses positions détaillées.",
  "legacy": "On le considère souvent comme le fondateur de la discipline des fondements du droit. L'école chaféite est très présente en Égypte, en Afrique de l'Est et en Asie du Sud-Est.",
  "influenced": [
   [
    "Ahmad ibn Hanbal",
    "étudie auprès de lui à Bagdad et à La Mecque"
   ],
   [
    "Al-Muzanî",
    "élève qui résume sa doctrine"
   ],
   [
    "Al-Tahâwî",
    "formé d'abord au droit chaféite"
   ],
   [
    "Al-Nawawî",
    "grande autorité de son école",
    "nawawi"
   ],
   [
    "Ibn Kathîr",
    "juriste chaféite",
    "ibnkathir"
   ],
   [
    "Al-Ghazâlî",
    "juriste chaféite"
   ]
  ]
 },
 "ibnrushd": {
  "formation": "Né à Cordoue en 1126 dans une famille de grands juges malikites, Ibn Rushd étudie le droit, la théologie, la médecine et la philosophie. Il porte le même nom que son grand-père, juriste réputé.",
  "career": "Présenté au calife almohade par Ibn Tufayl, il est encouragé à commenter Aristote. Juge à Séville puis à Cordoue, et médecin de cour, il connaît une disgrâce vers 1195 : exil à Lucena et livres de philosophie visés. Réhabilité, il meurt à Marrakech.",
  "works": "Il rédige des commentaires d'Aristote à plusieurs niveaux de détail, le Fasl al-Maqâl, le Tahâfut al-Tahâfut, la Bidâyat al-Mujtahid et un traité médical, le Kulliyyât.",
  "legacy": "Traduit en latin et en hébreu, « Averroès » devient en Europe « le Commentateur » et nourrit des débats intenses dans les universités.",
  "influenced": [
   [
    "Maïmonide",
    "contemporain, connaît et estime ses commentaires"
   ],
   [
    "Siger de Brabant",
    "figure de l'averroïsme latin"
   ],
   [
    "Thomas d'Aquin",
    "le lit de près, tout en le critiquant"
   ],
   [
    "Gersonide",
    "philosophe juif qui discute ses thèses"
   ]
  ]
 },
 "ibnkhaldun": {
  "formation": "Né à Tunis en 1332 dans une famille d'origine andalouse, Ibn Khaldûn reçoit une solide formation religieuse, littéraire et rationnelle. La Grande Peste de 1348 emporte ses parents et plusieurs de ses maîtres.",
  "career": "Secrétaire, diplomate et ministre auprès de plusieurs cours du Maghreb et de Grenade, il connaît faveurs et prison. Retiré à Qal'at Ibn Salâma, il écrit la Muqaddima. Au Caire, il est plusieurs fois grand juge malikite, et rencontre Tamerlan devant Damas en 1401.",
  "works": "La Muqaddima ouvre son histoire universelle, le Kitâb al-'Ibar. Il y analyse la cohésion de groupe, le cycle des dynasties, l'économie, les métiers et la transmission des savoirs.",
  "legacy": "Lu avec attention par les Ottomans puis redécouvert en Europe au XIXe siècle, il est souvent présenté comme un précurseur des sciences sociales.",
  "influenced": [
   [
    "Al-Maqrîzî",
    "son élève au Caire, historien de l'Égypte"
   ],
   [
    "Na'îmâ",
    "historien ottoman qui reprend sa théorie des cycles"
   ],
   [
    "Arnold Toynbee",
    "salue son œuvre au XXe siècle"
   ],
   [
    "Les sociologues modernes",
    "le lisent comme un précurseur"
   ]
  ]
 },
 "ibnathir": {
  "formation": "Né en 1160 à Jazîrat Ibn 'Umar, dans l'actuelle Turquie, Ibn al-Athîr grandit dans une famille cultivée ; ses deux frères sont eux aussi des auteurs connus. Il étudie à Mossoul et à Bagdad.",
  "career": "Établi à Mossoul, il voyage en Syrie et observe de près l'époque de Saladin et des croisades. Il rapporte plus tard avec effroi les premières invasions mongoles.",
  "works": "Al-Kâmil fî al-Târîkh ordonne l'histoire universelle année par année. Il a aussi composé Usd al-Ghâba, dictionnaire des Compagnons du Prophète.",
  "legacy": "Sa chronique est une source de premier plan sur les croisades vues du monde arabe.",
  "influenced": [
   [
    "Abû al-Fidâ'",
    "le reprend largement dans sa propre histoire"
   ],
   [
    "Ibn Kathîr",
    "l'utilise comme source",
    "ibnkathir"
   ],
   [
    "Les historiens modernes des croisades",
    "l'exploitent abondamment"
   ]
  ]
 },
 "ibnbattuta": {
  "formation": "Né à Tanger en 1304 dans une famille de juristes, Ibn Battûta reçoit une formation en droit malikite, qui lui ouvrira les portes de nombreuses cours.",
  "career": "Parti en pèlerinage à vingt et un ans, il voyage près de trente ans : Égypte, Syrie, Arabie, Afrique orientale, Anatolie, Asie centrale, Inde, Maldives, Chine, puis al-Andalus et le royaume du Mali. Il exerce plusieurs fois comme juge.",
  "works": "De retour au Maroc, il dicte ses souvenirs à Ibn Juzayy à la demande du sultan Abû 'Inân. C'est la Rihla.",
  "legacy": "Longtemps peu connue hors du Maghreb, la Rihla est aujourd'hui un témoignage majeur sur le XIVe siècle, même si des passages sont discutés.",
  "influenced": [
   [
    "Ibn Juzayy",
    "met en forme le récit"
   ],
   [
    "Les géographes et orientalistes du XIXe siècle",
    "le traduisent et l'étudient"
   ],
   [
    "Les historiens de l'océan Indien et du Mali",
    "l'utilisent comme source"
   ]
  ]
 },
 "idrisi": {
  "formation": "Né vers 1100 à Ceuta dans une famille aux origines nobles, Al-Idrîsî aurait étudié à Cordoue et voyagé très jeune autour de la Méditerranée.",
  "career": "Le roi normand Roger II l'invite à Palerme pour dresser une description du monde. Il croise des récits de voyageurs et des sources antérieures pendant de nombreuses années.",
  "works": "La Nuzhat al-Mushtâq, achevée en 1154 et appelée « Livre de Roger », accompagne un grand planisphère et des cartes régionales, orientées sud en haut.",
  "legacy": "C'est l'un des sommets de la géographie médiévale, recopié pendant des siècles.",
  "influenced": [
   [
    "Ibn Sa'îd al-Maghribî",
    "géographe qui s'appuie sur son travail"
   ],
   [
    "Ibn Khaldûn",
    "utilise ses données géographiques",
    "ibnkhaldun"
   ],
   [
    "Les cartographes de la Méditerranée",
    "héritage discuté par les spécialistes"
   ]
  ]
 },
 "biruni": {
  "formation": "Né au Khwârezm en 973, il apprend jeune les mathématiques et l'astronomie.",
  "career": "Après un séjour à Gorgân, il rejoint Ghazni, où il vit sous les Ghaznévides et découvre l'Inde. Il meurt vers 1048.",
  "works": "Al-Âthâr al-Bâqiya compare les calendriers ; son livre sur l'Inde décrit croyances et sciences ; le Tafhîm initie aux mathématiques du ciel.",
  "legacy": "On admire son souci de mesure et d'observation.",
  "influenced": [
   [
    "Les historiens des sciences",
    "le tiennent pour une source majeure"
   ]
  ]
 },
 "baladhuri": {
  "formation": "Né à Bagdad ou dans sa région au début du IXe siècle, il étudie auprès d'Ibn Sa'd et d'autres maîtres.",
  "career": "Il fréquente la cour abbasside et meurt vers 892.",
  "works": "Futûh al-Buldân raconte les conquêtes région par région ; Ansâb al-Ashrâf est une grande généalogie historique.",
  "legacy": "Ses récits sont précieux pour l'histoire des premiers siècles.",
  "influenced": [
   [
    "Les historiens des conquêtes",
    "partent souvent de son ouvrage"
   ]
  ]
 },
 "dhahabi": {
  "formation": "Né à Damas en 1274, il étudie le hadith et les lectures du Coran, et voyage en Égypte et au Hedjaz. Al-Mizzî et Ibn Taymiyya comptent dans sa formation.",
  "career": "Il enseigne à Damas jusqu'à sa cécité en fin de vie et meurt en 1348.",
  "works": "Siyar A'lâm al-Nubalâ', Târîkh al-Islâm et Mîzân al-I'tidâl forment une immense documentation sur les personnes.",
  "legacy": "Ses notices restent un outil de base.",
  "influenced": [
   [
    "Tâj al-Dîn al-Subkî",
    "son élève"
   ],
   [
    "Ibn Hajar",
    "prolonge ses travaux de critique",
    "ibnhajar"
   ]
  ]
 },
 "ibnsad": {
  "formation": "Né à Bassora vers 784, il s'établit à Bagdad et devient le secrétaire de l'historien al-Wâqidî.",
  "career": "Il consacre sa vie à la collecte de notices et meurt en 845.",
  "works": "Les Tabaqât commencent par la vie du Prophète puis classent Compagnons et successeurs par générations et par villes.",
  "legacy": "C'est l'une des plus anciennes sources biographiques conservées.",
  "influenced": [
   [
    "Al-Balâdhurî",
    "étudie auprès de lui",
    "baladhuri"
   ],
   [
    "Al-Dhahabî",
    "puise dans ses notices",
    "dhahabi"
   ]
  ]
 },
 "mutanabbi": {
  "formation": "Né à Koufa en 915, il se forme à la langue auprès des bédouins du désert de Syrie.",
  "career": "Il fréquente la cour de Sayf al-Dawla à Alep, puis celle de Kâfûr en Égypte, avant de partir vers Bagdad et l'Iran. Il est tué en route en 965.",
  "works": "Ses poèmes mêlent éloge, fierté, satire et maximes.",
  "legacy": "Beaucoup de ses vers sont devenus proverbiaux.",
  "influenced": [
   [
    "Al-Ma'arrî",
    "grand admirateur et commentateur"
   ]
  ]
 },
 "abutammam": {
  "formation": "Né près de Damas vers 804, il se forme en voyageant et en lisant la poésie ancienne.",
  "career": "Reconnu à la cour abbasside, notamment sous al-Mu'tasim, il meurt à Mossoul vers 845.",
  "works": "Son Dîwân renouvelle l'éloge ; son anthologie, la Hamâsa, rassemble la poésie ancienne.",
  "legacy": "La Hamâsa est une référence durable.",
  "influenced": [
   [
    "Al-Buhturî",
    "son disciple",
    "buhturi"
   ],
   [
    "Al-Mutanabbî",
    "lecteur de sa poésie",
    "mutanabbi"
   ]
  ]
 },
 "buhturi": {
  "formation": "Né à Manbij en 821, il reçoit les conseils d'Abû Tammâm.",
  "career": "Il fait carrière à la cour abbasside, notamment auprès d'al-Mutawakkil, puis revient dans sa région, où il meurt en 897.",
  "works": "Son Dîwân est célèbre pour ses éloges et ses descriptions ; il compose aussi une Hamâsa.",
  "legacy": "Souvent comparé à son maître pour la douceur de sa langue.",
  "influenced": [
   [
    "La critique littéraire arabe",
    "compare longuement son style à celui d'Abû Tammâm"
   ]
  ]
 },
 "poetes": {
  "formation": "Ces poètes appartiennent à l'Arabie d'avant l'islam, où la poésie se transmettait oralement.",
  "career": "Imru' al-Qays, Tarafa, Zuhayr, Labîd, 'Antara, 'Amr ibn Kulthûm et al-Hârith ibn Hilliza sont les sept noms les plus souvent cités. Les listes varient.",
  "works": "Leurs longues odes évoquent le campement abandonné, le voyage, la monture, la tribu et la sagesse.",
  "legacy": "Elles servent de témoin majeur de la langue arabe ancienne. Leur authenticité a fait l'objet de débats.",
  "influenced": [
   [
    "Les grammairiens arabes",
    "y puisent leurs exemples"
   ]
  ]
 },
 "muqaffa": {
  "formation": "Né en Perse vers 720 sous le nom de Rûzbeh, dans une famille zoroastrienne, il maîtrise le moyen-perse et devient un maître de la langue arabe. Il se convertit à l'islam à l'âge adulte.",
  "career": "Secrétaire de gouverneurs à la charnière des Omeyyades et des Abbassides, il est exécuté vers 757, sur fond d'intrigues politiques.",
  "works": "Il adapte Kalîla wa Dimna et d'autres textes persans, et écrit des traités sur la conduite et le gouvernement.",
  "legacy": "Il est l'un des pères de la prose littéraire arabe.",
  "influenced": [
   [
    "Al-Jâhiz",
    "hérite de cette prose et la discute",
    "jahiz"
   ],
   [
    "Ibn Qutayba",
    "nourrit la culture des secrétaires"
   ],
   [
    "Jean de La Fontaine",
    "reconnaît sa dette envers la tradition de « Pilpay »"
   ]
  ]
 },
 "mubarrad": {
  "formation": "Né à Bassora en 826, il étudie la grammaire auprès d'al-Mâzinî.",
  "career": "Il s'établit à Bagdad, où il devient le chef de file de l'école de grammaire de Bassora, et meurt en 898.",
  "works": "Al-Kâmil et Al-Muqtadab traitent de la langue, de la littérature et de la grammaire.",
  "legacy": "Al-Kâmil compte parmi les livres de base de la culture lettrée.",
  "influenced": [
   [
    "Al-Zajjâj",
    "son élève grammairien"
   ]
  ]
 },
 "jahiz": {
  "formation": "Né à Bassora vers 776 dans un milieu modeste, Al-Jâhiz se forme dans les mosquées, les marchés et les cercles savants. Son surnom désigne ses yeux saillants.",
  "career": "Proche de la théologie mu'tazilite, il attire l'attention de la cour abbasside et vit à Bagdad et Samarra avant de revenir à Bassora.",
  "works": "Le Livre des animaux, Le Livre des avares et Al-Bayân wa-l-Tabyîn mêlent observation, humour, rhétorique et réflexion.",
  "legacy": "Il reste un modèle de la prose d'adab, vive et encyclopédique.",
  "influenced": [
   [
    "Ibn Qutayba",
    "prosateur de la génération suivante"
   ],
   [
    "Al-Tawhîdî",
    "l'admire ouvertement"
   ],
   [
    "Al-Damîrî",
    "compose plus tard une encyclopédie des animaux"
   ]
  ]
 },
 "khwarizmi": {
  "formation": "Son nom le rattache au Khwârezm, au sud de la mer d'Aral. Les détails de sa jeunesse sont très mal connus.",
  "career": "Il travaille à Bagdad sous le calife al-Ma'mûn, dans le milieu savant associé à la Maison de la Sagesse, entre astronomie, géographie et calcul.",
  "works": "Son traité d'algèbre résout méthodiquement les équations des deux premiers degrés. Son livre sur le calcul indien diffuse la numération de position. Il compose aussi des tables astronomiques.",
  "legacy": "Les mots « algèbre » et « algorithme » viennent de son œuvre et de son nom.",
  "influenced": [
   [
    "Abû Kâmil",
    "prolonge son algèbre"
   ],
   [
    "Al-Karajî",
    "développe le calcul algébrique"
   ],
   [
    "Omar Khayyâm",
    "étudie les équations du troisième degré"
   ],
   [
    "Robert de Chester",
    "traduit son algèbre en latin"
   ],
   [
    "Fibonacci",
    "hérite de la numération et des méthodes arabes"
   ]
  ]
 },
 "haytham": {
  "formation": "Né à Bassora vers 965, Ibn al-Haytham étudie les mathématiques, l'astronomie et la philosophie à partir des textes grecs traduits en arabe.",
  "career": "Appelé au Caire par le calife fatimide al-Hâkim, il aurait proposé de réguler la crue du Nil. Après l'échec du projet, les récits rapportent qu'il se tient à l'écart jusqu'à la mort du calife, puis vit de la copie et de la recherche.",
  "works": "Le Kitâb al-Manâzir montre que la vision résulte de la lumière venant des objets vers l'œil, et soumet les hypothèses à des expériences. Il étudie aussi la chambre noire et critique Ptolémée.",
  "legacy": "Traduit en latin, « Alhazen » transforme l'optique et reste un jalon de la méthode expérimentale.",
  "influenced": [
   [
    "Kamâl al-Dîn al-Fârisî",
    "développe son optique et explique l'arc-en-ciel"
   ],
   [
    "Roger Bacon",
    "s'appuie sur sa théorie de la vision"
   ],
   [
    "Witelo",
    "reprend son traité"
   ],
   [
    "Kepler",
    "part de cette tradition pour décrire l'image rétinienne"
   ]
  ]
 },
 "ibnsina": {
  "formation": "Né vers 980 près de Boukhara, Ibn Sînâ montre une précocité célèbre : Coran et littérature dans l'enfance, puis logique, sciences et médecine. Il raconte avoir relu de nombreuses fois la Métaphysique d'Aristote avant qu'un commentaire d'al-Fârâbî ne la lui éclaire.",
  "career": "Médecin et conseiller de plusieurs princes, il mène une vie mouvementée entre Gurgandj, Gorgân, Rayy, Hamadan et Ispahan, écrivant souvent la nuit après les affaires de l'État.",
  "works": "Le Canon de la médecine organise tout le savoir médical de son temps. Le Livre de la guérison est une vaste encyclopédie philosophique. On lui doit l'expérience de pensée de « l'homme volant ».",
  "legacy": "« Avicenne » est enseigné pendant des siècles en Orient comme en Europe, en médecine et en philosophie.",
  "influenced": [
   [
    "Al-Ghazâlî",
    "le critique tout en reprenant sa logique"
   ],
   [
    "Fakhr al-Dîn al-Râzî",
    "commente et discute son œuvre"
   ],
   [
    "Nasîr al-Dîn al-Tûsî",
    "le défend et le commente"
   ],
   [
    "Albert le Grand",
    "l'utilise largement"
   ],
   [
    "Thomas d'Aquin",
    "reprend la distinction entre essence et existence"
   ],
   [
    "Ibn al-Nafîs",
    "commente le Canon et décrit la circulation pulmonaire"
   ]
  ]
 },
 "zahrawi": {
  "formation": "Né près de Cordoue vers 936, il y exerce la médecine toute sa vie.",
  "career": "Praticien au temps du califat de Cordoue, il meurt vers 1013.",
  "works": "Le Tasrîf couvre la médecine en trente traités ; le dernier, sur la chirurgie, décrit et dessine des instruments.",
  "legacy": "Traduit en latin, ce traité a servi en Europe pendant des siècles.",
  "influenced": [
   [
    "Les chirurgiens européens",
    "s'appuient sur sa traduction latine"
   ]
  ]
 },
 "razi": {
  "formation": "Né à Rayy vers 854, il se consacre à la médecine et aux sciences de la nature.",
  "career": "Il dirige des hôpitaux à Rayy et à Bagdad et meurt vers 925.",
  "works": "Al-Hâwî compile lectures et observations cliniques ; dans un traité distinct, il différencie la variole de la rougeole.",
  "legacy": "Grande autorité médicale, en Orient comme en Europe.",
  "influenced": [
   [
    "Ibn Sînâ",
    "hérite de cette tradition médicale",
    "ibnsina"
   ]
  ]
 },
 "jazari": {
  "formation": "On sait peu de choses de sa formation.",
  "career": "Il sert pendant des décennies les princes artukides à Diyarbakır et termine son livre en 1206.",
  "works": "Son ouvrage décrit des horloges, des automates et des machines à élever l'eau, avec des dessins pour les construire.",
  "legacy": "Un témoignage majeur de l'ingénierie médiévale.",
  "influenced": [
   [
    "Les historiens des techniques",
    "reconstruisent ses machines"
   ]
  ]
 },
 "uqlidisi": {
  "formation": "Il dit avoir beaucoup voyagé et appris auprès des calculateurs de son temps.",
  "career": "Il n'est connu que par son livre, écrit à Damas en 952-953.",
  "works": "Les Fusûl présentent le calcul avec les chiffres indiens, adapté à l'écriture à l'encre, et emploient des fractions décimales.",
  "legacy": "L'unique manuscrit conservé en fait un jalon de l'histoire du calcul.",
  "influenced": [
   [
    "Les historiens des mathématiques",
    "y voient un usage précoce des fractions décimales"
   ]
  ]
 },
 "mawardi": {
  "formation": "Né à Bassora en 974, il étudie le droit chaféite à Bassora puis à Bagdad.",
  "career": "Juge, il est chargé de missions diplomatiques par les califes abbassides et meurt en 1058.",
  "works": "Les Ahkâm al-Sultâniyya décrivent califat, vizirat, justice et finances ; il écrit aussi Al-Hâwî en droit.",
  "legacy": "Son traité reste le point de départ de l'étude des institutions islamiques classiques.",
  "influenced": [
   [
    "Ibn Khaldûn",
    "aborde à son tour la théorie des fonctions",
    "ibnkhaldun"
   ]
  ]
 }
};
