"use strict";

/* Maîtres et élèves : [maîtres, élèves], chaque nom : [nom, id au catalogue ?] */
const LINKS = {
 "ibnhazm": [[],[["Al-Humaydî"]]],
 "malik": [[["Nâfi'"],["Ibn Shihâb al-Zuhrî"]],[["Al-Shâfi'î","shafii"]]],
 "shafii": [[["Mâlik","malik"],["Muhammad al-Shaybânî"]],[["Abû 'Ubayd","abuubayd"],["Al-Muzanî"],["Al-Rabî' ibn Sulaymân"]]],
 "abuubayd": [[["Al-Shâfi'î","shafii"]],[]],
 "bukhari": [[["Ahmad ibn Hanbal"],["Ishâq ibn Râhawayh"]],[["Muslim","muslim"],["Al-Tirmidhî","tirmidhi"],["Ibn Khuzayma","ibnkhuzayma"]]],
 "muslim": [[["Al-Bukhârî","bukhari"]],[]],
 "abudawud": [[["Ahmad ibn Hanbal"]],[["Al-Tirmidhî","tirmidhi"]]],
 "tirmidhi": [[["Al-Bukhârî","bukhari"],["Abû Dâwûd","abudawud"]],[]],
 "nasai": [[["Qutayba ibn Sa'îd"]],[["Al-Tahâwî"]]],
 "ibnkhuzayma": [[["Al-Bukhârî","bukhari"]],[["Ibn Hibbân"]]],
 "abdallah": [[["Ahmad ibn Hanbal"]],[]],
 "khallal": [[["Abû Bakr al-Marrûdhî"]],[]],
 "ibnsad": [[["Al-Wâqidî"]],[["Al-Balâdhurî","baladhuri"]]],
 "baladhuri": [[["Ibn Sa'd","ibnsad"]],[]],
 "abutammam": [[],[["Al-Buhturî","buhturi"]]],
 "buhturi": [[["Abû Tammâm","abutammam"]],[]],
 "wahidi": [[["Al-Tha'labî"]],[]],
 "mubarrad": [[["Al-Mâzinî"]],[["Al-Zajjâj"]]],
 "ibntaymiyya": [[],[["Ibn al-Qayyim","ibnqayyim"],["Ibn Kathîr","ibnkathir"]]],
 "ibnqayyim": [[["Ibn Taymiyya","ibntaymiyya"]],[["Ibn Rajab"]]],
 "ibnkathir": [[["Al-Mizzî"],["Ibn Taymiyya","ibntaymiyya"]],[["Ibn Hijjî"]]],
 "dhahabi": [[["Al-Mizzî"]],[["Tâj al-Dîn al-Subkî"]]],
 "ibnhajar": [[["Al-'Irâqî"]],[["Al-Sakhâwî"]]],
 "saadi": [[],[["Ibn 'Uthaymîn"]]],
 "nawawi": [[],[["Ibn al-'Attâr"]]],
 "ibnkhaldun": [[["Al-Âbilî"]],[["Al-Maqrîzî"]]],
 "ibnsina": [[],[["Al-Jûzjânî"]]]
};
