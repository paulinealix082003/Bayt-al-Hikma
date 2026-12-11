"use strict";

/* --- Illustrations : ciel, lointain, monument, premier plan --- */
const CityArt = (() => {
  const R = (x, y, w, h, f, x2 = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const P = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const rnd = i => { const v = Math.sin(i * 91.7) * 4375.85; return v - Math.floor(v); };
  /* Baie en arc brisé. */
  const door = (x, base, w, h, f) => P(`M${x - w} ${base}V${base - h}C${x - w} ${base - h - w * .8} ${x - w * .25} ${base - h - w * .7} ${x} ${base - h - w * 1.3}C${x + w * .25} ${base - h - w * .7} ${x + w} ${base - h - w * .8} ${x + w} ${base - h}V${base}Z`, f);
  /* Coupole bulbeuse avec tambour, côtes et épi doré. */
  const dome = (x, base, r, f, light) => R(x - r * .82, base - r * .35, r * 1.64, r * .4, light) +
    P(`M${x - r * .9} ${base - r * .3}C${x - r * 1.25} ${base - r * 1.2} ${x - r * .45} ${base - r * 1.45} ${x} ${base - r * 1.95}C${x + r * .45} ${base - r * 1.45} ${x + r * 1.25} ${base - r * 1.2} ${x + r * .9} ${base - r * .3}Z`, f) +
    [-.55, -.2, .2, .55].map(k => P(`M${x} ${base - r * 1.92}Q${x + r * k * 1.7} ${base - r * 1.2} ${x + r * k * 1.25} ${base - r * .32}`, "none", `stroke="${light}" stroke-width="1.4" opacity=".7"`)).join("") +
    P(`M${x} ${base - r * 1.95}v${-r * .45}`, "none", `stroke="#e8c568" stroke-width="2.5"`);
  const minaret = (x, base, h, w, f, trim) => P(`M${x - w / 2} ${base}L${x - w * .38} ${base - h}H${x + w * .38}L${x + w / 2} ${base}Z`, f) +
    [.38, .72].map(k => R(x - w * .72, base - h * k - 5, w * 1.44, 7, trim)).join("") + R(x - w * .62, base - h - 6, w * 1.24, 8, trim) +
    R(x - w * .24, base - h - 24, w * .48, 18, f) + dome(x, base - h - 20, w * .34, trim, f) +
    many(3, i => door(x, base - h * (.14 + i * .24), w * .12, w * .35, "#0004"));
  const palm = (x, base, h, c = "#14352b") => P(`M${x} ${base}q${h * .08} ${-h * .5} ${h * .02} ${-h}`, "none", `stroke="${c}" stroke-width="${h * .06}" stroke-linecap="round"`) +
    [[-.55, .12], [-.45, -.22], [-.1, -.38], [.3, -.32], [.55, -.05], [.45, .22]].map(([a, b]) => P(`M${x + h * .02} ${base - h}q${h * a * .5} ${h * (b * .5 - .2)} ${h * a} ${h * b * .8}q${-h * a * .55} ${-h * .1} ${-h * a} ${-h * b * .8}`, c)).join("");
  const water = (y, f, line) => R(0, y, 800, 420 - y, f) + many(26, i => R(rnd(i) * 760, y + 8 + rnd(i + 40) * (405 - y), 24 + rnd(i + 80) * 50, 2, line, `opacity=".45" rx="1"`));
  const houses = (n, base, f, spread = 40) => many(n, i => { const w = 26 + rnd(i) * 34, h = 18 + rnd(i + 7) * spread, x = i * (820 / n) - 20; return R(x, base - h, w + 14, h + 4, f) + (rnd(i + 3) > .45 ? door(x + w / 2, base - h * .35, 4, 6, "#f4c96b") : ""); });
  const sparks = (n, h) => many(n, i => `<circle cx="${rnd(i + 11) * 800}" cy="${rnd(i + 57) * h}" r="${.6 + rnd(i) * 1.1}" fill="#fff6d8" opacity="${.4 + rnd(i + 5) * .6}"/>`);
  const sky = (id, a, b, c) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>${R(0, 0, 800, 420, `url(#${id})`)}`;

  const scene = {
    bagdad: id => sky(id, "#1b2a4e", "#7a4a63", "#eba867") + sparks(40, 170) + houses(18, 262, "#53395a", 46) +
      P("M170 300V232Q400 168 630 232V300Z", "#9a6a4c") + many(23, i => R(172 + i * 20, 232 - Math.sin(Math.PI * (i + .5) / 23) * 34 - 10, 11, 14, "#9a6a4c")) +
      [190, 296, 504, 610].map(x => R(x - 17, 200, 34, 100, "#b17d56") + dome(x, 204, 15, "#c9915f", "#e2b07a")).join("") +
      R(356, 164, 88, 70, "#c9915f") + dome(400, 168, 46, "#2f7d62", "#7fc3a2") + door(400, 300, 24, 40, "#3a2233") +
      water(300, "#2b3358", "#f0b778") + [[130, 352], [610, 378]].map(([x, y]) => P(`M${x - 42} ${y}q42 22 84 0Z`, "#1a1830") + P(`M${x} ${y - 2}v-52l30 44Z`, "#f1ddb5")).join("") + palm(52, 308, 120) + palm(752, 306, 104) + palm(716, 310, 70),
    cordoue: () => { const layer = (base, s, col, op) => {
        const step = 150 * s, n = Math.ceil(800 / step) + 2, start = 400 - step * (n - 1) / 2;
        const arc = (x, y, r, w) => many(9, k => { const a0 = Math.PI + k * Math.PI / 9, a1 = a0 + Math.PI / 9, p = (a, q) => `${x + Math.cos(a) * q} ${y + Math.sin(a) * q}`;
          return P(`M${p(a0, r)}A${r} ${r} 0 0 1 ${p(a1, r)}L${p(a1, r - w)}A${r - w} ${r - w} 0 0 0 ${p(a0, r - w)}Z`, k % 2 ? "#f1e2c4" : col); });
        return `<g opacity="${op}">${many(n, i => { const x = start + i * step; return R(x - 8 * s, base - 170 * s, 16 * s, 170 * s, "#c9b79a") + R(x - 15 * s, base - 180 * s, 30 * s, 12 * s, "#e0cba6") +
          R(x - 11 * s, base - 245 * s, 22 * s, 66 * s, "#d8c4a0") + (i < n - 1 ? arc(x + step / 2, base - 178 * s, step / 2 + 4 * s, 20 * s) + arc(x + step / 2, base - 245 * s, step / 2 + 4 * s, 25 * s) : ""); })}</g>`; };
      return R(0, 0, 800, 420, "#2a1712") + layer(330, .55, "#8d3b2b", .45) + layer(368, .78, "#a3412e", .72) + R(0, 368, 800, 52, "#5b3626") +
        many(11, i => P(`M400 300L${i * 100 - 100} 420`, "none", `stroke="#b8895a" stroke-width="1.5" opacity=".5"`)) + layer(414, 1.12, "#b5442c", 1) +
        [300, 500].map(x => P(`M${x} 0v128`, "none", `stroke="#c9a45c"`) + P(`M${x - 16} 128h32l-8 20h-16Z`, "#e8c568") + `<circle cx="${x}" cy="140" r="34" fill="#f4c96b" opacity=".18"/>`).join(""); },
    caire: id => sky(id, "#2c3563", "#c9665a", "#f6c577") + P("M40 300L128 218L216 300ZM140 300L200 244L262 300Z", "#a8606a", `opacity=".7"`) + houses(20, 318, "#7a4650", 42) +
      R(210, 228, 380, 96, "#d9a874") + many(19, i => P(`M${212 + i * 20} 228l7-14 7 14Z`, "#d9a874")) + many(9, i => door(236 + i * 41, 324, 14, 34, "#6d3b3c")) +
      dome(318, 220, 34, "#b98558", "#ecc795") + dome(478, 220, 44, "#b98558", "#ecc795") +
      minaret(232, 324, 190, 26, "#e4b985", "#a9704c") + minaret(398, 232, 118, 22, "#e4b985", "#a9704c") + minaret(578, 324, 214, 28, "#e4b985", "#a9704c") +
      water(324, "#4a3358", "#f7c982") + P("M96 372q44 18 92 0Z", "#241a30") + P("M138 370C132 330 140 306 168 292C150 322 156 348 176 366Z", "#f7ead0") + palm(702, 330, 124, "#2a1f2c") + palm(748, 332, 88, "#2a1f2c"),
    damas: id => sky(id, "#3b6d8c", "#9cc0bd", "#f1dcae") + P("M0 262Q130 150 270 190T520 150T800 232V300H0Z", "#8d8a7c") + P("M0 286Q200 220 380 252T800 258V320H0Z", "#a79c84") +
      R(130, 238, 540, 104, "#e8d6ad") + P("M300 342V176L400 120L500 176V342Z", "#efe0bb") + P("M314 190L400 142L486 190Z", "#c99d3f") +
      many(7, i => palm(340 + i * 20, 190 - (3 - Math.abs(3 - i)) * 7, 18, "#2f6b45")) + dome(400, 124, 28, "#6f8794", "#c4d4d6") +
      [-1, 0, 1].map(i => door(400 + i * 52, 268, 18, 30, "#35544e")).join("") + many(4, i => door(340 + i * 40, 342, 16, 28, "#54402e")) +
      many(4, i => door(158 + i * 40, 342, 14, 46, "#6b543a") + door(522 + i * 40, 342, 14, 46, "#6b543a")) + many(4, i => door(158 + i * 40, 276, 8, 12, "#6b543a") + door(522 + i * 40, 276, 8, 12, "#6b543a")) +
      minaret(108, 342, 220, 36, "#e3cd9f", "#8c6c43") + minaret(694, 342, 196, 32, "#e3cd9f", "#8c6c43") +
      R(0, 342, 800, 78, "#d8c5a0") + many(7, i => R(0, 346 + i * i * 1.7, 800, 1.5, "#a98f66")) + many(13, i => P(`M${400 + (i - 6) * 40} 342L${400 + (i - 6) * 118} 420`, "none", `stroke="#a98f66"`)) +
      P("M372 372h56l-8 22h-40Z", "#b89a6e") + R(396, 348, 8, 26, "#b89a6e") + dome(400, 358, 14, "#8c6c43", "#e3cd9f"),
    boukhara: id => sky(id, "#245a78", "#d39a6a", "#f3d39a") + houses(20, 312, "#a8734f", 36) +
      R(412, 214, 290, 132, "#c58f5c") + R(500, 176, 114, 170, "#d6a46d") + door(557, 346, 40, 92, "#6e4430") + door(557, 346, 24, 64, "#1f6f80") +
      many(3, i => door(440 + i * 24, 300, 8, 28, "#7a4c34") + door(634 + i * 24, 300, 8, 28, "#7a4c34")) +
      dome(458, 214, 40, "#1d8a99", "#8fd8d3") + dome(656, 214, 40, "#1d8a99", "#8fd8d3") +
      P("M224 346L248 70H292L316 346Z", "#c58f5c") + many(13, i => { const y = 96 + i * 19, h = 22 + (y - 70) / 276 * 24; return R(270 - h, y, h * 2, 5, i % 4 === 1 ? "#1d8a99" : "#8f5f3d"); }) +
      R(236, 52, 68, 20, "#d6a46d") + many(6, i => door(245 + i * 10, 72, 3.500, 9, "#4a2c1e")) + dome(270, 52, 20, "#c58f5c", "#f0c993") +
      R(40, 266, 150, 80, "#b98256") + many(4, i => door(62 + i * 36, 346, 12, 34, "#6e4430")) + dome(115, 266, 38, "#b98256", "#e5b884") +
      R(0, 346, 800, 74, "#a86f48") + many(9, i => R(rnd(i) * 740, 354 + i * 7, 60, 2, "#e5b884", `opacity=".6"`)) + P("M580 398q4-26 18-26t14 12q8-16 18-8t6 16l8-18 12 2-6 12-8 2-8 18h-6l2-14h-30l-4 14h-6Z", "#3d2419"),
    fes: id => sky(id, "#5f8fa8", "#e9c9a0", "#f6e2bd") + P("M0 210Q160 120 330 176T640 140T800 190V420H0Z", "#6f8a62") +
      Array.from({ length: 70 }, (_, i) => { const x = rnd(i) * 800 - 20, y = 190 + rnd(i + 31) * 160, w = 28 + rnd(i + 2) * 34, h = 20 + rnd(i + 9) * 28; return [y, R(x, y, w, h, ["#efe0c0", "#e2c795", "#d8b483", "#f5ead2"][i % 4]) + R(x, y, w, 4, "#a9855c") + R(x + w * .3, y + h * .4, 4, 8, "#5c4530") + (i % 3 ? "" : R(x + w * .65, y + h * .4, 4, 8, "#5c4530"))]; }).sort((a, b) => a[0] - b[0]).map(v => v[1]).join("") +
      R(250, 282, 330, 82, "#f0e2c2") + many(4, i => { const x = 262 + i * 80; return P(`M${x - 8} 284L${x + 34} 242L${x + 76} 284Z`, "#2f7a58") + many(5, k => P(`M${x + 34} 242L${x + 6 + k * 14} 284`, "none", `stroke="#8fd0a8" opacity=".6"`)); }) +
      many(7, i => door(278 + i * 46, 364, 13, 32, "#4d3522")) + R(590, 160, 52, 204, "#e8d4a8") + R(590, 178, 52, 26, "#2f7a58") + many(3, i => door(603 + i * 13, 240, 5, 12, "#4d3522")) +
      many(4, i => R(592 + i * 13, 150, 9, 12, "#e8d4a8")) + R(605, 126, 22, 26, "#e8d4a8") + dome(616, 128, 12, "#2f7a58", "#e8d4a8") +
      R(0, 364, 800, 56, "#b58a5c") + many(11, i => { const x = 40 + i * 70; return `<ellipse cx="${x}" cy="${390 + (i % 2) * 14}" rx="26" ry="9" fill="${["#8c2f35", "#d9a23b", "#2c5d78", "#e9dcc0", "#6b3f24"][i % 5]}" stroke="#7a5636" stroke-width="4"/>`; }),
    medine: id => sky(id, "#46628f", "#c99aa0", "#f7d9a4") + sparks(14, 90) + P("M0 286L90 220L170 262L270 196L360 268L470 214L580 270L690 206L800 264V320H0Z", "#8d6f7c", `opacity=".75"`) +
      R(150, 252, 500, 84, "#ecdcba") + many(15, i => door(170 + i * 33, 336, 11, 36, "#6a5842")) + many(25, i => P(`M${152 + i * 20} 252l7-12 7 12Z`, "#ecdcba")) +
      dome(262, 250, 24, "#cdbb97", "#f5ead0") + dome(334, 250, 24, "#cdbb97", "#f5ead0") + dome(520, 250, 54, "#2f7d55", "#9fd6b0") +
      minaret(128, 336, 214, 24, "#f2e5c6", "#a98d5f") + minaret(672, 336, 214, 24, "#f2e5c6", "#a98d5f") + minaret(420, 258, 106, 18, "#f2e5c6", "#a98d5f") +
      R(0, 336, 800, 84, "#c9a572") + many(9, i => palm(30 + i * 94 + rnd(i) * 30, 376 + rnd(i + 4) * 40, 56 + rnd(i + 8) * 34, i % 2 ? "#1f4a36" : "#2b5c40")),
    samarcande: id => sky(id, "#0c1738", "#233a70", "#5d6f9e") + sparks(130, 250) +
      [[30, 190, 190], [305, 164, 190], [580, 190, 190]].map(([x, y, w], k) => R(x, y, w, 340 - y, "#c9985f") + R(x + 10, y + 10, w - 20, 330 - y, "#163f66") + R(x + 22, y + 22, w - 44, 318 - y, "#d9ae73") +
        door(x + w / 2, 340, 44, k === 1 ? 108 : 86, "#12305a") + door(x + w / 2, 340, 26, k === 1 ? 74 : 58, "#071733") +
        many(Math.floor((w - 20) / 17), i => P(`M${x + 18 + i * 17} ${y + 11}l5 5-5 5-5-5Z`, "#5fd0cf")) +
        [-1, 1].map(s => [0, 1].map(j => door(x + w / 2 + s * 68, 276 + j * 52, 12, 22, "#12305a")).join("")).join("")).join("") +
      dome(262, 200, 40, "#16929f", "#9ce5de") + dome(538, 200, 40, "#16929f", "#9ce5de") +
      [18, 234, 566, 782].map(x => minaret(x, 340, 196, 20, "#c9985f", "#16929f")).join("") +
      R(0, 340, 800, 80, "#2b2f4e") + many(6, i => R(0, 346 + i * i * 2.200, 800, 1.5, "#8b86a8", `opacity=".55"`)) + many(17, i => P(`M${400 + (i - 8) * 34} 340L${400 + (i - 8) * 96} 420`, "none", `stroke="#8b86a8" opacity=".5"`))
  };
  return (c, tag = "") => {
    const photo = CITY_PHOTOS[c.id], name = PLACES[c.id].name;
    if (photo) return `<figure class="city-art"><img src="${photo.src}" alt="${esc(name)}" loading="lazy"><figcaption>${esc(photo.credit)}</figcaption></figure>`;
    return `<figure class="city-art"><svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration de ${esc(name)} : ${esc(c.landmark)}">${scene[c.id](`sky-${c.id}${tag}`)}</svg></figure>`;
  };
})();
