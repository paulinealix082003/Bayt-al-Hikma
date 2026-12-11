"use strict";

function about() {
  const count = [[WORKS.length, "livres"], [AUTHORS.length, "savants"], [CITIES.length, "cités à explorer"], [PATHS.length, "parcours de lecture"]];
  const html = `<div class="wrap about">${crumbs(["À propos"])}${pageTitle("À propos", "Une librairie, un héritage, une quête de savoir")}
    <p class="lead">Bayt al-Hikma invite à découvrir le patrimoine intellectuel des civilisations musulmanes par ses livres, ses savants et ses villes.</p>
    <p class="notice"><strong>Site fictif</strong>, réalisé comme projet d'apprentissage pour un portfolio de BTS SIO. Rien n'est vendu.</p>
    <ul class="figures">${count.map(([n, label]) => `<li><b>${n}</b><span>${label}</span></li>`).join("")}</ul>
    <h2>Que voulez-vous faire ?</h2>
    <div class="portals">${DOORS.map(([href, title, text, cat]) => `<a class="reveal" href="${href}" style="--c:${CATEGORIES[cat].color}"><strong>${title}</strong><span>${text}</span></a>`).join("")}</div>
    <h2>Pourquoi ce nom ?</h2>
    <div class="time"><div class="dates">${NAME_STORY.map(([d], i) => `<button type="button" data-time="${i}" aria-pressed="${i === 0}">${d}</button>`).join("")}</div><p id="event" aria-live="polite">${NAME_STORY[0][1]}</p></div>
    <h2>Sous le capot</h2>
    <div class="flips">${HOOD.map(([front, back]) => `<button type="button" class="flip" aria-pressed="false"><span class="front"><strong>${front}</strong><small>Retourner</small></span><span class="back">${back}</span></button>`).join("")}</div>
    <h2>Quelques mots à connaître</h2>
    <dl class="words">${Object.entries(GLOSSARY).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <h2>Ce qu'il faut savoir</h2>
    <p class="prose">Les prix, les éditions et les couvertures sont inventés. Les dates, biographies et attributions ont été relues et quelques points recoupés en ligne ; aucun spécialiste ne les a validées.</p>
    <p class="muted small">Polices Cormorant Garamond, Inter et Amiri (licence SIL OFL). Côtes : Natural Earth (domaine public). Globe : d3-geo (licence ISC). Scène d'accueil, textures, reliures et illustrations : créations générées pour ce projet.</p></div>`;

  return ["À propos", html, () => {
    $(".dates").onclick = e => {
      const b = e.target.closest("[data-time]");
      if (!b) return;
      $$("[data-time]").forEach(x => x.setAttribute("aria-pressed", x === b));
      $("#event").textContent = NAME_STORY[b.dataset.time][1];
    };
    $$(".flip").forEach(b => b.onclick = () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));
  }];
}
