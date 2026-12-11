"use strict";

const tabs = current => `<nav class="tabs" aria-label="Explorer les savants">${[["savants","Répertoire"],["constellation","Constellation"],["chronologie","Chronologie"]]
  .map(([h, l]) => `<a href="#/${h}"${h === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>`;

function scholars() {
  return ["Les savants", `<div class="wrap">${crumbs(["Les savants"])}${pageTitle("Les savants", "Celles et ceux qui ont écrit, transmis et commenté")}${tabs("savants")}
    <label class="solo">Rechercher par nom ou discipline<input type="search" id="sq" maxlength="80"></label><div class="states chips" role="group" aria-label="Discipline">${[["", "Tous"], ...Object.entries(CATEGORIES).filter(([k]) => k !== "qayyim").map(([k, c]) => [k, c.label])].map(([k, l]) => `<button type="button" data-field="${k}" aria-pressed="${!k}">${l}</button>`).join("")}</div>
    <div id="people" class="people"></div></div>`,
  () => {
    let field = "";
    const render = () => {
      const terms = normalize($("#sq").value).split(" ").filter(Boolean);
      const found = AUTHORS.filter(a => { const h = normalize([a.name, a.ar, a.alt, a.field].join(" ")); return terms.every(t => h.includes(t)) && (!field || worksOf(a.id).some(w => w.cat === field)); })
        .sort((a, b) => a.born - b.born);
      $("#people").innerHTML = found.map(a => `<a class="person reveal" href="#/savant/${a.id}"><span class="seal" lang="ar" dir="rtl" style="--c:${CATEGORIES[worksOf(a.id)[0].cat].color}">${a.ar}</span><strong>${esc(a.name)}</strong><small>${life(a)}</small><small>${a.field}</small></a>`).join("")
        || `<p class="empty">Aucun savant trouvé. Essayez un autre nom ou une discipline.</p>`;
      FX.reveal($("#people"));
    };
    $("#sq").oninput = render;
    $$("[data-field]").forEach(b => b.onclick = () => { field = b.dataset.field; $$("[data-field]").forEach(x => x.setAttribute("aria-pressed", x === b)); render(); });
    render();
  }];
}

function scholar(id) {
  const a = authors.get(id);
  if (!a) return notFound();
  const bio = BIOS[id];
  const received = RELATIONS.filter(r => r[2] === id);
  const sections = [["Formation", bio.formation], ["Parcours", bio.career], ["Œuvre", bio.works], ["Héritage", bio.legacy]];
  return [a.name, `<div class="wrap">${crumbs(["Les savants","#/savants"], [a.name])}
    <header class="scholar-head">${Art.folio(a)}<div><h1>${esc(a.name)}</h1><p class="muted">${life(a)}. ${a.field}.</p><p class="prose lead">${esc(a.bio)}</p></div></header>
    <p class="warning">Biographie relue, mais non validée par un spécialiste : à recouper avant de la citer.</p>
    <div class="biography">${sections.map(([t, x]) => `<section class="sheet reveal"><h2>${t}</h2><p>${esc(x)}</p></section>`).join("")}</div>
    ${linksHtml(a)}
    <h2>Savants qu'il a influencés</h2>${influencedHtml(a)}
    ${received.length ? `<h2>Influences reçues et critiques</h2>${receivedHtml(received)}` : ""}
    <p><a href="#/constellation">Voir la constellation des influences</a></p>
    <h2>${JOURNEYS[id] ? "Son parcours" : "Ses lieux"}</h2>${travelHtml(a)}
    <h2>Au catalogue</h2><div class="grid">${worksOf(id).map(w => card(w, "fr")).join("")}</div>
    ${contemporaries(a)}</div>`,
  () => { let view;
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { watch.disconnect(); view = mountTravel($(".travel-map"), a); } }, { rootMargin: "150px" });
    watch.observe($(".travel-map"));
    return () => { watch.disconnect(); view?.destroy(); }; }];
}
