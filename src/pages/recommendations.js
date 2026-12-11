/* « Je ne sais pas quoi lire » : questionnaire, recommandations, parcours suivis et découverte au hasard.
   Aucun service externe : un simple barème sur les données du catalogue. */
"use strict";

const THEMES = {
  religion: "Sciences religieuses", histoire: "Histoire et civilisations", bio: "Biographies et grandes figures",
  lettres: "Littérature et poésie", sciences: "Sciences, mathématiques et médecine", societe: "Société et institutions"
};
const KINDS = {
  debut: "Une lecture accessible pour débuter", approfondir: "Un ouvrage pour approfondir mes connaissances",
  reference: "Une œuvre de référence", courte: "Une lecture courte et agréable", dense: "Un ouvrage dense pour étudier sérieusement"
};
const PERIODS = {
  debuts: "Les premières générations de l'islam", or: "L'âge d'or des civilisations musulmanes",
  moyen: "Le Moyen Âge", tard: "Les périodes plus tardives", libre: "Peu importe, je suis ouvert aux découvertes !"
};

/* --- Caractéristiques de chaque ouvrage --- */
const BIOGRAPHIES = ["siyar", "isaba", "tabaqat", "zad", "rihla"];
const SOCIETY = ["siyasa", "muqaddima", "turuq", "akhlaq"];
const REFERENCES = ["sahih-bukhari", "sahih-muslim", "sunan-abidawud", "jami-tirmidhi", "muwatta", "tafsir-tabari", "tafsir-ibnkathir", "itqan", "risala", "umm", "bidaya", "tarikh-tabari", "kamil", "muqaddima", "siyar", "tabaqat", "qanun", "manazir", "jabr", "muallaqat", "diwan-mutanabbi", "bayan", "ahkam", "zad", "wasitiyya"];
/* Ouvrages sur les premiers temps de l'islam, même écrits plus tard. */
const EARLY_TOPICS = ["tabaqat", "isaba", "siyar", "futuh", "zad", "lalakai", "tarikh-tabari", "bidaya-nihaya"];

function metaOf(w) {
  const level = GUIDE[w.id][0];
  const themes = [];
  if (["croyance", "qayyim", "coran", "hadith", "fiqh"].includes(w.cat)) themes.push("religion");
  if (["histoire", "lettres", "sciences", "societe"].includes(w.cat)) themes.push(w.cat);
  if (BIOGRAPHIES.includes(w.id)) themes.push("bio");
  if (SOCIETY.includes(w.id) && !themes.includes("societe")) themes.push("societe");

  const periods = [];
  if (w.year <= 850 || EARLY_TOPICS.includes(w.id)) periods.push("debuts");
  if (w.year >= 750 && w.year <= 1258) periods.push("or");
  if (w.year >= 1000 && w.year <= 1500) periods.push("moyen");
  if (w.year > 1500) periods.push("tard");

  const kinds = {
    debut: level === 1 ? 1 : level === 2 ? .3 : 0,
    approfondir: level === 2 ? 1 : level === 3 ? .7 : 0,
    reference: REFERENCES.includes(w.id) ? 1 : 0,
    courte: w.volumes === "1 volume" && w.price <= 19 ? 1 : 0,
    dense: w.volumes.startsWith("Plusieurs") && level >= 2 ? 1 : level === 3 ? .6 : 0
  };
  return { cat: w.cat, authorId: w.authorId, level, themes, periods, kinds, keywords: [w.domain, CATEGORIES[w.cat].label] };
}

/* --- Barème --- */
function scoreOf(w, answers) {
  const m = metaOf(w);
  let score = 0;
  if (m.themes.includes(answers.t)) score += 50;
  score += Math.round((m.kinds[answers.k] || 0) * 25);
  if (answers.p !== "libre" && m.periods.includes(answers.p)) score += 15;
  if (answers.a && w.authorId === answers.a) score += 30;
  if (w.hasFr) score += 2;
  return score;
}

/* Ouvrages voisins qui ouvrent un autre angle sur un thème. */
const NEIGHBOURS = {
  histoire: ["muqaddima", "kalila", "athar", "ahkam", "diwan-mutanabbi"],
  bio: ["muqaddima", "bidaya-nihaya", "diwan-mutanabbi", "akhlaq", "nuzhat"],
  lettres: ["rihla", "akhlaq", "fawaid", "muqaddima"],
  sciences: ["hayawan", "athar", "muqaddima", "nuzhat"],
  societe: ["kalila", "tarikh-tabari", "rihla", "hisba"]
};

/* Renvoie trois ouvrages distincts : commencer, approfondir, sortir des sentiers battus. */
function recommend(answers) {
  const level = w => GUIDE[w.id][0];
  const ranked = (list, bonus = () => 0) => [...list].sort((a, b) =>
    (scoreOf(b, answers) + bonus(b)) - (scoreOf(a, answers) + bonus(a)) || level(a) - level(b));
  const inTheme = WORKS.filter(w => metaOf(w).themes.includes(answers.t));
  const mine = answers.a ? worksOf(answers.a) : [];

  const first = ranked(mine.length ? mine : inTheme)[0];
  const rest = inTheme.filter(w => w !== first);
  const second = ranked(rest, w => (level(w) > level(first) ? 12 : level(w) === level(first) ? 4 : -8) + (w.cat === first.cat ? 6 : 0))[0];

  const taken = new Set([first.id, second.id]);
  let pool = (NEIGHBOURS[answers.t] || []).map(id => works.get(id));
  if (!pool.length) pool = inTheme.filter(w => w.cat !== first.cat && w.cat !== second.cat);
  pool = pool.filter(w => !taken.has(w.id));
  const third = [...pool].sort((a, b) => scoreOf(b, answers) - scoreOf(a, answers) || level(a) - level(b))[0];
  return [first, second, third];
}

function reasonFor(w, answers, role) {
  const m = metaOf(w), why = [];
  if (role === 2) why.push(`Un autre angle : « ${w.domain.toLowerCase()} », au-delà des titres attendus.`);
  else if (m.themes.includes(answers.t)) why.push(`Correspond à votre envie : ${THEMES[answers.t].toLowerCase()}.`);
  else why.push("Hors du thème choisi, mais signé par l'auteur demandé.");
  if (answers.a === w.authorId) why.push(`Signé ${authorOf(w).name}, que vous vouliez découvrir.`);
  if (role === 1) why.push(`Pour aller plus loin : niveau ${LEVELS[m.level - 1].toLowerCase()}.`);
  else if ((m.kinds[answers.k] || 0) >= .7) why.push(`Convient pour ${KINDS[answers.k].charAt(0).toLowerCase() + KINDS[answers.k].slice(1).replace("mes connaissances", "vos connaissances")}.`);
  if (answers.p !== "libre" && m.periods.includes(answers.p)) why.push(`Période : ${PERIODS[answers.p].toLowerCase()}.`);
  return why.join(" ");
}

/* --- Fiche de recommandation --- */
const shelfButton = id => `<button type="button" class="btn light" data-sheet="${id}">Ajouter à mon étagère</button>`;
const suggestion = (w, label, why) => `<article class="suggestion">
  ${label ? `<h2>${label}</h2>` : ""}
  <a class="cover" href="#/livre/${w.id}" aria-label="${esc(w.title)}">${book3d(w)}</a>
  <h3>${esc(w.title)}</h3><p class="ar" lang="ar" dir="rtl">${w.ar}</p>
  <p class="muted">${esc(authorOf(w).name)}</p><p>${esc(w.summary)}</p>
  ${why ? `<p class="why">${esc(why)}</p>` : ""}
  <div class="suggestion-actions"><a class="btn" href="#/livre/${w.id}">Découvrir l'ouvrage</a>${shelfButton(w.id)}</div></article>`;
