"use strict";

const influencedHtml = a => `<ul class="heirs">${BIOS[a.id].influenced.map(([name, how, id]) =>
  `<li>${id ? `<a href="#/savant/${id}">${esc(name)}</a>` : `<strong>${esc(name)}</strong>`}<span>${esc(how)}</span></li>`).join("")}</ul>`;

const RECEIVED = { "a été le maître de": "A été son maître", "a influencé": "L'a influencé", "a influencé (exégèse)": "L'a influencé en exégèse",
  "a influencé (histoire)": "L'a influencé en histoire", "a commenté l'œuvre de": "A commenté son œuvre", "a critiqué des thèses de": "A critiqué certaines de ses thèses" };
const receivedHtml = list => `<ul class="heirs">${list.map(([from, how]) => { const x = authors.get(from); return `<li><a href="#/savant/${from}">${esc(x.name)}</a><span>${esc(RECEIVED[how] || how)}</span><span>${life(x)}</span></li>`; }).join("")}</ul>`;

const points = a => JOURNEYS[a.id] ? JOURNEYS[a.id].map(s => [s[3], s[2]]) : a.places.map(p => [PLACES[p].lon, PLACES[p].lat]);

const nextBooks = (title, ids) => ids.length ? `<div><h3>${title}</h3>${ids.map(id => { const w = works.get(id);
  return `<a class="next-book" href="#/livre/${id}">${Art.binding(w)}<span><strong>${esc(w.title)}</strong><small>${esc(authorOf(w).name)}</small></span></a>`; }).join("")}</div>` : "";

function guideHtml(w, a) {
  const [level, plan, ideas, before, after] = GUIDE[w.id];
  return `<section class="guide">
    ${plan ? `<div class="guide-plan"><h2>Dans ce livre</h2><ol>${plan.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>` : ""}
    <div>${ideas ? `<h2>Trois idées à retenir</h2><ul class="ideas">${ideas.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<h2>Pour le lire</h2>`}
      <p class="level"><span class="dots" aria-hidden="true">${[1, 2, 3].map(i => `<i${i <= level ? ' class="on"' : ""}></i>`).join("")}</span> Niveau : ${LEVELS[level - 1].toLowerCase()}</p></div>
    <div class="reading">${nextBooks("À lire avant", before)}${nextBooks("À lire ensuite", after)}</div></section>`;
}

function linksHtml(a) {
  const [masters, students] = LINKS[a.id] || [[], []];
  if (!masters.length && !students.length) return "";
  const node = ([name, id]) => id ? `<a href="#/savant/${id}">${esc(name)}</a>` : `<span>${esc(name)}</span>`;
  const row = (title, list) => list.length ? `<div class="gen"><h3>${title}</h3><div>${list.map(node).join("")}</div></div>` : "";
  return `<h2>Maîtres et élèves</h2><div class="lineage">${row("Il a étudié auprès de", masters)}<div class="gen self"><div><strong>${esc(a.name)}</strong></div></div>${row("Parmi ses élèves", students)}</div>`;
}

function contemporaries(a) {
  const list = AUTHORS.filter(o => o.id !== a.id && o.born <= a.died && o.died >= a.born).sort((x, y) => x.born - y.born);
  if (!list.length) return "";
  const all = [a, ...list], min = Math.min(...all.map(x => x.born)), span = Math.max(...all.map(x => x.died)) - min;
  const bar = o => `<span class="bar${o === a ? " self" : ""}" style="margin-left:${(o.born - min) / span * 100}%;width:${(o.died - o.born) / span * 100}%"></span>`;
  return `<h2>Ses contemporains</h2><ul class="era">${[a, ...list].map(o => `<li><a href="#/savant/${o.id}">${esc(o.name)}</a><div>${bar(o)}</div><small>${life(o)}</small></li>`).join("")}</ul>`;
}

function book(id, params) {
  const w = works.get(id);
  if (!w) return notFound();
  const a = authorOf(w), list = editionsOf(id), bio = BIOS[a.id];
  const current = list.find(e => e.lang === params.get("lang")) || list[0];
  const related = WORKS.filter(o => o.id !== id && (o.authorId === w.authorId || o.cat === w.cat))
    .sort((x, y) => (y.authorId === w.authorId) - (x.authorId === w.authorId) || Math.abs(x.year - w.year) - Math.abs(y.year - w.year))
    .slice(0, 4);
  const pages = [["De quoi parle ce livre ?", w.summary], ["Contexte de rédaction", w.context], ["Importance de l'œuvre", w.significance], ["L'auteur", a.bio]];
  const specs = () => { const e = editions.get($("#edition")?.value) || current; return [["Auteur", a.name], ["Édition", "Démonstration"], ["Langue", LANG[e.lang]], ["Volumes", w.volumes], ["Rédaction", w.date], ["Catégorie", CATEGORIES[w.cat].label]]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join(""); };
  const part = (key, title, body) => `<section class="part" data-fold="${key}"><h2>${title}</h2>${body}</section>`;

  const html = `<div class="wrap wide">${crumbs([CATEGORIES[w.cat].label, "#/catalogue?cat=" + w.cat], [w.title])}
    <div class="product">
      <div class="gallery"><div class="stage">${book3d(w)}</div>
        <div class="thumbs"><button data-view="cover" aria-label="Couverture">${Art.binding(w)}</button>
          <button data-view="open" aria-label="Ouvrir le livre">${Art.spread(w)}</button>
          <button data-view="map" aria-label="Voir la carte de l'auteur">${Art.miniMap(points(a))}</button></div></div>
      <div class="info">
        <h1>${esc(w.title)}</h1><p class="ar-title" lang="ar" dir="rtl">${w.ar}</p>
        <p><a href="#/savant/${a.id}">${esc(a.name)}</a></p>
        <p class="big-price" id="price">${euro(current.price)} <small>prix fictif</small></p>
        <p class="prose">${esc(w.summary)}</p>
        <span class="rule" aria-hidden="true"></span>
        <h2>À propos de l'auteur</h2><p class="prose">${esc(a.name)} (${life(a)}). ${esc(bio.formation)} <a href="#/savant/${a.id}">Biographie complète</a></p>
        ${part("context", "Contexte historique", `<p>${esc(w.context)}</p><p>${esc(bio.career)}</p>`)}
        ${part("map", "Carte de l'auteur et de ses voyages", travelHtml(a))}
        ${part("influence", "Son influence", `<p>${esc(w.significance)}</p><p>${esc(bio.legacy)}</p><h3>Savants influencés par ${esc(a.name)}</h3>${influencedHtml(a)}`)}
      </div>
      <aside class="buy">
        <div class="box"><label>Édition<select id="edition">${list.map(e => `<option value="${e.id}"${e === current ? " selected" : ""}>${LANG[e.lang]}, ${euro(e.price)}</option>`).join("")}</select></label>
          <button class="btn" id="add">${icon(ICONS.cart)}Ajouter au panier</button>
          <button type="button" class="btn light" data-sheet="${id}">+ Mon étagère / mes notes</button>
          <button class="btn light" id="open">Ouvrir le livre</button></div>
        <div class="box"><h2>Caractéristiques</h2><dl id="specs">${specs()}</dl></div>
        <div class="box">${QUOTE}</div>
      </aside>
    </div>
    <dialog id="reader" aria-label="Lecture de la fiche"><div class="spread">
      <div class="leaf left"><p class="ar-big" lang="ar" dir="rtl">${w.ar}</p><h2>${esc(w.title)}</h2><p>${esc(a.name)}</p>${Art.divider()}</div>
      <div class="leaf right" aria-live="polite"></div></div>
      <div class="reader-bar"><button class="btn small" id="prev">Page précédente</button><span id="pnum"></span><button class="btn small" id="next">Page suivante</button><button class="btn small" id="close">Fermer</button></div></dialog>
    ${guideHtml(w, a)}
    <h2>Ouvrages associés</h2><div class="grid">${related.map(o => card(o, current.lang)).join("")}</div></div>`;

  return [w.title, html, () => {
    const reader = $("#reader"), leaf = $(".leaf.right", reader), mapPart = $('[data-fold="map"]');
    let page = 0, view = null;
    const show = (i, dir) => {
      page = Math.max(0, Math.min(pages.length - 1, i));
      leaf.innerHTML = `<h3>${pages[page][0]}</h3><p>${esc(pages[page][1])}</p>`;
      $("#pnum").textContent = `${page + 1} / ${pages.length}`;
      $("#prev").disabled = page === 0; $("#next").disabled = page === pages.length - 1;
      leaf.classList.remove("turn-next", "turn-prev"); void leaf.offsetWidth; if (dir) leaf.classList.add("turn-" + dir);
    };
    const open = () => { show(0); reader.showModal(); };
    $("#open").onclick = open;
    $("#next").onclick = () => show(page + 1, "next");
    $("#prev").onclick = () => show(page - 1, "prev");
    $("#close").onclick = () => reader.close();
    $("#edition").onchange = e => { $("#price").innerHTML = `${euro(editions.get(e.target.value).price)} <small>prix fictif</small>`; $("#specs").innerHTML = specs(); };
    $("#add").onclick = () => addToCart($("#edition").value, $(".stage"));
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { watch.disconnect(); view = mountTravel(mapPart, a); } }, { rootMargin: "150px" });
    watch.observe(mapPart);
    $('[data-view="cover"]').onclick = () => $(".stage").scrollIntoView({ behavior: "smooth", block: "center" });
    $('[data-view="open"]').onclick = open;
    $('[data-view="map"]').onclick = () => mapPart.scrollIntoView({ behavior: "smooth" });
    return () => { watch.disconnect(); view?.destroy(); };
  }];
}
