/* Mon étagère : un seul panneau pour ranger, noter et commenter un livre, ouvert depuis n'importe où.
   Tout reste dans le navigateur (localStorage), sans compte. */
"use strict";

const stars = n => n ? `<span class="stars-read" role="img" aria-label="${n} sur 5">${"★".repeat(n)}<i>${"★".repeat(5 - n)}</i></span>` : "";
const onShelf = id => Store.isFav(id) || Store.status(id) || Store.note(id) || Store.rating(id) || Store.collections.some(c => c.books.includes(id));

/* --- Le panneau --- */
const sheet = document.createElement("dialog");
sheet.id = "sheet";
sheet.setAttribute("aria-labelledby", "sheet-title");
document.body.append(sheet);
let sheetBook = null;

function drawSheet() {
  const w = sheetBook, id = w.id;
  sheet.innerHTML = `<div class="sheet-head"><div class="thumb">${Art.binding(w)}</div><div><h2 id="sheet-title">${esc(w.title)}</h2><p class="muted">${esc(authorOf(w).name)}</p></div>
      <button type="button" class="close" data-close aria-label="Fermer">✕</button></div>
    <h3>Où en êtes-vous ?</h3>
    <div class="states">${Object.entries(STATUSES).map(([k, l]) => `<button type="button" data-status="${k}" aria-pressed="${Store.status(id) === k}">${l}</button>`).join("")}
      <button type="button" data-heart aria-pressed="${Store.isFav(id)}">♥ Favori</button></div>
    ${Store.status(id) === "doing" ? `<label class="progress">Progression <output>${Store.progress(id)} %</output><input type="range" min="0" max="100" step="5" value="${Store.progress(id)}" data-progress></label>` : ""}
    <h3>Ce que j'en ai pensé</h3>
    <div class="rate" role="group" aria-label="Ma note sur 5">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-rate="${n}" aria-label="${n} sur 5" aria-pressed="${Store.rating(id) >= n}">★</button>`).join("")}</div>
    <textarea maxlength="2000" rows="4" data-note aria-label="Mes notes sur ce livre" placeholder="Mon avis, ce que j'ai retenu, un passage à relire…">${esc(Store.note(id))}</textarea>
    <p class="muted small">Enregistré au fur et à mesure dans ce navigateur, sans chiffrement : rien de sensible.</p>
    <h3>Mes collections</h3>
    ${Store.collections.length ? `<div class="checks">${Store.collections.map(c => `<label><input type="checkbox" data-in="${c.id}"${c.books.includes(id) ? " checked" : ""}> ${esc(c.name)}</label>`).join("")}</div>` : ""}
    <form class="new-list"><input name="name" maxlength="40" placeholder="Nouvelle collection" aria-label="Nom de la nouvelle collection" required><button class="btn light small">Créer et ajouter</button></form>
    <div class="sheet-foot">${onShelf(id) ? `<button type="button" class="link" data-remove>Retirer de mon étagère</button>` : "<span></span>"}<button type="button" class="btn" data-close>Terminé</button></div>`;
}

function openSheet(id) {
  sheetBook = works.get(id);
  if (!sheetBook) return;
  drawSheet();
  sheet.showModal();
}
/* Redessine sans perdre la position ni le focus. */
function redraw(selector) {
  const top = sheet.scrollTop;
  drawSheet();
  sheet.scrollTop = top;
  if (selector) $(selector, sheet)?.focus({ preventScroll: true });
}

sheet.addEventListener("click", e => {
  if (e.target === sheet || e.target.closest("[data-close]")) return sheet.close();
  const b = e.target.closest("button");
  if (!b) return;
  const id = sheetBook.id, d = b.dataset;
  if (d.status) { Store.setStatus(id, d.status); redraw(`[data-status="${d.status}"]`); }
  else if ("heart" in d) { Store.toggleFav(id); redraw("[data-heart]"); }
  else if (d.rate) { Store.setRating(id, Number(d.rate)); redraw(`[data-rate="${d.rate}"]`); }
  else if ("remove" in d) { Store.removeFromShelf(id); sheet.close(); toast("Retiré de votre étagère"); }
});
sheet.addEventListener("input", e => {
  if ("note" in e.target.dataset) Store.setNote(sheetBook.id, e.target.value);
  if ("progress" in e.target.dataset) { Store.setProgress(sheetBook.id, e.target.value); $(".progress output", sheet).textContent = `${Store.progress(sheetBook.id)} %`; }
});
sheet.addEventListener("change", e => { if (e.target.dataset.in) Store.setInCollection(e.target.dataset.in, sheetBook.id, e.target.checked); });
sheet.addEventListener("submit", e => {
  e.preventDefault();
  const list = Store.addCollection(e.target.elements.name.value);
  if (!list) return toast("Nom vide, déjà pris, ou 20 collections atteintes");
  Store.setInCollection(list, sheetBook.id, true);
  redraw();
});
/* Les pages qui affichent ces données se mettent à jour à la fermeture. */
sheet.addEventListener("close", () => { if (/^#\/(etagere|favoris|livre)/.test(location.hash)) route(true); });
addEventListener("hashchange", () => sheet.open && sheet.close());
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sheet]");
  if (b) openSheet(b.dataset.sheet);
});

/* --- Résumé sur la fiche d'un livre --- */
function bookWithShelf(id, params) {
  const [title, html, init] = book(id, params);
  const w = works.get(id);
  if (!w) return [title, html, init];
  const note = Store.note(id);
  return [title, html + `<div class="wrap"><section class="tracking"><h2>Mes notes sur ce livre</h2>
    ${stars(Store.rating(id))}${note ? `<p class="mine">${esc(note)}</p>` : `<p class="muted">Rien pour l'instant. Qu'en avez-vous pensé ?</p>`}
    <button type="button" class="btn" data-sheet="${id}">${note || Store.rating(id) ? "Modifier" : "Écrire une note"}</button></section></div>`, init];
}

/* --- Page « Mon étagère » --- */
let shelfView = "all";
function shelf() {
  const html = `<div class="wrap">${crumbs(["Mon étagère"])}${pageTitle("Mon étagère", "Vos lectures et vos notes, dans ce navigateur")}
    <div class="adder"><label for="add-book">Ajouter un livre</label>
      <input type="search" id="add-book" maxlength="80" autocomplete="off" placeholder="Tapez un titre ou un auteur…"><ul id="found"></ul></div>
    <div id="shelf"></div></div>`;
  return ["Mon étagère", html, () => {
    const box = $("#shelf");
    let armed = false;
    $("#add-book").oninput = e => {
      const terms = normalize(e.target.value).split(" ").filter(Boolean);
      const hits = terms.length ? WORKS.filter(w => terms.every(t => haystacks.get(w.id).includes(t))).slice(0, 6) : [];
      $("#found").innerHTML = hits.map(w => `<li><button type="button" data-sheet="${w.id}"><span><strong>${esc(w.title)}</strong><small>${esc(authorOf(w).name)}</small></span><b>${onShelf(w.id) ? "Modifier" : "Ajouter"}</b></button></li>`).join("")
        || (terms.length ? `<li class="muted">Aucun livre trouvé.</li>` : "");
    };
    function draw() {
      const lists = Store.collections;
      const mine = WORKS.filter(w => onShelf(w.id));
      const current = lists.find(c => c.id === shelfView);
      const filters = { all: ["Tout", () => true], todo: ["À lire", w => Store.status(w.id) === "todo"], doing: ["En cours", w => Store.status(w.id) === "doing"],
        done: ["Lus", w => Store.status(w.id) === "done"], fav: ["Favoris", w => Store.isFav(w.id)], notes: ["Avec mes notes", w => Store.note(w.id) || Store.rating(w.id)] };
      if (!current && !filters[shelfView]) shelfView = "all";
      const shown = current ? mine.filter(w => current.books.includes(w.id)) : mine.filter(filters[shelfView][1]);
      const done = mine.filter(w => Store.status(w.id) === "done").length;
      const tab = (key, label, n) => `<button type="button" data-view="${key}" aria-pressed="${shelfView === key}">${esc(label)} <small>${n}</small></button>`;

      if (!mine.length) {
        box.innerHTML = `<p class="empty">Votre étagère est vide. Cherchez un titre ci-dessus, ou touchez le marque-page sur un livre. <a href="#/catalogue">Parcourir les livres</a></p>
          <h2>Pour commencer</h2><ul class="shelf-grid">${CONFIG.conseils.map(id => { const w = works.get(id); return `<li><a class="cover" href="#/livre/${id}" aria-label="${esc(w.title)}">${book3d(w)}</a><div><h3>${esc(w.title)}</h3><p class="muted">${esc(authorOf(w).name)}</p><button type="button" class="btn small" data-quick="${id}">Ajouter à « À lire »</button></div></li>`; }).join("")}</ul>`;
        return;
      }
      box.innerHTML = `
        <div class="meter"><div class="bar"><i style="width:${done / mine.length * 100}%"></i></div><span>${done} lu${done > 1 ? "s" : ""} sur ${mine.length}</span></div>
        <div class="states filters">${Object.entries(filters).map(([k, [label, test]]) => tab(k, label, mine.filter(test).length)).join("")}${lists.map(c => tab(c.id, c.name, c.books.length)).join("")}</div>
        ${current ? `<button type="button" class="link" id="drop">${armed ? "Confirmer la suppression" : "Supprimer cette collection"}</button>` : ""}
        ${shown.length ? Object.entries(CATEGORIES).map(([key, c]) => {
          const group = shown.filter(w => w.cat === key);
          return group.length ? `<h2>${c.label}</h2><ul class="shelf-grid">${group.map(w => {
            const state = Store.status(w.id), note = Store.note(w.id);
            return `<li><a class="cover" href="#/livre/${w.id}" aria-label="${esc(w.title)}">${book3d(w)}</a><div>
              <h3><a href="#/livre/${w.id}">${esc(w.title)}</a></h3><p class="muted">${esc(authorOf(w).name)}</p>
              <p>${state ? `<span class="badge">${STATUSES[state]}${state === "doing" ? ` · ${Store.progress(w.id)} %` : ""}</span>` : ""}${Store.isFav(w.id) ? ` <span class="badge">♥ Favori</span>` : ""} ${stars(Store.rating(w.id))}</p>
              ${note ? `<p class="mine">${esc(note.length > 140 ? note.slice(0, 140) + "…" : note)}</p>` : ""}
              <button type="button" class="btn light small" data-sheet="${w.id}">${note ? "Modifier" : "Noter ce livre"}</button></div></li>`;
          }).join("")}</ul>` : "";
        }).join("") : `<p class="empty">Aucun livre dans cette vue.</p>`}`;
    }
    box.onclick = e => {
      const quick = e.target.closest("[data-quick]");
      if (quick) { Store.setStatus(quick.dataset.quick, "todo"); toast("Ajouté à « À lire »"); draw(); return; }
      const view = e.target.closest("[data-view]");
      if (view) { shelfView = view.dataset.view; armed = false; draw(); }
      else if (e.target.id === "drop") {
        if (armed) { Store.removeCollection(shelfView); shelfView = "all"; }
        armed = !armed; draw();
      }
    };
    draw();
  }];
}
