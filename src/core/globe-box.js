"use strict";

function placeInfo(id, extra = "") {
  const p = PLACES[id];
  return `<h3>${p.name} <small>(auj. ${p.now})</small></h3><p>${p.text}</p>${extra}`;
}
const globeBox = (label, cls = "") => `<div class="globe-box ${cls}"><canvas tabindex="0" role="img" aria-label="${label}. Flèches pour tourner, plus et moins pour zoomer."></canvas>
  <div class="zoom"><button data-zoom="1.3" aria-label="Zoomer">+</button><button data-zoom="0.77" aria-label="Dézoomer">−</button></div><span class="globe-help">Glisser pour tourner, Ctrl + molette pour zoomer</span></div>`;
function mountGlobe(root, options) {
  const globe = createGlobe($("canvas", root), options);
  $$("[data-zoom]", root).forEach(b => b.onclick = () => globe.zoomBy(Number(b.dataset.zoom)));
  return globe;
}
const placeList = ids => ids.map(id => ({ id, ...PLACES[id] }));
const stepList = id => `<ol class="steps">${JOURNEYS[id].map((s, i) => `<li><button data-step="${i}"><b>${s[0]}</b><span><strong>${s[1]}</strong>${s[4]}</span></button></li>`).join("")}</ol>`;

/* Carte d'un savant : voyage animé si ses étapes sont connues, sinon simples lieux. */
function travelHtml(a) {
  if (!JOURNEYS[a.id]) return `<div class="travel-map">${globeBox("Lieux liés à " + a.name, "mini")}<div class="panel" aria-live="polite">Aucun trajet détaillé pour ce savant : rien n'est tracé. Touchez un lieu.</div></div>`;
  return `<div class="travel-map journey">${globeBox("Parcours de " + a.name)}<div><button class="btn gold small play">Lancer le voyage</button>${stepList(a.id)}
    <p class="muted">Les traits relient les étapes dans l'ordre, pas la route réellement suivie.</p></div></div>`;
}
function mountTravel(root, a) {
  if (!JOURNEYS[a.id]) {
    const first = PLACES[a.places[0]];
    const globe = mountGlobe(root, { places: placeList(a.places), zoom: 2.6, center: [first.lon, first.lat],
      onPick: pid => { globe.focus(pid); $(".panel", root).innerHTML = placeInfo(pid); } });
    return globe;
  }
  const route = JOURNEYS[a.id], globe = mountGlobe(root, {}), play = $(".play", root);
  let timer = 0;
  const go = i => {
    globe.step(i);
    $$("[data-step]", root).forEach(b => b.classList.toggle("on", Number(b.dataset.step) === i));
    const li = $(`[data-step="${i}"]`, root), ol = $(".steps", root);
    ol.scrollTo({ top: li.offsetTop - ol.offsetTop - 60, behavior: "smooth" });
  };
  const stop = () => { clearInterval(timer); timer = 0; play.textContent = "Lancer le voyage"; };
  globe.setRoute(route);
  $$("[data-step]", root).forEach(b => b.onclick = () => { stop(); go(Number(b.dataset.step)); });
  play.onclick = () => {
    if (timer) return stop();
    let i = 0; go(0); play.textContent = "Arrêter";
    timer = setInterval(() => { if (++i >= route.length) { stop(); globe.fit(route); return; } go(i); }, 2800);
  };
  return { destroy() { stop(); globe.destroy(); } };
}
