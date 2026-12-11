"use strict";

/* --- Questionnaire --- */
const STEPS = [
  { key: "t", title: "Qu'avez-vous envie de découvrir aujourd'hui ?", options: THEMES },
  { key: "k", title: "Quel type de lecture recherchez-vous ?", options: KINDS },
  { key: "p", title: "Quelle période vous intéresse ?", options: PERIODS },
  { key: "a", title: "Avez-vous un auteur en tête ?", options: { oui: "Oui, je souhaite découvrir un auteur en particulier.", non: "Non, je suis ouvert aux découvertes." } }
];

function finder(_, params) {
  const get = k => { const v = params.get(k); return v && Object.hasOwn(STEPS.find(s => s.key === k).options, v) ? v : ""; };
  const answers = { t: get("t"), k: get("k"), p: get("p"), a: authors.has(params.get("a")) ? params.get("a") : "" };

  if (answers.t && answers.k && answers.p) {
    const picks = recommend(answers);
    const labels = ["Pour commencer", "Pour approfondir", "Hors des sentiers battus"];
    return ["Vos recommandations", `<div class="wrap">${crumbs(["Je ne sais pas quoi lire", "#/trouver"], ["Résultats"])}<h1>Trois lectures pour vous</h1>
      <div class="suggestions">${picks.map((w, i) => suggestion(w, labels[i], reasonFor(w, answers, i))).join("")}</div>
      <p class="again"><a class="btn light" href="#/trouver">Recommencer le questionnaire</a></p></div>`];
  }

  const html = `<div class="wrap quiz">${crumbs(["Je ne sais pas quoi lire"])}${pageTitle("Trouver ma prochaine lecture", "Quatre questions pour choisir")}
    <div class="bar" role="progressbar" aria-label="Progression" aria-valuemin="1" aria-valuemax="${STEPS.length}"><i></i></div>
    <form id="quiz"></form></div>`;

  return ["Trouver ma prochaine lecture", html, () => {
    const picked = {};
    let step = 0, author = "";
    const form = $("#quiz");
    function render(focus) {
      const s = STEPS[step], last = step === STEPS.length - 1;
      const bar = $(".bar");
      bar.setAttribute("aria-valuenow", step + 1);
      bar.firstElementChild.style.width = `${(step + 1) / STEPS.length * 100}%`;
      form.innerHTML = `<fieldset><legend tabindex="-1"><small>Question ${step + 1} sur ${STEPS.length}${last ? " (facultative)" : ""}</small>${s.title}</legend>
        ${Object.entries(s.options).map(([v, label]) => `<label class="choice"><input type="radio" name="${s.key}" value="${v}"${picked[s.key] === v ? " checked" : ""}><span>${label}</span></label>`).join("")}
        ${last ? `<label class="who"${picked.a === "oui" ? "" : " hidden"}>Auteur<select name="who"><option value="">Choisir dans le catalogue</option>${[...AUTHORS].sort((a, b) => a.name.localeCompare(b.name, "fr")).map(a => `<option value="${a.id}"${author === a.id ? " selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label>` : ""}</fieldset>
        <div class="quiz-nav"><button type="button" class="btn light" id="back"${step ? "" : " disabled"}>Précédent</button>
        <button type="submit" class="btn" id="next">${last ? "Voir mes recommandations" : "Suivant"}</button></div>`;
      check();
      $("#back").onclick = () => { step--; render(true); };
      if (focus) $("legend", form).focus();
    }
    const check = () => { $("#next").disabled = step < 3 && !picked[STEPS[step].key]; };
    form.onchange = e => {
      if (e.target.name === "who") { author = e.target.value; return; }
      picked[e.target.name] = e.target.value;
      if (e.target.name === "a") $(".who").hidden = picked.a !== "oui";
      check();
    };
    form.onsubmit = e => {
      e.preventDefault();
      if (step < STEPS.length - 1) { step++; render(true); return; }
      const q = new URLSearchParams({ t: picked.t, k: picked.k, p: picked.p });
      if (picked.a === "oui" && author) q.set("a", author);
      location.hash = "#/trouver?" + q;
    };
    render(false);
  }];
}

/* --- Surprenez-moi --- */
let lastSurprise = "";
function surprise() {
  const pool = WORKS.filter(w => w.id !== lastSurprise);
  const w = pool[Math.floor(Math.random() * pool.length)];
  lastSurprise = w.id;
  return ["Surprenez-moi", `<div class="wrap">${crumbs(["Surprenez-moi"])}<h1>Et si vous lisiez ceci ?</h1>
    <div class="suggestions single">${suggestion(w, "", "")}</div>
    <p class="again"><button type="button" class="btn gold" id="again">Tenter une autre découverte</button></p></div>`,
  () => { $("#again").onclick = () => route(true); }];
}
