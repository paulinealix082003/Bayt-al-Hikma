"use strict";

const FILTERS = ["q", "lang", "cat", "author", "era"];
function catalogue(params) {
  const f = Object.fromEntries(FILTERS.map(k => [k, params.get(k) || ""]));
  f.sort = params.get("sort") || "edito";
  const options = (list, cur) => list.map(([v, l]) => `<option value="${v}"${v === cur ? " selected" : ""}>${esc(l)}</option>`).join("");
  const select = (name, label, list, all = true) => `<label>${label}<select name="${name}">${all ? `<option value="">Tous</option>` : ""}${options(list, f[name])}</select></label>`;
  const eras = [...new Set(WORKS.map(w => century(w.year)))].sort((a, b) => a - b);
  const themes = [["", "Toutes les thématiques", "all"], ...Object.entries(CATEGORIES).map(([k, c]) => [k, c.label, k])];

  const html = `<div class="wrap wide">${crumbs(["Livres"])}${pageTitle("Parcourir notre librairie", "Neuf rayons, du premier pas à l'ouvrage de référence")}
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Langue de l'édition">${[["", "Tous"], ["fr", "Livres en français"], ["ar", "Livres en arabe"]].map(([v, l]) => `<button data-lang="${v}">${l}</button>`).join("")}</div>
      <input type="search" id="q" value="${esc(f.q)}" placeholder="Titre, auteur, translittération…" aria-label="Rechercher dans le catalogue" maxlength="80" autocomplete="off">
    </div>
    <div class="shop">
      <aside class="themes"><h2>Thématiques</h2>${themes.map(([k, l, i]) => `<button data-cat="${k}">${icon(ICONS[i])}${l}</button>`).join("")}
        <form id="more" onsubmit="return false">
          ${select("author", "Auteur", [...AUTHORS].sort((a, b) => a.name.localeCompare(b.name, "fr")).map(a => [a.id, a.name]))}
          ${select("era", "Siècle", eras.map(n => [String(n), roman(n) + "e siècle"]))}
          ${select("sort", "Trier par", [["edito","Sélection éditoriale"],["title","Titre"],["author","Auteur"],["date","Date de rédaction"]], false)}
        </form></aside>
      <div><p class="resline"><span id="count" role="status"></span> <button id="reset" class="link">Réinitialiser les filtres</button></p><div id="results" class="grid"></div><p class="more"><button type="button" class="btn light" id="show-more">Voir plus</button></p></div>
    </div></div>`;

  return ["Livres", html, () => {
    const PAGE = 24;
    let found = [];
    const more = () => { const left = found.length - $$("#results .card").length; $("#show-more").hidden = left <= 0; $("#show-more").textContent = `Voir plus (${left} restant${left > 1 ? "s" : ""})`; };
    function render() {
      const terms = normalize(f.q).split(" ").filter(Boolean);
      found = WORKS.filter(w =>
        terms.every(t => haystacks.get(w.id).includes(t)) &&
        (!f.lang || editionsOf(w.id).some(e => e.lang === f.lang)) &&
        (!f.cat || w.cat === f.cat) && (!f.author || w.authorId === f.author) &&
        (!f.era || century(w.year) === Number(f.era)));
      const edito = w => CONFIG.conseils.includes(w.id) ? 0 : CONFIG.nouveautes.includes(w.id) ? 1 : 2;
      found.sort({ title: (a, b) => a.title.localeCompare(b.title, "fr"),
        author: (a, b) => authorOf(a).name.localeCompare(authorOf(b).name, "fr"),
        date: (a, b) => a.year - b.year }[f.sort] || ((a, b) => edito(a) - edito(b)));
      $("#results").innerHTML = found.length ? found.slice(0, PAGE).map(w => card(w, f.lang || "fr")).join("")
        : `<p class="empty">Aucun ouvrage ne correspond. Essayez une autre orthographe (« Boukhari », « Averroès ») ou réinitialisez les filtres.</p>`;
      FX.reveal($("#results"));
      more();
      $("#count").textContent = `${found.length} ouvrage${found.length > 1 ? "s" : ""}`;
      $("#reset").hidden = !FILTERS.some(k => f[k]);
      $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === f.lang));
      $$("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === f.cat));
      const q = new URLSearchParams(Object.entries(f).filter(([k, v]) => v && !(k === "sort" && v === "edito")));
      history.replaceState(null, "", "#/catalogue" + (q.size ? "?" + q : ""));
    }
    $("#show-more").onclick = () => {
      const shown = $$("#results .card").length;
      $("#results").insertAdjacentHTML("beforeend", found.slice(shown, shown + PAGE).map(w => card(w, f.lang || "fr")).join(""));
      FX.reveal($("#results"));
      more();
      $$("#results .card-link")[shown]?.focus({ preventScroll: true });
    };
    $("#q").oninput = e => { f.q = e.target.value; render(); };
    $("#more").oninput = e => { f[e.target.name] = e.target.value; render(); };
    $$("[data-lang]").forEach(b => b.onclick = () => { f.lang = b.dataset.lang; render(); });
    $$("[data-cat]").forEach(b => b.onclick = () => { f.cat = b.dataset.cat; render(); });
    $("#reset").onclick = () => { FILTERS.forEach(k => f[k] = ""); $("#q").value = ""; $("#more").reset(); $$("#more select").forEach(s => s.value = s.name === "sort" ? f.sort : ""); render(); };
    render();
  }];
}
