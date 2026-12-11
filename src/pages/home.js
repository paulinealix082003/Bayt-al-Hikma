"use strict";

/* --- Vues : chacune renvoie [titre, html, init?] ; init peut renvoyer une fonction de nettoyage --- */
function home() {
  const scholar = authors.get(CONFIG.portrait.savant), week = works.get(CONFIG.livreDeLaSemaine);
  const mini = id => { const w = works.get(id); return `<a class="mini" href="#/livre/${id}">${book3d(w)}<strong>${esc(w.title)}</strong><small>${esc(authorOf(w).name)}</small><b>${euro(editionsOf(id)[0].price)}</b></a>`; };
  return ["Accueil", `
  <section class="hero">
    <div class="scene" aria-hidden="true">
      <img src="assets/img/hero.jpg" alt="">
      <i class="glow" style="left:46%;top:85%"></i><i class="glow" style="left:59.6%;top:48%;animation-delay:-1.3s"></i><i class="glow" style="left:91.8%;top:82%;animation-delay:-.6s"></i>
    </div>
    <canvas class="dust" aria-hidden="true"></canvas>
    <div class="hero-text">
      <h1>${CONFIG.nom}</h1>
      <p class="motto">${CONFIG.devise}</p>
      <span class="rule" aria-hidden="true"></span>
      <p>${CONFIG.presentation}</p>
      <a class="btn gold" href="#/catalogue">Explorer la librairie</a>
    </div>
  </section>
  <div class="panels">
    <section class="panel-card reveal"><div class="head"><h2>Nouveaux arrivages</h2><a href="#/catalogue?sort=edito">Voir tout</a></div>
      <div class="minis">${CONFIG.nouveautes.slice(0, 3).map(mini).join("")}</div></section>
    <section class="panel-card reveal"><h2>Portrait de la semaine</h2>
      <div class="duo"><a class="portrait-art" href="#/savant/${scholar.id}" aria-label="${scholar.name}">${Art.folio(scholar)}</a>
      <div><h3>${scholar.name}</h3><p>${life(scholar)}</p><p class="muted">${CONFIG.portrait.phrase}</p><a class="btn gold small" href="#/savant/${scholar.id}">Découvrir son parcours</a></div></div></section>
    <section class="panel-card reveal"><h2>Livre de la semaine</h2>
      <div class="duo"><a class="week" href="#/livre/${week.id}" aria-label="${esc(week.title)}">${book3d(week)}</a>
      <div><h3>${esc(week.title)}</h3><p class="muted">${esc(authorOf(week).name)}</p><p class="price">${euro(editionsOf(week.id)[0].price)}</p><button class="btn gold small" data-add="${editionsOf(week.id)[0].id}">Ajouter au panier</button></div></div></section>
  </div>
  ${finderBanner()}
  <section class="wrap section"><h2>Les collections</h2>
    <div class="collections">${Object.entries(CATEGORIES).map(([key, c]) =>
      `<a class="door reveal" href="#/catalogue?cat=${key}">${book3d({ id: "col-" + key, cat: key, ar: c.ar, shortAr: c.ar })}<strong>${c.label}</strong><span>${WORKS.filter(w => w.cat === key).length} ouvrages</span></a>`).join("")}
      <a class="door all reveal" href="#/catalogue"><span class="all-tile" aria-hidden="true">${Art.logo()}</span><strong>Toute la librairie</strong><span>${WORKS.length} ouvrages</span></a>
    </div></section>
  <section class="wrap section"><div class="head"><h2>Par où commencer ?</h2><a href="#/parcours">Tous les parcours</a></div>
    <div class="teasers">${PATHS.slice(0, 3).map(pathCard).join("")}</div></section>
  <section class="night"><div class="wrap reveal"><h2>Voyager à travers le savoir</h2>
    <p>De Cordoue à Samarcande, faites tourner le globe et suivez les savants.</p>
    <p class="actions"><a class="btn gold" href="#/atlas">Ouvrir l'Atlas</a><a class="btn ghost" href="#/constellation">Voir les influences</a><a class="btn ghost" href="#/cites">Les Cités du savoir</a></p></div></section>`,
  () => FX.lights($(".dust"))];
}
