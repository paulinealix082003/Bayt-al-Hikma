"use strict";

/* --- Panier : étagère à arcades --- */
const lines = () => Store.cart.map(i => { const e = editions.get(i.id); return { ...i, e, w: works.get(e.workId) }; });
const total = () => lines().reduce((s, l) => s + l.qty * l.e.price, 0);
const stepper = l => `<span class="qty"><button data-qty="${l.id}" data-d="-1" aria-label="Diminuer la quantité de ${esc(l.w.title)}">−</button><output>${l.qty}</output><button data-qty="${l.id}" data-d="1" aria-label="Augmenter la quantité de ${esc(l.w.title)}">+</button></span>
  <button class="trash" data-qty="${l.id}" data-d="remove" aria-label="Retirer ${esc(l.w.title)}">${icon(ICONS.trash)}</button>`;

function cart() {
  const items = lines(), n = Store.count();
  const niche = l => `<article class="niche"><div class="arch"><a href="#/livre/${l.w.id}?lang=${l.e.lang}" aria-label="${esc(l.w.title)}">${book3d(l.w)}</a></div>
    <div class="label"><h2>${esc(l.w.title)}</h2><p>${esc(authorOf(l.w).name)}, ${LANG[l.e.lang].toLowerCase()}</p><p class="price">${euro(l.e.price)}</p><div class="controls">${stepper(l)}</div></div></article>`;
  const empty = `<article class="niche"><div class="arch"></div><div class="label"><p>Emplacement libre</p></div></article>`;
  return ["Mon panier", `<div class="wrap wide">${crumbs(["Mon panier"])}<h1>${icon(ICONS.cart)} Mon panier</h1>
    <div class="basket">
      <div class="cabinet"><div class="crest" aria-hidden="true">${Art.divider()}</div><div class="niches">${items.map(niche).join("")}${empty.repeat(Math.max(0, 3 - items.length) || (3 - items.length % 3) % 3)}</div></div>
      <aside class="box recap"><h2>Récapitulatif</h2>
        ${items.map(l => `<p><span>${l.qty} × ${esc(l.w.title)}</span><span>${euro(l.qty * l.e.price)}</span></p>`).join("")}
        <p class="sep"><span>Sous-total (${n} article${n > 1 ? "s" : ""})</span><span>${euro(total())}</span></p>
        <p><span>Frais de livraison</span><span>${euro(0)}</span></p>
        <p class="total"><span>Total</span><span>${euro(total())}</span></p>
        ${items.length ? `<a class="btn" href="#/commande">Passer la commande fictive</a>` : `<p>Votre panier est vide.</p>`}
        <a class="continue" href="#/catalogue">Continuer mes achats</a></aside>
    </div></div>`,
  ];
}

function order() {
  const items = lines();
  if (!items.length) return cart();
  return ["Commande fictive", `<div class="wrap prose">${crumbs(["Mon panier","#/panier"], ["Commande"])}<h1>Récapitulatif</h1>
    <p class="warning">Démonstration uniquement : aucun paiement, aucune livraison, aucune donnée bancaire ou personnelle collectée.</p>
    <ul>${items.map(l => `<li>${l.qty} × ${esc(l.w.title)} (${LANG[l.e.lang]}) : ${euro(l.qty * l.e.price)}</li>`).join("")}</ul>
    <p class="big-price">Total fictif : ${euro(total())}</p><button class="btn gold" id="confirm">Simuler la validation</button></div>`,
  () => $("#confirm").onclick = () => {
    Store.clear(); updateCount();
    $("#main").innerHTML = `<div class="wrap prose"><h1>Commande simulée</h1><p>Merci. Rien n'a été facturé ni expédié.</p><a class="btn" href="#/catalogue">Retour aux livres</a></div>`;
  }];
}

function notFound() { return ["Page introuvable", `<div class="wrap"><h1>Page introuvable</h1><a href="#/">Retour à l'accueil</a></div>`]; }
