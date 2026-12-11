/* Constellation des influences : simulation de forces, nœuds déplaçables, lumière le long des liens. */
"use strict";

function createConstellation(canvas, { onPick }) {
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const linked = new Set(RELATIONS.flatMap(r => [r[0], r[2]]));
  const nodes = AUTHORS.filter(a => linked.has(a.id)).map((a, i, all) => ({
    id: a.id, name: a.name, born: a.born, x: Math.cos(i / all.length * 6.28) * 360, y: Math.sin(i / all.length * 6.28) * 360, vx: 0, vy: 0
  }));
  const byName = new Map(nodes.map(n => [n.id, n]));
  const edges = RELATIONS.map(([a, label, b]) => ({ a: byName.get(a), b: byName.get(b), label,
    color: label.includes("critiqué") ? "#e0707a" : label.includes("maître") ? "#ffd978" : label.includes("commenté") ? "#8fd0b0" : "#9bb8e8" }));
  let W = 0, H = 0, raf = 0, grab = null, focus = null, selected = null, moved = 0, scale = 1;

  function resize() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.min(1, W / 700);
  }
  const observer = new ResizeObserver(resize); observer.observe(canvas); resize();

  function physics() {
    for (const n of nodes) {
      for (const m of nodes) {
        if (n === m) continue;
        const dx = n.x - m.x, dy = n.y - m.y, d2 = dx * dx + dy * dy + 40;
        n.vx += dx / d2 * 110; n.vy += dy / d2 * 110;
      }
      n.vx -= n.x * .011; n.vy -= n.y * .01;
    }
    // Les noms ne doivent pas se chevaucher : chaque étoile réserve une boîte.
    for (let i = 0; i < nodes.length; i++) for (let k = i + 1; k < nodes.length; k++) {
      const n = nodes[i], m = nodes[k], dx = n.x - m.x || 1, dy = n.y - m.y || 1;
      const ox = 140 - Math.abs(dx), oy = 56 - Math.abs(dy);
      if (ox <= 0 || oy <= 0) continue;
      if (ox / 140 < oy / 56) { const p = Math.sign(dx) * ox * .04; n.vx += p; m.vx -= p; }
      else { const p = Math.sign(dy) * oy * .05; n.vy += p; m.vy -= p; }
    }
    for (const e of edges) {
      const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y, d = Math.hypot(dx, dy) || 1, f = (d - 150) * .004;
      e.a.vx += dx / d * f; e.a.vy += dy / d * f; e.b.vx -= dx / d * f; e.b.vy -= dy / d * f;
    }
    for (const n of nodes) {
      if (n === grab) continue;
      n.vx *= .86; n.vy *= .86; n.x += n.vx; n.y += n.vy;
      const mx = (W / 2 - 92) / scale, my = (H / 2 - 48) / scale; // les étoiles restent dans le cadre
      n.x = Math.max(-mx, Math.min(mx, n.x)); n.y = Math.max(-my, Math.min(my, n.y));
    }
  }
  const screen = n => [W / 2 + n.x * scale, H / 2 + n.y * scale];

  function draw(now) {
    physics();
    ctx.clearRect(0, 0, W, H);
    edges.forEach((e, i) => {
      const [x1, y1] = screen(e.a), [x2, y2] = screen(e.b), dim = focus && e.a.id !== focus && e.b.id !== focus;
      ctx.globalAlpha = dim ? .12 : .75; ctx.strokeStyle = e.color; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const t = reduced ? .7 : (now / 2600 + i * .13) % 1;
      ctx.fillStyle = e.color; ctx.shadowColor = e.color; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 3, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    });
    ctx.textAlign = "center"; ctx.font = `700 ${W < 500 ? 14 : 18}px Cormorant, serif`;
    for (const n of nodes) {
      const [x, y] = screen(n), dim = focus && n.id !== focus && !edges.some(e => (e.a === n && e.b.id === focus) || (e.b === n && e.a.id === focus));
      ctx.globalAlpha = dim ? .25 : 1;
      ctx.shadowColor = "#ffd978"; ctx.shadowBlur = n.id === focus ? 24 : 12; ctx.fillStyle = "#c9a45c";
      ctx.beginPath();
      Art.star(x, y, n.id === focus ? 17 : 12, 8, .62).split(" ").forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](...p.split(",").map(Number)));
      ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = "#f5ead0"; ctx.fillText(n.name, x, y + 31);
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  }

  const pos = e => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const at = e => { const [x, y] = pos(e); return nodes.find(n => { const [a, b] = screen(n); return Math.hypot(a - x, b - y) < 24; }); };
  canvas.onpointerdown = e => { grab = at(e) || null; moved = 0; if (grab) canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = e => {
    if (grab) { const [x, y] = pos(e); grab.x = (x - W / 2) / scale; grab.y = (y - H / 2) / scale; moved++; }
    else { focus = at(e)?.id || selected; canvas.style.cursor = at(e) ? "pointer" : "default"; }
  };
  canvas.onpointerup = () => { if (grab && moved < 3) onPick(grab.id); grab = null; };
  canvas.onpointercancel = () => grab = null;
  canvas.onpointerleave = () => focus = selected;
  raf = requestAnimationFrame(draw);
  return { select(id) { selected = focus = id; }, destroy() { cancelAnimationFrame(raf); observer.disconnect(); } };
}
