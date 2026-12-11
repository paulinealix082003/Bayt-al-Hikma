/* Globe de l'atlas : sphère unie, terres en points, villes et voyages. Canvas 2D, projection orthographique. */
"use strict";

const createGlobe = (() => {
  const RAD = Math.PI / 180, KM = 6371, MIN_ZOOM = .9, MAX_ZOOM = 5;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const wrap = d => ((d % 360) + 540) % 360 - 180;   // écart de longitude, toujours entre -180 et 180
  const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function slerp(a, b, t) {
    const w = Math.acos(clamp(dot(a, b), -1, 1));
    if (w < 1e-6) return a;
    const p = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w);
    return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
  }

  /* Terres en points : réparties régulièrement sur la sphère, calculées une seule fois. */
  let cloud;
  function landDots() {
    if (cloud) return cloud;
    const w = 1440, h = 720, c = document.createElement("canvas");
    c.width = w; c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true });
    d3.geoPath(d3.geoEquirectangular().scale(w / (2 * Math.PI)).translate([w / 2, h / 2]), g)(LAND_LD);
    g.fill();
    const data = g.getImageData(0, 0, w, h).data, step = .95;
    cloud = [];
    for (let lat = -58; lat <= 82; lat += step) {
      const n = Math.round(360 / step * Math.cos(lat * RAD));
      for (let i = 0; i < n; i++) {
        const lon = -180 + 360 * (i + .5) / n;
        const x = Math.floor((lon + 180) / 360 * w), y = Math.floor((90 - lat) / 180 * h);
        if (data[(y * w + x) * 4 + 3] > 127) cloud.push(vec(lon, lat));
      }
    }
    return cloud;
  }

  return function createGlobe(canvas, { places = [], onPick = () => {}, center = [30, 30], zoom = 1.75, spin = false, wheel = false } = {}) {
    const ctx = canvas.getContext("2d"), reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const land = landDots();

    let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 1, E, N, C;
    let lon = center[0], lat = center[1], k = zoom, kGoal = zoom, flight = null, vx = 0, vy = 0;
    let spinning = spin && !reduced, visible = new Set(places.map(p => p.id)), active = null, hover = null;
    let route = [], step = -1, stepStart = 0, raf = 0, last = performance.now(), onScreen = true, moved = 0, dragged = 0;
    const pointers = new Map(), slots = new Map();

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const sizes = new ResizeObserver(resize); sizes.observe(canvas); resize();
    const sight = new IntersectionObserver(([e]) => onScreen = e.isIntersecting); sight.observe(canvas);

    function camera() {
      const a = lon * RAD, b = lat * RAD;
      E = [Math.cos(a), 0, -Math.sin(a)];
      N = [-Math.sin(b) * Math.sin(a), Math.cos(b), -Math.sin(b) * Math.cos(a)];
      C = vec(lon, lat);
      cx = W / 2; cy = H / 2; R = Math.min(W, H) / 2 * .86 * k;
    }
    /* Point de la sphère (altitude h) vers l'écran. z > 0 : face visible. */
    function project(v, h = 0) {
      const x = dot(v, E) * (1 + h), y = dot(v, N) * (1 + h), z = dot(v, C);
      return { x: cx + R * x, y: cy - R * y, z, seen: z > 0 || Math.hypot(x, y) > 1 };
    }
    function flyTo(toLon, toLat, toK = kGoal) {
      spinning = false; vx = vy = 0;
      toLat = clamp(toLat, -70, 70); toK = clamp(toK, MIN_ZOOM, MAX_ZOOM);
      if (reduced) { lon = toLon; lat = toLat; k = kGoal = toK; return; }
      const from = vec(lon, lat), to = vec(toLon, toLat), angle = Math.acos(clamp(dot(from, to), -1, 1));
      flight = { start: performance.now(), duration: 700 + angle * 900, lon, lat, k, dLon: wrap(toLon - lon), dLat: toLat - lat, toK, dip: Math.min(.4, angle * .7) };
      kGoal = toK;
    }

    function update(dt, now) {
      if (flight) {
        const t = Math.min((now - flight.start) / flight.duration, 1), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        lon = flight.lon + flight.dLon * e; lat = flight.lat + flight.dLat * e;
        k = (flight.k + (flight.toK - flight.k) * e) * (1 - flight.dip * Math.sin(Math.PI * t) * .6);   // recul pendant les longs trajets
        if (t === 1) flight = null;
      } else {
        k += (kGoal - k) * (1 - Math.pow(.988, dt));
        if (!pointers.size) {
          if (spinning) lon += dt * .0035;
          lon += vx * dt; lat = clamp(lat + vy * dt, -70, 70);
          const damp = Math.pow(.995, dt); vx *= damp; vy *= damp;
        }
      }
      lon = wrap(lon);
    }

    function draw(now) {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(now - last, 50); last = now;
      if (!onScreen || !W || !H) return;
      update(dt, now);
      camera();
      ctx.clearRect(0, 0, W, H);
      drawSphere();
      const taken = [];
      drawRoute(now);
      drawPlaces(now, taken);
    }

    function disc(radius, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(cx, cy, radius, 0, 7); ctx.fill(); }
    function drawSphere() {
      const halo = ctx.createRadialGradient(cx, cy, R * .96, cx, cy, R * 1.16);
      halo.addColorStop(0, "rgba(214,181,113,.26)"); halo.addColorStop(1, "rgba(214,181,113,0)");
      disc(R * 1.16, halo);
      const sea = ctx.createRadialGradient(cx - R * .38, cy - R * .42, R * .05, cx, cy, R);
      sea.addColorStop(0, "#245244"); sea.addColorStop(.65, "#143429"); sea.addColorStop(1, "#0c231c");
      disc(R, sea);
      // points regroupés en trois intensités : plus pâles vers le bord
      const size = Math.min(4.2, Math.max(1.1, R * .0095)), layers = [[], [], []];
      for (const v of land) {
        const z = dot(v, C);
        if (z <= .02) continue;
        const x = cx + R * dot(v, E), y = cy - R * dot(v, N);
        if (x < -size || y < -size || x > W + size || y > H + size) continue;
        layers[z > .72 ? 2 : z > .4 ? 1 : 0].push(x, y);
      }
      layers.forEach((list, i) => {
        ctx.fillStyle = `rgba(222,194,132,${[.28, .52, .78][i]})`;
        ctx.beginPath();
        for (let j = 0; j < list.length; j += 2) { ctx.moveTo(list[j] + size / 2, list[j + 1]); ctx.arc(list[j], list[j + 1], size / 2, 0, 6.3); }
        ctx.fill();
      });
      ctx.strokeStyle = "rgba(222,194,132,.4)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    }

    /* Réserve un rectangle d'étiquette ; renvoie false s'il en chevauche un autre. */
    function reserve(taken, x, y, w, h) {
      if (taken.some(b => x < b[0] + b[2] && x + w > b[0] && y < b[1] + b[3] && y + h > b[1])) return false;
      taken.push([x, y, w, h]);
      return true;
    }

    function drawRoute(now) {
      if (route.length < 2) return;
      const upto = step < 0 ? route.length - 1 : step, grow = reduced ? 1 : clamp((now - stepStart) / 1500, 0, 1);
      ctx.lineCap = "round"; ctx.lineWidth = 1.6; ctx.strokeStyle = "#f3d58e";
      for (let i = 1; i <= upto; i++) {
        const a = vec(route[i - 1][3], route[i - 1][2]), b = vec(route[i][3], route[i][2]);
        const lift = Math.min(.14, Math.acos(clamp(dot(a, b), -1, 1)) * .28), t = i === upto && step >= 0 ? grow : 1;
        const arc = Array.from({ length: Math.max(2, Math.round(60 * t) + 1) }, (_, j) => project(slerp(a, b, j / 60), lift * Math.sin(Math.PI * j / 60)));
        ctx.beginPath();
        arc.forEach((p, j) => { if (!p.seen) return; if (j && arc[j - 1].seen) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
        ctx.stroke();
        const head = arc[arc.length - 1];
        if (t < 1 && head.seen) { ctx.fillStyle = "#fff3cf"; ctx.shadowColor = "#f3d58e"; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(head.x, head.y, 3.5, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
      }
    }

    function points() {
      if (!route.length) return places.filter(p => visible.has(p.id)).map(p => ({ ...p, on: p.id === active || p.id === hover }));
      // une seule étiquette par lieu, même quand le savant y revient
      const stops = new Map();
      route.slice(0, step < 0 ? route.length : step + 1).forEach((s, i) => {
        const key = s[2].toFixed(1) + "," + s[3].toFixed(1);
        const stop = stops.get(key) || { id: key, name: s[1].replace(/ \(.*\)/, ""), lat: s[2], lon: s[3], years: [], on: false };
        stop.years.push(s[0]); stop.on ||= i === step; stops.set(key, stop);
      });
      return [...stops.values()];
    }

    function drawPlaces(now, taken) {
      const list = points().map(p => ({ p, at: project(vec(p.lon, p.lat)) })).filter(o => o.at.z > .08)
        .sort((a, b) => b.p.on - a.p.on);
      ctx.textBaseline = "middle";
      for (const { at } of list) taken.push([at.x - 6, at.y - 6, 12, 12]);
      for (const { p, at } of list) {
        const { x, y } = at;
        ctx.globalAlpha = clamp((at.z - .08) * 5, 0, 1);
        if (p.on && !reduced) {
          const pulse = (now / 1800) % 1;
          ctx.strokeStyle = `rgba(243,213,142,${.8 * (1 - pulse)})`; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(x, y, 5 + pulse * 18, 0, 7); ctx.stroke();
        }
        ctx.fillStyle = p.on ? "#fff3cf" : "#f3d58e"; ctx.strokeStyle = "#0c231c"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, p.on ? 5 : 3.5, 0, 7); ctx.stroke(); ctx.fill();

        const text = p.years && p.on ? `${p.name}, ${p.years.join(" et ")}` : p.name;
        ctx.font = `${p.on ? 600 : 500} 12.5px Inter, sans-serif`;
        const w = ctx.measureText(text).width, h = !p.on && !route.length && k < 1.9 ? 22 : 16;
        const spots = [[10, -h / 2], [-w - 10, -h / 2], [-w / 2, -h - 8], [-w / 2, 8], [8, -h - 4], [-w - 8, 4], [8, 4], [-w - 8, -h - 4]];
        // on essaie d'abord la place occupée à l'image précédente : les noms ne sautent pas
        const first = slots.get(p.id) ?? 0, order = [first, ...spots.keys()];
        // vue d'ensemble : on n'écrit que les noms qui ont de la place, le reste apparaît en zoomant
        const slot = (p.on || route.length || k >= 1.9 ? order : order.slice(0, 3)).find(i => reserve(taken, x + spots[i][0] - 2, y + spots[i][1] - 1, w + 4, h + 2));
        if (slot !== undefined) {
          slots.set(p.id, slot);
          const bx = x + spots[slot][0], by = y + spots[slot][1] + h / 2;
          ctx.lineWidth = 3.5; ctx.strokeStyle = "rgba(8,26,20,.85)"; ctx.lineJoin = "round";
          ctx.strokeText(text, bx, by);
          ctx.fillStyle = p.on ? "#f3d58e" : "#f4efe0"; ctx.fillText(text, bx, by);
        }
        ctx.globalAlpha = 1;
      }
    }

    /* --- Commandes : glisser avec inertie, pincer, molette, clavier --- */
    const local = e => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const at = ([x, y]) => route.length ? null : places.find(p => {
      if (!visible.has(p.id)) return false;
      const q = project(vec(p.lon, p.lat));
      return q.z > .08 && Math.hypot(q.x - x, q.y - y) < 22;
    });
    const spread = () => { const [a, b] = [...pointers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    const zoomBy = f => { flight = null; kGoal = clamp(kGoal * f, MIN_ZOOM, MAX_ZOOM); };

    canvas.onpointerdown = e => {
      canvas.setPointerCapture(e.pointerId);
      if (!pointers.size) { dragged = 0; }
      pointers.set(e.pointerId, local(e));
      flight = null; spinning = false; vx = vy = 0; moved = performance.now(); kGoal = k;
    };
    canvas.onpointermove = e => {
      const p = local(e), before = pointers.get(e.pointerId);
      if (!before) { hover = at(p)?.id || null; canvas.style.cursor = hover ? "pointer" : "grab"; return; }
      if (pointers.size === 2) {
        const d0 = spread(); pointers.set(e.pointerId, p); const d1 = spread();
        if (d0 > 10) k = kGoal = clamp(k * d1 / d0, MIN_ZOOM, MAX_ZOOM);
        dragged += 20; return;
      }
      pointers.set(e.pointerId, p);
      const dx = p[0] - before[0], dy = p[1] - before[1], s = 1 / (R * RAD), now = performance.now(), dt = Math.max(now - moved, 8);
      moved = now; dragged += Math.hypot(dx, dy);
      lon = wrap(lon - dx * s); lat = clamp(lat + dy * s, -70, 70);
      if (!reduced) { vx = clamp(-dx * s / dt, -.12, .12); vy = clamp(dy * s / dt, -.08, .08); }
    };
    const release = e => {
      if (!pointers.delete(e.pointerId) || pointers.size) return;
      if (performance.now() - moved > 80) vx = vy = 0;
      if (dragged < 7 && e.type === "pointerup") { vx = vy = 0; const p = at(local(e)); if (p) onPick(p.id); }
    };
    canvas.onpointerup = canvas.onpointercancel = release;
    canvas.onpointerleave = () => hover = null;
    canvas.ondblclick = () => zoomBy(1.5);
    /* Dans une page qui défile, la molette ne doit pas être capturée : Ctrl + molette seulement. */
    canvas.addEventListener("wheel", e => {
      if (!wheel && !e.ctrlKey) return;
      e.preventDefault(); spinning = false;
      zoomBy(Math.exp(-clamp(e.deltaY, -120, 120) * .0022));
    }, { passive: false });
    canvas.onkeydown = e => {
      const turn = (a, b) => { flight = null; lon = wrap(lon + a); lat = clamp(lat + b, -70, 70); };
      const moves = { ArrowLeft: () => turn(-8 / k, 0), ArrowRight: () => turn(8 / k, 0), ArrowUp: () => turn(0, 6 / k), ArrowDown: () => turn(0, -6 / k), "+": () => zoomBy(1.25), "-": () => zoomBy(.8) };
      if (moves[e.key]) { e.preventDefault(); spinning = false; vx = vy = 0; moves[e.key](); }
    };

    raf = requestAnimationFrame(draw);
    return {
      zoomBy,
      focus(id) { const p = places.find(q => q.id === id); active = id; if (p) flyTo(p.lon, p.lat, Math.max(kGoal, 2.4)); },
      filter(ids) { visible = new Set(ids); },
      setRoute(r) { route = r || []; step = -1; active = null; slots.clear(); if (route.length) this.fit(route); },
      fit(r) {
        const sum = r.map(s => vec(s[3], s[2])).reduce((a, v) => [a[0] + v[0], a[1] + v[1], a[2] + v[2]]);
        const m = Math.hypot(...sum), c = sum.map(v => v / m);
        const span = Math.max(...r.map(s => Math.acos(clamp(dot(c, vec(s[3], s[2])), -1, 1))));
        flyTo(Math.atan2(c[0], c[2]) / RAD, Math.asin(c[1]) / RAD, clamp(.6 / Math.sin(clamp(span, .15, 1.4)), 1, 2.2));
      },
      step(i) {
        step = i; const s = route[i];
        if (!s) return;
        const prev = route[i - 1] || s;
        const hop = Math.acos(clamp(dot(vec(prev[3], prev[2]), vec(s[3], s[2])), -1, 1));
        flyTo(s[3], s[2], clamp(.45 / Math.max(hop, .1), 1.2, 2.1));
        stepStart = performance.now() + 250;
      },
      destroy() { cancelAnimationFrame(raf); sizes.disconnect(); sight.disconnect(); }
    };
  };
})();
