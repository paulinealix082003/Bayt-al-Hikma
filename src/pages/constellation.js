"use strict";

function constellation() {
  const name = id => `<a href="#/savant/${id}">${esc(authors.get(id).name)}</a>`;
  const label = r => `<li>${name(r[0])} ${r[1]} ${name(r[2])}</li>`;
  return ["Constellation des influences", `<div class="wrap">${crumbs(["Les savants","#/savants"], ["Constellation"])}${pageTitle("La constellation des influences", "Qui a appris de qui, qui a lu qui")}${tabs("constellation")}
    <p>Touchez une étoile pour voir ses liens. Vous pouvez aussi la déplacer.</p>
    <div class="sky-scroll"><canvas class="sky" role="img" aria-label="Graphe des relations entre savants, détaillées dans la liste suivante"></canvas></div>
    <p class="legend"><span style="--c:#c99a2e">maître</span><span style="--c:#c0505c">critique</span><span style="--c:#4f9d7a">commentaire</span><span style="--c:#6b8fd0">influence</span></p>
    <section class="links-of" aria-live="polite"></section></div>`,
  () => {
    const panel = $(".links-of");
    const show = id => {
      const list = id ? RELATIONS.filter(r => r[0] === id || r[2] === id) : RELATIONS;
      panel.innerHTML = `<div class="head"><h2>${id ? `Les liens de ${esc(authors.get(id).name)}` : "Tous les liens"}</h2>${id ? `<span><a class="btn small" href="#/savant/${id}">Voir sa fiche</a> <button type="button" class="btn light small" id="all-links">Tous les liens</button></span>` : ""}</div>
        <ul class="rel-list">${list.map(label).join("")}</ul>`;
      const all = $("#all-links");
      if (all) all.onclick = () => { view.select(null); show(null); };
    };
    const view = createConstellation($(".sky"), { onPick: id => { view.select(id); show(id); } });
    view.select("ibntaymiyya"); show("ibntaymiyya");
    const box = $(".sky-scroll"); box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    return () => view.destroy();
  }];
}

function chronology() {
  const min = 500, span = 1500, x = y => (y - min) / span * 100;
  return ["Chronologie", `<div class="wrap">${crumbs(["Les savants","#/savants"], ["Chronologie"])}${pageTitle("Quatorze siècles de savoir", "Chaque vie à sa place dans le temps")}${tabs("chronologie")}
    <p>Chaque barre est une vie, chaque losange un ouvrage du catalogue. Années de l'ère commune.</p>
    <div class="timeline" tabindex="0"><div class="track">
      <div class="axis">${[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(c => `<span style="left:${x((c - 1) * 100)}%">${roman(c)}e</span>`).join("")}</div>
      ${[...AUTHORS].sort((a, b) => a.born - b.born).map((a, i) => `<div class="row">
        <a class="life" href="#/savant/${a.id}" style="left:${x(a.born)}%;width:${(a.died - a.born) / span * 100}%;animation-delay:${i * 20}ms" title="${esc(a.name)}, ${life(a)}"><span>${esc(a.name)}</span></a>
        ${worksOf(a.id).map(w => `<a class="gem" href="#/livre/${w.id}" style="left:${x(w.year)}%" title="${esc(w.title)}, ${esc(w.date)}" aria-label="${esc(w.title)}"></a>`).join("")}</div>`).join("")}
    </div></div></div>`];
}

