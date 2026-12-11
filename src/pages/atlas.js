"use strict";

function atlas() {
  return ["Atlas du savoir", `<div class="atlas">
    <div class="atlas-side">${crumbs(["Atlas du savoir"])}<h1>Atlas du savoir</h1>
      <p>Faites tourner le globe, zoomez, choisissez une ville ou suivez un savant.</p>
      <label>Suivre le voyage d'un savant<select id="who"><option value="">Toutes les villes</option>${Object.keys(JOURNEYS).map(i => `<option value="${i}">${esc(authors.get(i).name)}</option>`).join("")}</select></label>
      <div id="cities-ui">
        <label>Époque : <output id="co">tous les siècles</output><input type="range" id="century" min="6" max="20" value="6"></label>
        <button class="btn small" id="ages">Faire défiler les siècles</button>
        <div class="cities">${Object.entries(PLACES).map(([k, p]) => `<button data-city="${k}">${p.name}</button>`).join("")}</div>
      </div>
      <div class="panel" id="place" aria-live="polite">Choisissez une ville. Le fond de carte est actuel : les frontières et les noms historiques différaient.</div>
    </div>
    ${globeBox("Atlas des centres du savoir", "world")}</div>`,
  () => {
    let timer = 0;
    const globe = mountGlobe($(".atlas"), { places: placeList(Object.keys(PLACES)), spin: true, center: [34, 28], zoom: 1.12, wheel: true, onPick: pick });
    function pick(pid) {
      const people = AUTHORS.filter(a => a.places.includes(pid)), books = people.flatMap(a => worksOf(a.id));
      globe.focus(pid);
      $$("[data-city]").forEach(b => b.classList.toggle("on", b.dataset.city === pid));
      $("#place").innerHTML = placeInfo(pid,
        `<h4>Savants liés</h4><p>${people.map(a => `<a href="#/savant/${a.id}">${esc(a.name)}</a>`).join(", ") || "Aucun dans le catalogue."}</p>
         <h4>Leurs ouvrages</h4><div class="mini-books">${books.slice(0, 8).map(w => `<a href="#/livre/${w.id}" title="${esc(w.title)}" aria-label="${esc(w.title)}">${Art.binding(w)}</a>`).join("") || "Aucun."}</div>`);
    }
    const setCentury = c => {
      $("#century").value = c;
      $("#co").textContent = c === 6 ? "tous les siècles" : roman(c) + "e siècle";
      const ids = Object.keys(PLACES).filter(k => c === 6 || (c >= PLACES[k].from && c <= PLACES[k].to));
      globe.filter(ids);
      $$("[data-city]").forEach(b => b.disabled = !ids.includes(b.dataset.city));
    };
    const stop = () => { clearInterval(timer); timer = 0; $("#ages").textContent = "Faire défiler les siècles"; };
    $("#century").oninput = e => { stop(); setCentury(Number(e.target.value)); };
    $("#ages").onclick = () => {
      if (timer) return stop();
      let c = 7; setCentury(c); $("#ages").textContent = "Arrêter";
      timer = setInterval(() => { setCentury(++c); if (c >= 20) stop(); }, 1100);
    };
    $$("[data-city]").forEach(b => b.onclick = () => pick(b.dataset.city));
    let trip = 0;
    const halt = () => { clearInterval(trip); trip = 0; const b = $("#trip"); if (b) b.textContent = "Lancer le voyage"; };
    $("#who").onchange = e => {
      const id = e.target.value; stop(); halt(); setCentury(6);
      $("#cities-ui").hidden = Boolean(id);
      globe.setRoute(id ? JOURNEYS[id] : null);
      $("#place").innerHTML = id ? `<h3>${esc(authors.get(id).name)}</h3><button class="btn gold small" id="trip">Lancer le voyage</button>${stepList(id)}<p class="muted">Les traits relient les étapes dans l'ordre, pas la route réelle.</p>` : "Choisissez une ville.";
      if (!id) return;
      const go = i => { globe.step(i); $$("#place [data-step]").forEach(x => x.classList.toggle("on", Number(x.dataset.step) === i)); };
      $$("#place [data-step]").forEach(b => b.onclick = () => { halt(); go(Number(b.dataset.step)); });
      $("#trip").onclick = () => {
        if (trip) return halt();
        let i = 0; go(0); $("#trip").textContent = "Arrêter";
        trip = setInterval(() => { if (++i >= JOURNEYS[id].length) { halt(); globe.fit(JOURNEYS[id]); return; } go(i); }, 2800);
      };
    };
    return () => { stop(); halt(); globe.destroy(); };
  }];
}
