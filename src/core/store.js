/* État persistant : panier, favoris, thème. Les données lues sont validées. */
"use strict";

const Store = (() => {
  const KEY = "bayt-al-hikma:v1";
  const MAX_QTY = 99;
  const known = new Set(EDITIONS.map(e => e.id));
  let state = { cart: [], favs: [], paths: [], status: {}, notes: {}, progress: {}, collections: [], ratings: {}, stamps: [], dark: false };
  const isBook = id => WORKS.some(w => w.id === id);
  const object = v => v && typeof v === "object" ? v : {};
  const STATES = ["todo", "doing", "done"];

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (!raw) return;
      // localStorage est modifiable par l'utilisateur : on filtre tout.
      const seen = new Set();
      state.cart = (Array.isArray(raw.cart) ? raw.cart : []).filter(i =>
        i && known.has(i.id) && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= MAX_QTY &&
        !seen.has(i.id) && seen.add(i.id)
      ).map(i => ({ id: i.id, qty: i.qty }));
      state.favs = (Array.isArray(raw.favs) ? raw.favs : []).filter(id => WORKS.some(w => w.id === id));
      state.paths = (Array.isArray(raw.paths) ? raw.paths : []).filter(id => PATHS.some(p => p.id === id));
      state.status = Object.fromEntries(Object.entries(raw.status || {}).filter(([id, v]) => WORKS.some(w => w.id === id) && STATES.includes(v)));
      state.notes = Object.fromEntries(Object.entries(object(raw.notes)).filter(([id, v]) => isBook(id) && typeof v === "string").map(([id, v]) => [id, v.slice(0, 2000)]));
      state.progress = Object.fromEntries(Object.entries(object(raw.progress)).filter(([id, v]) => isBook(id) && Number.isInteger(v) && v >= 0 && v <= 100));
      state.collections = (Array.isArray(raw.collections) ? raw.collections : []).filter(c => c && /^c\d+$/.test(c.id) && typeof c.name === "string" && Array.isArray(c.books))
        .slice(0, 20).map(c => ({ id: c.id, name: c.name.slice(0, 40), books: [...new Set(c.books)].filter(isBook) }));
      state.ratings = Object.fromEntries(Object.entries(object(raw.ratings)).filter(([id, v]) => isBook(id) && Number.isInteger(v) && v >= 1 && v <= 5));
      state.stamps = (Array.isArray(raw.stamps) ? raw.stamps : []).filter(id => typeof id === "string" && Object.hasOwn(PLACES, id));
      state.dark = raw.dark === true;
    } catch { /* stockage indisponible ou corrompu : on repart à vide */ }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* mode privé */ }
  }
  load();

  return {
    get cart() { return state.cart; },
    get dark() { return state.dark; },
    count: () => state.cart.reduce((n, i) => n + i.qty, 0),
    setQty(id, qty) {
      if (!known.has(id)) return;
      const q = Math.max(0, Math.min(MAX_QTY, Math.floor(qty) || 0));
      const item = state.cart.find(i => i.id === id);
      if (q === 0) state.cart = state.cart.filter(i => i.id !== id);
      else if (item) item.qty = q;
      else state.cart.push({ id, qty: q });
      save();
    },
    add(id) { this.setQty(id, (state.cart.find(i => i.id === id)?.qty || 0) + 1); },
    clear() { state.cart = []; save(); },
    isFav: id => state.favs.includes(id),
    toggleFav(id) {
      state.favs = state.favs.includes(id) ? state.favs.filter(f => f !== id) : [...state.favs, id];
      save();
    },
    isSaved: id => state.paths.includes(id),
    togglePath(id) {
      state.paths = state.paths.includes(id) ? state.paths.filter(p => p !== id) : [...state.paths, id];
      save();
    },
    status: id => state.status[id] || "",
    /* Un second clic sur le même état l'efface. */
    setStatus(id, value) {
      if (!STATES.includes(value)) return;
      if (state.status[id] === value) delete state.status[id]; else state.status[id] = value;
      save();
    },
    note: id => state.notes[id] || "",
    setNote(id, text) {
      if (!isBook(id)) return;
      if (text.trim()) state.notes[id] = text.slice(0, 2000); else delete state.notes[id];
      save();
    },
    progress: id => state.progress[id] || 0,
    setProgress(id, value) {
      if (!isBook(id)) return;
      state.progress[id] = Math.max(0, Math.min(100, Math.round(Number(value)) || 0));
      save();
    },
    get collections() { return state.collections; },
    addCollection(name) {
      const clean = String(name).trim().slice(0, 40);
      if (!clean || state.collections.length >= 20 || state.collections.some(c => c.name.toLowerCase() === clean.toLowerCase())) return null;
      const id = "c" + (Math.max(0, ...state.collections.map(c => Number(c.id.slice(1)))) + 1);
      state.collections.push({ id, name: clean, books: [] });
      save();
      return id;
    },
    removeCollection(id) { state.collections = state.collections.filter(c => c.id !== id); save(); },
    setInCollection(id, book, on) {
      const c = state.collections.find(x => x.id === id);
      if (!c || !isBook(book)) return;
      c.books = c.books.filter(b => b !== book);
      if (on) c.books.push(book);
      save();
    },
    rating: id => state.ratings[id] || 0,
    /* Cliquer sur la même note l'efface. */
    setRating(id, n) {
      if (!isBook(id) || !Number.isInteger(n) || n < 1 || n > 5) return;
      if (state.ratings[id] === n) delete state.ratings[id]; else state.ratings[id] = n;
      save();
    },
    removeFromShelf(id) {
      state.favs = state.favs.filter(f => f !== id);
      for (const map of [state.status, state.notes, state.progress, state.ratings]) delete map[id];
      state.collections.forEach(c => c.books = c.books.filter(b => b !== id));
      save();
    },
    hasStamp: id => state.stamps.includes(id),
    addStamp(id) { if (Object.hasOwn(PLACES, id) && !state.stamps.includes(id)) { state.stamps.push(id); save(); } },
    toggleDark() { state.dark = !state.dark; save(); }
  };
})();
