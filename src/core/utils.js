/* Routeur par ancre (#/...) et vues. Fonctionne en ouvrant index.html, sans serveur. */
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
/* Toute valeur venant de l'utilisateur passe par esc() avant d'entrer dans du HTML (anti-XSS). */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

const byId = list => new Map(list.map(x => [x.id, x]));
const authors = byId(AUTHORS), works = byId(WORKS), editions = byId(EDITIONS);
const authorOf = w => authors.get(w.authorId);
const worksOf = id => WORKS.filter(w => w.authorId === id);
const editionsOf = id => EDITIONS.filter(e => e.workId === id);
const LANG = { fr: "Français", ar: "Arabe" };
const euro = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const century = year => Math.floor((year - 1) / 100) + 1;
const roman = n => ["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"][n];
const life = a => a.dates || `${a.approx ? "v. " : ""}${a.born} – ${a.died}`;

/* Les influences entre auteurs du catalogue alimentent aussi la constellation. */
Object.entries(BIOS).forEach(([from, bio]) => bio.influenced.forEach(([, , to]) => {
  if (to && !RELATIONS.some(r => (r[0] === from && r[2] === to) || (r[0] === to && r[2] === from))) RELATIONS.push([from, "a influencé", to, "à vérifier"]);
}));

/* --- Recherche tolérante aux translittérations --- */
function normalize(s) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[ʿʾ'’`]/g, "").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ـ/g, "")
    .replace(/[-_,.]/g, " ").replace(/ou/g, "u").replace(/ch/g, "sh").replace(/(\p{L})\1/gu, "$1")
    .split(/\s+/).filter(t => t && t !== "al").join(" ");
}
const haystacks = new Map(WORKS.map(w => {
  const a = authorOf(w);
  return [w.id, normalize([w.title, w.cover, w.ar, a.name, a.ar, a.alt, w.domain, CATEGORIES[w.cat].label, w.summary].join(" "))];
}));
