/* Étapes de vie des savants dont le parcours est bien connu.
   Format : [année, lieu, latitude, longitude, événement].
   Dates arrondies, à vérifier. La carte relie les étapes dans l'ordre : elle ne prétend pas montrer la route suivie. */
"use strict";

const JOURNEYS = {
  shafii: [
    [767,"Gaza",31.50,34.47,"Naissance."],
    [769,"La Mecque",21.39,39.86,"Emmené vers l'âge de deux ans, il y grandit et commence ses études."],
    [786,"Médine",24.47,39.61,"Il étudie auprès de Mâlik ibn Anas (année approximative)."],
    [800,"Bagdad",33.31,44.37,"Conduit en Irak, il débat avec les juristes et étudie auprès d'al-Shaybânî."],
    [814,"Fustat (Le Caire)",30.01,31.23,"Dernières années, enseignement et révision de son œuvre."],
    [820,"Fustat (Le Caire)",30.01,31.23,"Mort."]
  ],
  bukhari: [
    [810,"Boukhara",39.77,64.42,"Naissance."],
    [826,"La Mecque",21.39,39.86,"Pèlerinage, puis longues années de collecte du hadith."],
    [864,"Nichapour",36.21,58.80,"Il enseigne dans la métropole du Khorassan."],
    [870,"Khartank (Samarcande)",39.90,66.80,"Mort près de Samarcande."]
  ],
  ibntaymiyya: [
    [1263,"Harran",36.87,39.03,"Naissance."],
    [1269,"Damas",33.51,36.29,"La famille fuit l'avancée mongole."],
    [1306,"Le Caire",30.04,31.24,"Convocation, débats et prison."],
    [1309,"Alexandrie",31.20,29.92,"Assignation et détention."],
    [1313,"Damas",33.51,36.29,"Retour et enseignement."],
    [1328,"Damas",33.51,36.29,"Mort à la citadelle."]
  ],
  tabari: [
    [839,"Amol",36.47,52.35,"Naissance."],
    [851,"Rayy",35.59,51.43,"Premières années d'études."],
    [856,"Bagdad",33.31,44.37,"Il poursuit sa formation."],
    [867,"Fustat (Le Caire)",30.01,31.23,"Collecte auprès des savants d'Égypte."],
    [872,"Bagdad",33.31,44.37,"Il s'établit, enseigne et écrit."],
    [923,"Bagdad",33.31,44.37,"Mort."]
  ],
  biruni: [
    [973,"Kath (Khwârezm)",41.69,60.75,"Naissance."],
    [998,"Gorgân",37.00,55.00,"Rédaction des Âthâr."],
    [1004,"Gurgandj",42.33,59.15,"Retour à la cour du Khwârezm."],
    [1017,"Ghazni",33.55,68.42,"Au service des Ghaznévides, puis voyages en Inde."],
    [1048,"Ghazni",33.55,68.42,"Mort."]
  ],
  idrisi: [
    [1100,"Ceuta",35.89,-5.32,"Naissance."],
    [1116,"Cordoue",37.89,-4.78,"Formation en al-Andalus."],
    [1138,"Palerme",38.12,13.36,"À la cour de Roger II."],
    [1154,"Palerme",38.12,13.36,"Achèvement de la Nuzha."]
  ],
  mutanabbi: [
    [915,"Koufa",32.05,44.40,"Naissance."],
    [948,"Alep",36.20,37.16,"Auprès de Sayf al-Dawla."],
    [957,"Fustat (Le Caire)",30.01,31.23,"Auprès de Kâfûr."],
    [962,"Bagdad",33.31,44.37,"Retour en Irak."],
    [965,"Chiraz",29.59,52.58,"Auprès du prince bouyide ; il est tué sur la route du retour."]
  ],
  ibnsina: [
    [980,"Afshana (Boukhara)",39.90,64.35,"Naissance."],
    [1000,"Gurgandj",42.33,59.15,"Au service de la cour du Khwârezm."],
    [1012,"Gorgân",37.00,55.00,"Début de la rédaction du Canon."],
    [1015,"Hamadan",34.80,48.51,"Médecin et vizir."],
    [1024,"Ispahan",32.65,51.68,"Années fécondes auprès du prince local."],
    [1037,"Hamadan",34.80,48.51,"Mort."]
  ],
  ibnrushd: [
    [1126,"Cordoue",37.89,-4.78,"Naissance."],
    [1153,"Marrakech",31.63,-7.99,"Séjour à la cour almohade."],
    [1169,"Séville",37.39,-5.98,"Nommé juge."],
    [1182,"Cordoue",37.89,-4.78,"Grand juge de Cordoue."],
    [1195,"Lucena",37.41,-4.49,"Disgrâce et exil temporaire."],
    [1198,"Marrakech",31.63,-7.99,"Mort."]
  ],
  ibnbattuta: [
    [1325,"Tanger",35.76,-5.83,"Départ pour le pèlerinage."],
    [1326,"Le Caire",30.04,31.24,"Découverte de l'Égypte mamelouke."],
    [1326,"La Mecque",21.39,39.86,"Premier pèlerinage."],
    [1334,"Delhi",28.61,77.21,"Il devient juge au service du sultan."],
    [1346,"Quanzhou",24.87,118.68,"Séjour en Chine."],
    [1349,"Fès",34.03,-5.00,"Retour au Maghreb."],
    [1353,"Tombouctou",16.77,-3.01,"Voyage au royaume du Mali."],
    [1354,"Fès",34.03,-5.00,"Fin des voyages, rédaction du récit."]
  ],
  ibnkhaldun: [
    [1332,"Tunis",36.81,10.18,"Naissance."],
    [1354,"Fès",34.03,-5.00,"Au service des Mérinides."],
    [1362,"Grenade",37.18,-3.60,"Séjour à la cour nasride."],
    [1375,"Qal'at Ibn Salâma",35.20,1.20,"Retraite : rédaction de la Muqaddima."],
    [1382,"Le Caire",30.04,31.24,"Juge et professeur."],
    [1401,"Damas",33.51,36.29,"Rencontre avec Tamerlan."],
    [1406,"Le Caire",30.04,31.24,"Mort."]
  ]
};

/* Relations supplémentaires pour la constellation. */
RELATIONS.push(
  ["shafii","a influencé (école de droit)","nawawi","établie"],
  ["shafii","a influencé (école de droit)","ibnkathir","établie"],
  ["malik","a transmis des hadiths repris par","bukhari","établie"]
);
