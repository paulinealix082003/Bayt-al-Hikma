"use strict";

const scholarsOf = id => AUTHORS.filter(a => a.places.includes(id)).sort((a, b) => a.born - b.born);

function passport() {
  const n = CITIES.filter(c => Store.hasStamp(c.id)).length;
  return `<section class="passport"><div><h2>Mon passeport de voyageur</h2><p>Réussissez le quiz d'une ville pour obtenir son tampon. ${n} sur ${CITIES.length}.</p></div>
    <ul>${CITIES.map(c => `<li><a href="#/cites/${c.id}" class="${Store.hasStamp(c.id) ? "got" : ""}">${PLACES[c.id].name}<small>${Store.hasStamp(c.id) ? "✓ tamponné" : "à explorer"}</small></a></li>`).join("")}</ul></section>`;
}

function cities(id) {
  if (!id) return ["Les Cités du savoir", `<div class="wrap">${crumbs(["Les Cités du savoir"])}<h1>Les Cités du savoir</h1>
    <p class="lead">Voyagez dans huit villes où l'on a copié, enseigné, débattu et transmis.</p>
    ${passport()}
    <div class="cities-grid">${CITIES.map(c => `<a class="city reveal" href="#/cites/${c.id}">${CityArt(c, "-card")}<div class="city-label"><h2>${PLACES[c.id].name}</h2><p>${c.tagline}</p><small>${c.period}</small></div></a>`).join("")}</div></div>`];

  const i = CITIES.findIndex(x => x.id === id);
  if (i < 0) return notFound();
  const c = CITIES[i], p = PLACES[c.id], people = scholarsOf(c.id), ids = new Set(people.map(a => a.id));
  const books = WORKS.filter(w => ids.has(w.authorId)).slice(0, 8);
  const prev = CITIES[(i + CITIES.length - 1) % CITIES.length], next = CITIES[(i + 1) % CITIES.length];
  const html = `<div class="city-hero">${CityArt(c)}<div class="wrap"><h1>${p.name}</h1><p>${c.tagline}</p></div></div>
    <div class="wrap">${crumbs(["Les Cités du savoir", "#/cites"], [p.name])}
    <dl class="facts-row"><div><dt>Aujourd'hui</dt><dd>${p.now}</dd></div><div><dt>Âge d'or</dt><dd>${c.period}</dd></div><div><dt>À voir</dt><dd>${c.landmark}</dd></div></dl>
    <h2>Pourquoi ce lieu compte</h2><p class="lead">${c.why}</p>${c.text.map(t => `<p class="prose">${t}</p>`).join("")}
    <h2>Remontez le temps</h2><div class="time"><div class="dates">${c.timeline.map(([d], k) => `<button type="button" data-time="${k}" aria-pressed="${k === 0}">${d}</button>`).join("")}</div><p id="event" aria-live="polite">${c.timeline[0][1]}</p></div>
    <h2>Le saviez-vous ?</h2><div class="flips">${c.facts.map(([front, back]) => `<button type="button" class="flip" aria-pressed="false"><span class="front"><strong>${front}</strong><small>Retourner</small></span><span class="back">${back}</span></button>`).join("")}</div>
    <h2>Testez-vous</h2><div class="game">${c.quiz.map(([q, options], k) => `<fieldset data-q="${k}"><legend>${q}</legend><div class="states">${options.map((o, n) => `<button type="button" data-answer="${n}">${o}</button>`).join("")}</div><p class="verdict" aria-live="polite"></p></fieldset>`).join("")}<p class="score" aria-live="polite">${Store.hasStamp(c.id) ? "✓ Tampon déjà obtenu pour cette ville." : "Trois bonnes réponses donnent le tampon."}</p></div>
    <h2>Les savants liés à ${p.name}</h2><div class="writers">${people.map(a => `<a href="#/savant/${a.id}"><strong>${esc(a.name)}</strong><small>${life(a)}</small></a>`).join("")}</div>
    <h2>Leurs livres au catalogue</h2><div class="grid">${books.map(w => card(w, "fr")).join("")}</div>
    <nav class="city-nav" aria-label="Autres villes"><a class="btn light" href="#/cites/${prev.id}">← ${PLACES[prev.id].name}</a><a class="btn light" href="#/atlas">Voir sur l'Atlas</a><a class="btn light" href="#/cites/${next.id}">${PLACES[next.id].name} →</a></nav></div>`;

  return [p.name, html, () => {
    const answers = [];
    $(".dates").onclick = e => {
      const b = e.target.closest("[data-time]");
      if (!b) return;
      $$("[data-time]").forEach(x => x.setAttribute("aria-pressed", x === b));
      $("#event").textContent = c.timeline[b.dataset.time][1];
    };
    $$(".flip").forEach(b => b.onclick = () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));
    $(".game").onclick = e => {
      const b = e.target.closest("[data-answer]");
      if (!b) return;
      const set = b.closest("fieldset"), k = Number(set.dataset.q), [, , good, why] = c.quiz[k], n = Number(b.dataset.answer);
      if (answers[k] !== undefined) return;
      answers[k] = n === good;
      $$("[data-answer]", set).forEach(x => { x.disabled = true; if (Number(x.dataset.answer) === good) x.classList.add("good"); });
      if (n !== good) b.classList.add("bad");
      $(".verdict", set).textContent = `${n === good ? "Bravo !" : "Pas tout à fait."} ${why}`;
      if (answers.filter(v => v !== undefined).length < c.quiz.length) return;
      const score = answers.filter(Boolean).length;
      if (score === c.quiz.length) Store.addStamp(c.id);
      $(".score").innerHTML = score === c.quiz.length ? `✓ 3 sur 3 : tampon de ${p.name} ajouté à votre <a href="#/cites">passeport</a>.`
        : `${score} sur ${c.quiz.length}. <button type="button" class="link" id="retry">Rejouer</button>`;
      const retry = $("#retry");
      if (retry) retry.onclick = () => route(true);
    };
  }];
}
