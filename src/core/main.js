"use strict";

/* --- Interactions globales --- */
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
}
function updateCount() {
  const n = Store.count(), el = $("#cart-count");
  el.textContent = n;
  el.parentElement.setAttribute("aria-label", `Mon panier, ${n} article${n > 1 ? "s" : ""}`);
}
function addToCart(id, from) {
  Store.add(id); updateCount();
  FX.fly(from, $(".cart"));
  const link = $(".cart");
  link.classList.remove("bump"); void link.offsetWidth; link.classList.add("bump");
  toast(`« ${works.get(editions.get(id).workId).title} » ajouté au panier`);
}

document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) addToCart(add.dataset.add, add.closest(".card, .duo"));
  const q = e.target.closest("[data-qty]");
  if (q) {
    const id = q.dataset.qty, cur = Store.cart.find(i => i.id === id)?.qty || 0;
    Store.setQty(id, q.dataset.d === "remove" ? 0 : cur + Number(q.dataset.d));
    updateCount();
    route(true);
    toast("Quantité mise à jour");
  }
  $$("details.menu[open]").forEach(m => { if (!m.contains(e.target) || e.target.closest("a")) m.open = false; });
});

const routes = { "": home, catalogue: (_, p) => catalogue(p), parcours: paths, livre: bookWithShelf, cites: cities, savants: scholars, savant: scholar,
  atlas, constellation, chronologie: chronology, panier: cart, trouver: finder, surprise, etagere: shelf, commande: order, favoris: shelf, "a-propos": about };

let cleanup = null;
function route(keepScroll) {
  cleanup?.(); cleanup = null;
  const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
  const [name, id] = path.split("/");
  const view = Object.hasOwn(routes, name) ? routes[name] : notFound;
  const [title, html, init] = view(id, new URLSearchParams(query));
  $("#main").innerHTML = html;
  document.title = `${title} | ${CONFIG.nom}`;
  const done = init?.();
  cleanup = typeof done === "function" ? done : null;
  FX.reveal($("#main"));
  $$("body > header nav a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#/" + name));
  if (keepScroll !== true) { scrollTo(0, 0); FX.turn(); }
}

$(".logo-mark").innerHTML = Art.logo();
$(".logo-mark + span").firstChild.textContent = CONFIG.nom;
$(".logo small").textContent = CONFIG.sousTitre;
$("#books-menu").innerHTML = `<a href="#/catalogue">Tous les livres</a>` + Object.entries(CATEGORIES).map(([k, c]) => `<a href="#/catalogue?cat=${k}">${c.label}</a>`).join("");
$("#theme").onclick = () => { Store.toggleDark(); document.documentElement.classList.toggle("dark", Store.dark); };
$("#search").onsubmit = e => {
  e.preventDefault();
  location.hash = "#/catalogue?" + new URLSearchParams({ q: e.target.elements.q.value });
};
const header = $("body > header"), burger = $("#burger");
const setMenu = open => { header.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.onclick = () => setMenu(!header.classList.contains("open"));
header.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
header.addEventListener("keydown", e => { if (e.key === "Escape") { setMenu(false); burger.focus(); } });
addEventListener("hashchange", () => setMenu(false));
$(".skip").onclick = e => { e.preventDefault(); $("#main").focus(); };
document.documentElement.classList.toggle("dark", Store.dark);
addEventListener("hashchange", () => route());
updateCount();
route();
