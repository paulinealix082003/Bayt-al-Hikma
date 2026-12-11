/* Illustrations originales générées en SVG : reliures dorées par thème, double page, mini carte, folio. */
"use strict";

const Art = (() => {
  const TAU = Math.PI * 2;
  const pt = (cx, cy, r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  const star = (cx, cy, r, n, inner = .6, rot = -Math.PI / 2) =>
    Array.from({ length: n * 2 }, (_, i) => pt(cx, cy, i % 2 ? r * inner : r, rot + i * Math.PI / n)).join(" ");
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

  const LEATHER = {
    croyance: ["#22503f", "#0d241d"], qayyim: ["#56702f", "#222f12"], coran: ["#17707a", "#07292e"],
    hadith: ["#8a6030", "#3c270f"], fiqh: ["#4a3b31", "#1a1310"], histoire: ["#8a3542", "#3d1319"],
    lettres: ["#703566", "#2a1026"], sciences: ["#2a4a7c", "#0e1c36"], societe: ["#a45a28", "#45220c"]
  };

  function rosette(cx, cy, r, n, seed) {
    let s = `<polygon points="${star(cx, cy, r, n, .78)}"/><circle cx="${cx}" cy="${cy}" r="${r * .7}"/>`;
    const step = 2 + (seed % 3);
    for (let i = 0; i < n; i++) {
      const a = i * TAU / n;
      s += `<path d="M${pt(cx, cy, r * .68, a)}L${pt(cx, cy, r * .68, a + step * TAU / n)}"/>`;
      s += `<circle cx="${pt(cx, cy, r * .86, a + Math.PI / n).split(",").join('" cy="')}" r="${r * .035}"/>`;
    }
    return s + `<polygon points="${star(cx, cy, r * .3, n, .55)}"/>`;
  }

  /* Reliure : cuir, filets dorés, arc brisé, titre arabe, titre français et rosace. */
  function wrap(text, max) {
    const lines = [""];
    text.split(" ").forEach(word => {
      const line = lines[lines.length - 1];
      if (line && (line + " " + word).length > max) lines.push(word);
      else lines[lines.length - 1] = line ? line + " " + word : word;
    });
    return lines.slice(0, 3);
  }
  /* Une composition par collection. [y du titre arabe, y du titre français, centre et rayon du motif] */
  const LAYOUT = {
    croyance: { ar: 58, la: 250 }, qayyim: { ar: 56, la: 250 }, coran: { ar: 56, la: 250 }, hadith: { ar: 56, la: 250 },
    fiqh: { ar: 54, la: 250 }, histoire: { ar: 62, la: 238 }, lettres: { ar: 100, la: 148 }, sciences: { ar: 52, la: 250 }, societe: { ar: 58, la: 250 }
  };
  const poly = (cx, cy, r, n, rot = 0) => Array.from({ length: n }, (_, i) => {
    const a = rot + i * 2 * Math.PI / n;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  const cartouche = (y, h, fill) => `<path d="M42 ${y}H158L176 ${y + h / 2}L158 ${y + h}H42L24 ${y + h / 2}Z" fill="${fill}" fill-opacity=".75" stroke-width="1.6"/>`;
  const MOTIFS = {
    /* Shamsa : médaillon solaire central et ses pendentifs, tradition des reliures de manuscrits. */
    coran(seed, dark, titled) {
      const cy = titled ? 152 : 164, r = titled ? 50 : 60;
      const lobes = Array.from({ length: 16 }, (_, i) => {
        const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8, p = t => `${(100 + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
        return `${i ? "" : "M" + p(a)}A${(r * .22).toFixed(1)} ${(r * .22).toFixed(1)} 0 0 1 ${p(b)}`;
      }).join("") + "Z";
      const drop = (y, d) => `<path d="M100 ${y}c10 ${6 * d} 10 ${16 * d} 0 ${24 * d}c-10 ${-8 * d} -10 ${-18 * d} 0 ${-24 * d}Z" fill="${dark}"/><circle cx="100" cy="${y + 12 * d}" r="3"/>`;
      return `<path d="${lobes}" fill="${dark}" stroke-width="1.8"/><circle cx="100" cy="${cy}" r="${r - 7}" fill="none" stroke-width=".7"/>
        <g fill="none" stroke-width=".9">${rosette(100, cy, r - 12, 10, seed)}</g>${drop(cy - r - 28, 1)}${drop(cy + r + 28, -1)}`;
    },
    /* Étoile à huit branches inscrite dans un carré. */
    croyance(seed, dark, titled) {
      const cy = titled ? 150 : 162;
      return `<rect x="42" y="${cy - 58}" width="116" height="116" fill="none" stroke-width=".8"/><rect x="42" y="${cy - 58}" width="116" height="116" fill="none" transform="rotate(45 100 ${cy})" stroke-width=".8"/>
        <polygon points="${star(100, cy, 62, 8, .7)}" fill="${dark}"/><g fill="none">${rosette(100, cy, 40, 8, seed)}</g><circle cx="100" cy="${cy}" r="8"/>`;
    },
    /* Arbre stylisé : un même tronc, plusieurs branches, comme les écrits d'un seul auteur. */
    qayyim(seed, dark, titled) {
      const cy = titled ? 150 : 162, leaf = (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="11" fill="${dark}" transform="rotate(${a} ${x} ${y})"/>`;
      return `<circle cx="100" cy="${cy}" r="66" fill="${dark}" fill-opacity=".6"/><circle cx="100" cy="${cy}" r="66" fill="none" stroke-width="1.8"/>
        <path d="M100 ${cy + 56}V${cy - 40}M100 ${cy + 30}C80 ${cy + 20} 70 ${cy + 4} 66 ${cy - 12}M100 ${cy + 30}C120 ${cy + 20} 130 ${cy + 4} 134 ${cy - 12}M100 ${cy + 2}C86 ${cy - 6} 82 ${cy - 20} 80 ${cy - 34}M100 ${cy + 2}C114 ${cy - 6} 118 ${cy - 20} 120 ${cy - 34}" fill="none" stroke-width="1.8"/>
        ${leaf(100, cy - 46, 0)}${leaf(80, cy - 40, -20)}${leaf(120, cy - 40, 20)}${leaf(64, cy - 18, -35)}${leaf(136, cy - 18, 35)}`;
    },
    /* Chaîne d'anneaux : la transmission de maître à élève. */
    hadith(seed, dark, titled) {
      const cy = titled ? 150 : 162;
      return `<g fill="none">${[-48, -24, 0, 24, 48].map(d => `<circle cx="100" cy="${cy + d}" r="17" stroke-width="2.2"/>`).join("")}
        ${[56, 144].map(x => `<path d="M${x} ${cy - 62}V${cy + 62}" stroke-width=".8"/><polygon points="${star(x, cy, 11, 8, .6)}" fill="${dark}"/>`).join("")}</g>
        ${[-48, -24, 0, 24, 48].map(d => `<circle cx="100" cy="${cy + d}" r="3"/>`).join("")}`;
    },
    /* Trois arcades : la cité et ses institutions. */
    societe(seed, dark, titled) {
      const cy = titled ? 150 : 162, arch = (x, w, h) => `<path d="M${x - w} ${cy + 50}V${cy + 50 - h}C${x - w} ${cy + 20 - h} ${x - 4} ${cy + 24 - h} ${x} ${cy + 6 - h}C${x + 4} ${cy + 24 - h} ${x + w} ${cy + 20 - h} ${x + w} ${cy + 50 - h}V${cy + 50}Z" fill="${dark}"/>`;
      return `${arch(54, 20, 46)}${arch(146, 20, 46)}${arch(100, 24, 78)}<path d="M28 ${cy + 50}h144M28 ${cy + 57}h144" fill="none"/><polygon points="${star(100, cy - 4, 10, 8, .6)}"/>`;
    },
    /* Registres horizontaux, comme les chapitres d'une chronique. */
    histoire(seed, dark) {
      const band = y => `<path d="M28 ${y}h144M28 ${y + 6}h144" fill="none"/>` + Array.from({ length: 12 }, (_, i) => `<circle cx="${34 + i * 12}" cy="${y + 3}" r="1.4"/>`).join("");
      const tiles = Array.from({ length: 3 }, (_, i) => {
        const x = 56 + i * 44;
        return `<polygon points="${star(x, 150, 21, 8, .72)}" fill="${dark}"/><rect x="${x - 7}" y="143" width="14" height="14" fill="none" transform="rotate(45 ${x} 150)"/><circle cx="${x}" cy="150" r="2.5"/>`;
      }).join("");
      return cartouche(36, 42, dark) + cartouche(214, 56, dark) + band(104) + band(190) + tiles;
    },
    /* Étoiles entrelacées : un système de figures emboîtées. */
    fiqh(seed, dark, titled) {
      const cy = titled ? 148 : 160, rings = [64, 50, 36, 22];
      return `<circle cx="100" cy="${cy}" r="68" fill="${dark}"/>` + rings.map((r, i) =>
        `<polygon points="${poly(100, cy, r, 4, i * Math.PI / 8)}" fill="none"/><polygon points="${poly(100, cy, r, 4, i * Math.PI / 8 + Math.PI / 4)}" fill="none"/>`).join("") +
        `<circle cx="100" cy="${cy}" r="68" fill="none" stroke-width="1.8"/><circle cx="100" cy="${cy}" r="9"/>`;
    },
    /* Arc et rinceaux fleuris. */
    lettres(seed, dark) {
      const flower = (x, y, r) => Array.from({ length: 6 }, (_, i) =>
        `<ellipse cx="${x}" cy="${y - r}" rx="${r * .45}" ry="${r}" fill="${dark}" transform="rotate(${i * 60} ${x} ${y})"/>`).join("") + `<circle cx="${x}" cy="${y}" r="${r * .4}"/>`;
      return `<path d="M32 262V96C32 60 74 62 100 30C126 62 168 60 168 96V262Z" fill="${dark}" fill-opacity=".7" stroke-width="1.8"/>
        <path d="M44 250C80 232 56 200 100 204S120 176 156 190M156 250C120 232 144 200 100 204S80 176 44 190" fill="none"/>
        ${flower(100, 204, 12)}${flower(58, 236, 7)}${flower(142, 236, 7)}${flower(66, 188, 5)}${flower(134, 188, 5)}`;
    },
    /* Instrument astronomique : orbites, graduations, astres. */
    sciences(seed, dark, titled) {
      const cy = titled ? 148 : 160;
      const ticks = Array.from({ length: 72 }, (_, i) => {
        const a = i * Math.PI / 36, r = i % 6 ? 62 : 57;
        return `M${(100 + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}L${(100 + 66 * Math.cos(a)).toFixed(1)} ${(cy + 66 * Math.sin(a)).toFixed(1)}`;
      }).join("");
      return `<circle cx="100" cy="${cy}" r="70" fill="${dark}"/><path d="${ticks}" stroke-width=".7"/>
        <g fill="none"><circle cx="100" cy="${cy}" r="66"/><circle cx="100" cy="${cy}" r="70" stroke-width="2"/>
        ${[0, 60, 120].map(t => `<ellipse cx="100" cy="${cy}" rx="52" ry="19" transform="rotate(${t + seed % 40} 100 ${cy})"/>`).join("")}</g>
        <circle cx="100" cy="${cy}" r="10"/><circle cx="148" cy="${cy - 12}" r="4"/><circle cx="68" cy="${cy + 30}" r="3"/><circle cx="82" cy="${cy - 44}" r="2.5"/>`;
    }
  };

  /* Variantes d'un même rayon : nuance du cuir et décor, choisis d'après l'identifiant du livre. */
  const mix = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
  const SHADES = [["#000000", 0], ["#000000", .34], ["#c8a265", .26], ["#243a66", .36]];
  const FRAMES = [
    "",
    `<path d="M33 236V118C33 84 76 88 100 68C124 88 167 84 167 118V236Z" fill="none" stroke-width="1.4"/>`,
    [27, 173].map(x => `<path d="M${x} 72V228" fill="none"/>` + [90, 120, 150, 180, 210].map(y => `<path d="M${x} ${y - 6}l5 6-5 6-5-6Z"/>`).join("")).join(""),
    [74, 228].map(y => `<path d="M30 ${y}h140M30 ${y + 5}h140" fill="none"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${40 + i * 15}" cy="${y - 6}" r="2"/>`).join("")).join("")
  ];

  function binding(w) {
    const seed = hash(w.id), id = "g-" + w.id + "-" + (binding.n = (binding.n || 0) + 1);
    const [tint, amount] = SHADES[hash(w.id + "·cuir") % SHADES.length];
    const [light, dark] = LEATHER[w.cat].map(c => mix(c, tint, amount));
    const frame = w.cat === "histoire" || w.cat === "lettres" ? "" : FRAMES[hash(w.id + "·décor") % FRAMES.length];
    const ar = w.shortAr, at = LAYOUT[w.cat], titled = Boolean(w.title);
    const latin = wrap(w.cover || w.title || "", 17);
    const corner = `<path d="M20 20h30c-3 6-10 3-13 9s1 7-5 10-7-1-12 3z" fill-opacity=".55"/><circle cx="27" cy="27" r="3"/>`;
    return `<svg viewBox="0 0 200 300" class="binding" aria-hidden="true">
      <defs>
        <radialGradient id="${id}l" cx=".35" cy=".25" r="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
        <linearGradient id="${id}o" x1="0" y1="0" x2="200" y2="300" gradientUnits="userSpaceOnUse">
          <stop stop-color="#9a7832"/><stop offset=".3" stop-color="#f3dc9a"/><stop offset=".5" stop-color="#b98f42"/><stop offset=".72" stop-color="#ffeeb8"/><stop offset="1" stop-color="#9a7832"/></linearGradient>
      </defs>
      <rect width="200" height="300" fill="url(#${id}l)"/>
      <g fill="url(#${id}o)" stroke="url(#${id}o)" stroke-width="1.1">
        <g fill="none"><rect x="9" y="9" width="182" height="282" stroke-width="2.4"/><rect x="16" y="16" width="168" height="268" stroke-width=".8"/></g>
        ${corner}<g transform="matrix(-1 0 0 1 200 0)">${corner}</g><g transform="matrix(1 0 0 -1 0 300)">${corner}</g><g transform="matrix(-1 0 0 -1 200 300)">${corner}</g>
        ${frame}
        ${MOTIFS[w.cat](seed, dark, titled)}
      </g>
      <text x="100" y="${titled || w.cat === "lettres" ? at.ar : at.ar + 6}" text-anchor="middle" direction="rtl" font-family="Amiri,serif" font-weight="700" font-size="${ar.length > 13 ? 15 : 21}" fill="url(#${id}o)">${ar}</text>
      ${latin.map((l, k) => `<text x="100" y="${at.la + k * 15 - (latin.length - 1) * (w.cat === "lettres" ? 0 : 6)}" text-anchor="middle" font-family="Cormorant,serif" font-weight="700" font-size="${latin.length > 2 ? 13 : 16}" fill="#f6e3ab">${l.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`).join("")}
    </svg>`;
  }

  /* Double page : titre enluminé et lignes d'écriture suggérées. */
  function spread(w) {
    const lines = x => Array.from({ length: 9 }, (_, i) => `<path d="M${x + 12 + (i * 7) % 9} ${58 + i * 11}h${52 - (i * 13) % 14}"/>`).join("");
    return `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" rx="4" fill="#5a2a22"/>
      <path d="M6 8Q55 2 100 12Q145 2 194 8V130Q145 124 100 134Q55 124 6 130Z" fill="#f1e5c8"/>
      <path d="M100 12V134" stroke="#c4ad7c" fill="none"/><g stroke="#8a7354" stroke-width="1.6" fill="none" stroke-linecap="round">${lines(8)}${lines(106)}</g>
      <rect x="22" y="20" width="62" height="24" rx="3" fill="#1f3a6b" stroke="#c9a45c"/><rect x="116" y="20" width="62" height="24" rx="3" fill="#722f38" stroke="#c9a45c"/>
      <text x="53" y="37" text-anchor="middle" direction="rtl" font-family="Amiri,serif" font-size="11" fill="#f6e3ab">${w.shortAr.slice(0, 22)}</text>
      <polygon points="${star(147, 32, 8, 8, .6)}" fill="#f6e3ab"/></svg>`;
  }

  /* Carte miniature des lieux d'un savant (côtes Natural Earth). */
  function miniMap(points) {
    const target = { type: "MultiPoint", coordinates: points.map(p => [p[0], p[1]]) };
    const projection = d3.geoMercator().fitExtent([[40, 28], [160, 112]], target);
    if (projection.scale() > 330) {
      const c = d3.geoCentroid(target);
      projection.scale(330).center(c).translate([100, 70]);
    }
    projection.clipExtent([[0, 0], [200, 140]]);
    const path = d3.geoPath(projection);
    return `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#1d3a5f"/>
      <path d="${path(LAND_LD)}" fill="#dcc893" stroke="#8a6d38" stroke-width=".6"/>
      ${points.length > 1 ? `<path d="M${points.map(p => projection(p).map(v => v.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="#722f38" stroke-width="2" stroke-dasharray="4 3"/>` : ""}
      ${points.map(p => { const [x, y] = projection(p); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#722f38" stroke="#ffe39a" stroke-width="1.5"/>`; }).join("")}</svg>`;
  }

  /* Médaillon rond : seulement le nom en arabe. Le nom et les dates sont écrits à côté, en HTML. */
  function folio(a) {
    const size = a.ar.length > 16 ? 19 : a.ar.length > 11 ? 24 : 34;
    return `<svg viewBox="0 0 200 200" class="folio" role="img" aria-label="Nom de ${a.name.replace(/&/g, "&amp;")} en arabe">
      <circle cx="100" cy="100" r="98" fill="#f4e8c8"/>
      <circle cx="100" cy="100" r="90" fill="none" stroke="#b28c3c" stroke-width="1.5"/>
      <text x="100" y="100" dy=".34em" text-anchor="middle" direction="rtl" font-family="Amiri,serif" font-weight="700" font-size="${size}" fill="#4a1c22">${a.ar}</text></svg>`;
  }

  /* Logo : porte en arc brisé. */
  const logo = () => `<svg viewBox="0 0 48 54" aria-hidden="true" fill="none" stroke="#d9bd82" stroke-width="2"><path d="M4 52V22C4 10 16 9 24 2c8 7 20 8 20 20v30Z"/><path d="M10 52V24c0-8 8-8 14-15 6 7 14 7 14 15v28"/><path d="M18 52V34c0-5 3-6 6-10 3 4 6 5 6 10v18M24 52V36"/><polygon points="${star(24, 19, 4.5, 8, .55)}" fill="#d9bd82" stroke="none"/></svg>`;

  const divider = () => `<svg class="divider" viewBox="0 0 600 40" aria-hidden="true"><path pathLength="1" d="M0 20H240C262 20 262 6 280 10S292 30 300 36C308 30 302 14 320 10S338 20 360 20H600"/><polygon points="${star(300, 18, 13, 8, .6)}"/></svg>`;

  return { binding, spread, miniMap, folio, divider, logo, star };
})();
