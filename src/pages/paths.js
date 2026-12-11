"use strict";

/* --- Parcours --- */
const STATUSES = { todo: "À lire", doing: "En cours de lecture", done: "Terminé" };
const doneCount = path => path.steps.filter(([id]) => Store.status(id) === "done").length;
const levelRange = path => {
  const l = path.steps.map(([id]) => GUIDE[id][0]), lo = Math.min(...l), hi = Math.max(...l);
  return lo === hi ? LEVELS[lo - 1] : `${LEVELS[lo - 1]} → ${LEVELS[hi - 1]}`;
};
const meter = path => {
  const n = doneCount(path), total = path.steps.length;
  return `<div class="meter"><div class="bar"><i style="width:${n / total * 100}%"></i></div><span>${n} / ${total} terminé${n > 1 ? "s" : ""}</span></div>`;
};
/* Couleur d'un parcours : celle de son rayon le plus présent. */
const pathColor = path => {
  const cats = path.steps.map(([id]) => works.get(id).cat);
  const count = c => cats.filter(x => x === c).length;
  return CATEGORIES[[...cats].sort((a, b) => count(b) - count(a))[0]].color;
};
/* Prochain livre à lire : celui en cours, sinon le premier non terminé. */
const nextStep = path => path.steps.find(([w]) => Store.status(w) === "doing") || path.steps.find(([w]) => Store.status(w) !== "done");
const dots = path => `<span class="dots-line" aria-hidden="true">${path.steps.map(([w]) => `<i class="${Store.status(w) || ""}"></i>`).join("")}</span>`;

const pathCard = path => {
  const done = doneCount(path), total = path.steps.length;
  return `<a class="teaser reveal" href="#/parcours/${path.id}" style="--c:${pathColor(path)}">
    <span class="stack">${path.steps.slice(0, 3).map(([id]) => Art.binding(works.get(id))).join("")}</span>
    <span class="body"><strong>${esc(path.title)}</strong><small>${esc(path.promise)}</small>${dots(path)}
    <small>${total} livres · ${levelRange(path)}</small>
    <b class="go">${done === total ? "Terminé, à revoir" : done || Store.isSaved(path.id) ? `Continuer (${done} / ${total})` : "Découvrir"}</b></span></a>`;
};

function paths(id) {
  if (id) return pathPage(id);
  const saved = PATHS.filter(p => Store.isSaved(p.id)), others = PATHS.filter(p => !Store.isSaved(p.id));
  const current = saved.find(nextStep), step = current && nextStep(current), w = step && works.get(step[0]);
  return ["Parcours de lecture", `<div class="wrap">${crumbs(["Parcours"])}${pageTitle("Parcours de lecture", "Un chemin tracé, livre après livre")}
    <p class="lead">Choisissez un chemin, avancez à votre rythme. Ce sont des suggestions de lecture, pas un programme religieux.</p>
    ${w ? `<a class="resume" href="#/parcours/${current.id}" style="--c:${pathColor(current)}">${Art.binding(w)}<span><small>Reprendre « ${esc(current.title)} »</small><strong>${esc(w.title)}</strong><small>${esc(authorOf(w).name)} · étape ${current.steps.indexOf(step) + 1} sur ${current.steps.length}</small></span><b class="btn gold">Continuer</b></a>` : ""}
    ${saved.length ? `<h2>Mes parcours</h2><div class="teasers paths-list">${saved.map(pathCard).join("")}</div><h2>À explorer</h2>` : ""}
    <div class="teasers paths-list">${others.map(pathCard).join("")}</div></div>`];
}

function pathPage(id) {
  const path = PATHS.find(p => p.id === id);
  if (!path) return notFound();
  const writers = [...new Set(path.steps.map(([w]) => works.get(w).authorId))].map(a => authors.get(a));
  const following = PATHS[(PATHS.indexOf(path) + 1) % PATHS.length];
  const html = `<div class="wrap path-page" style="--c:${pathColor(path)}">${crumbs(["Parcours", "#/parcours"], [path.title])}
    <header class="path-head">
      <div><h1>${esc(path.title)}</h1><p class="promise">${esc(path.promise)}</p><p>${esc(path.intro)}</p>
        <ul class="facts"><li><b>${path.steps.length}</b> livres</li><li><b>${writers.length}</b> auteur${writers.length > 1 ? "s" : ""}</li><li>Niveau : <b>${levelRange(path)}</b></li></ul>
        <p class="actions"><button type="button" class="btn gold" id="resume"></button><button type="button" class="btn ghost" id="save"></button></p></div>
      <div class="ring" aria-hidden="true"><span></span></div>
    </header>
    <div id="meter"></div>
    <nav class="stations" aria-label="Étapes du parcours">${path.steps.map(([wid], i) => `<button type="button" data-go="${i}" title="${esc(works.get(wid).title)}" aria-label="Étape ${i + 1} : ${esc(works.get(wid).title)}">${i + 1}</button>`).join("")}</nav>
    <ol class="route">${path.steps.map(([wid, why], i) => {
      const w = works.get(wid), [level, , ideas] = GUIDE[wid];
      return `<li class="reveal" id="step-${i}"><span class="node" aria-hidden="true">${i + 1}</span><article>
        <a class="cover" href="#/livre/${wid}" aria-label="${esc(w.title)}">${book3d(w)}</a><div>
        <p class="here">Vous en êtes ici</p>
        <h3><a href="#/livre/${wid}">${esc(w.title)}</a></h3><p class="muted">${esc(authorOf(w).name)} · ${LEVELS[level - 1]}</p>
        <p class="why"><strong>Pourquoi à cette étape :</strong> ${esc(why)}</p><p>${esc(w.summary)}</p>
        ${ideas ? `<p class="idea">À retenir : ${esc(ideas[0])}</p>` : ""}
        <div class="states" role="group" aria-label="Où en êtes-vous avec ${esc(w.title)} ?">${Object.entries(STATUSES).map(([k, label]) => `<button type="button" data-work="${wid}" data-state="${k}">${label}</button>`).join("")}</div></div></article></li>`;
    }).join("")}</ol>
    <div class="arrival"><strong id="end"></strong><a class="btn" href="#/parcours/${following.id}">Parcours suivant : ${esc(following.title)}</a></div>
    <h2>Les auteurs rencontrés</h2><div class="writers">${writers.map(a => `<a href="#/savant/${a.id}"><strong>${esc(a.name)}</strong><small>${life(a)}</small></a>`).join("")}</div></div>`;

  return [path.title, html, () => {
    const goTo = i => $(`#step-${i}`).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    function refresh() {
      const saved = Store.isSaved(id), done = doneCount(path), total = path.steps.length;
      const step = nextStep(path), current = step ? path.steps.indexOf(step) : -1;
      $("#save").textContent = saved ? "Parcours enregistré · retirer" : "Enregistrer ce parcours";
      $("#save").setAttribute("aria-pressed", saved);
      $("#resume").textContent = current < 0 ? "Revoir depuis le début" : done || Store.status(step[0]) ? `Continuer à l'étape ${current + 1}` : "Commencer le parcours";
      $("#meter").innerHTML = meter(path);
      $(".ring").style.setProperty("--p", done / total);
      $(".ring span").textContent = `${Math.round(done / total * 100)} %`;
      $("#end").textContent = done === total ? "Parcours terminé, bravo !" : `Encore ${total - done} livre${total - done > 1 ? "s" : ""} avant l'arrivée`;
      path.steps.forEach(([wid], i) => {
        const done = Store.status(wid) === "done", li = $(`#step-${i}`);
        li.classList.toggle("done", done);
        li.classList.toggle("current", i === current);
        $(".node", li).textContent = done ? "✓" : i + 1;
        const station = $(`[data-go="${i}"]`);
        station.classList.toggle("done", done);
        station.classList.toggle("current", i === current);
      });
      $$("[data-state]").forEach(b => b.setAttribute("aria-pressed", Store.status(b.dataset.work) === b.dataset.state));
    }
    $("#save").onclick = () => { Store.togglePath(id); refresh(); };
    $("#resume").onclick = () => { const step = nextStep(path); goTo(step ? path.steps.indexOf(step) : 0); };
    $(".stations").onclick = e => { const b = e.target.closest("[data-go]"); if (b) goTo(b.dataset.go); };
    $(".route").onclick = e => {
      const b = e.target.closest("[data-state]");
      if (!b) return;
      Store.setStatus(b.dataset.work, b.dataset.state);
      if (Store.status(b.dataset.work) && !Store.isSaved(id)) Store.togglePath(id);
      refresh();
    };
    refresh();
  }];
}

const finderBanner = () => `<section class="wrap section"><div class="finder reveal">
  <div><h2>Vous ne savez pas quoi lire ?</h2><p>Quatre questions, trois livres choisis pour vous.</p></div>
  <p class="actions"><a class="btn gold" href="#/trouver">Trouver ma prochaine lecture</a><a class="btn ghost" href="#/surprise">Surprenez-moi !</a></p></div></section>`;
