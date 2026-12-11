"use strict";

/* --- Icônes --- */
const icon = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICONS = {
  all: "M4 5h7v14H4zM13 5h7v14h-7z",
  croyance: "M12 3l2.5 5.500 6 .700-4.500 4 1.200 6-5.200-3-5.200 3 1.200-6-4.500-4 6-.700z",
  qayyim: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v8M8 12h8",
  coran: "M3 5c4-1 7 0 9 2 2-2 5-3 9-2v13c-4-1-7 0-9 2-2-2-5-3-9-2zM12 7v13",
  hadith: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4",
  fiqh: "M12 4v16M6 20h12M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z",
  histoire: "M3 21h18M4 9h16L12 3zM6 10v9M10 10v9M14 10v9M18 10v9",
  lettres: "M4 20c8-1 13-6 16-16-10 2-15 7-16 16zM4 20l7-7",
  sciences: "M12 3v3M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM3 12h3M18 12h3M12 18v3M7 12h10",
  societe: "M4 21V11c0-5 5-5 8-9 3 4 8 4 8 9v10M9 21v-6c0-2 1.5-2.500 3-4.500 1.500 2 3 2.500 3 4.500v6M2 21h20",
  trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",
  cart: "M3 4h2l2.500 11h10L20 7H6M9 20h.01M17 20h.01"
};

/* --- Composants --- */
function book3d(w) {
  return `<div class="book3d" aria-hidden="true"><div class="b-pages"><span lang="ar" dir="rtl">${w.ar}</span></div>
    <div class="b-spine" style="--c:${CATEGORIES[w.cat].color}"></div><div class="b-cover">${Art.binding(w)}<div class="b-inside"></div></div></div>`;
}
function card(w, lang) {
  const list = editionsOf(w.id);
  const ed = list.find(e => e.lang === lang) || list[0];
  return `<article class="card reveal">
    <a href="#/livre/${w.id}?lang=${ed.lang}" class="card-link">${book3d(w)}<h3>${esc(w.title)}</h3></a>
    <p class="muted">${esc(authorOf(w).name)}</p>
    <p class="price">${euro(ed.price)}</p>
    <button class="btn small" data-add="${ed.id}">Ajouter au panier</button>
    <button type="button" class="shelf-add" data-sheet="${w.id}" aria-label="Ajouter ${esc(w.title)} à mon étagère" title="Mon étagère"><svg class="ico" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.500L6 21z"/></svg></button>
  </article>`;
}
const crumbs = (...items) => `<nav class="crumbs" aria-label="Fil d'Ariane"><a href="#/">Accueil</a>${
  items.map(([label, href]) => href ? ` › <a href="${href}">${esc(label)}</a>` : ` › <span aria-current="page">${esc(label)}</span>`).join("")}</nav>`;
const QUOTE = `<figure class="quote"><blockquote lang="ar" dir="rtl">${CONFIG.citation.arabe}</blockquote>
  <figcaption>« ${CONFIG.citation.francais} »<br><cite>${CONFIG.citation.reference}</cite></figcaption></figure>`;
