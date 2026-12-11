/* Mouvement : apparitions, transition de page, vol du livre vers le panier. */
"use strict";

const FX = (() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const observer = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); observer.unobserve(e.target); }
  }), { threshold: .08 });

  function reveal(root) {
    root.querySelectorAll(".reveal, .divider").forEach((el, i) => { el.style.setProperty("--d", (i % 5) * 70 + "ms"); observer.observe(el); });
  }
  /* Transition : un fondu posé par-dessus la page. On n'anime pas <main> lui-même. */
  function turn() {
    if (reduced) return;
    const leaf = document.createElement("div");
    leaf.className = "page-turn";
    document.body.append(leaf);
    setTimeout(() => leaf.remove(), 700);
  }

  /* Poussière d'or et petites étoiles qui scintillent sur l'image d'accueil. */
  function lights(canvas) {
    const ctx = canvas.getContext("2d");
    const dots = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.5, v: .004 + Math.random() * .014, p: Math.random() * 6.3 }));
    const stars = Array.from({ length: 22 }, () => ({ x: .3 + Math.random() * .7, y: Math.random() * .85, r: 3 + Math.random() * 5, p: Math.random() * 6.3 }));
    let raf = 0;
    const draw = now => {
      const w = canvas.clientWidth, h = canvas.clientHeight, t = now / 1000;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const y = ((d.y - t * d.v) % 1 + 1) % 1, x = d.x + .008 * Math.sin(t * .5 + d.p);
        ctx.fillStyle = `rgba(255,214,130,${.25 + .55 * Math.abs(Math.sin(t * .9 + d.p))})`;
        ctx.beginPath(); ctx.arc(x * w, y * h, d.r, 0, 7); ctx.fill();
      }
      for (const s of stars) {
        const a = Math.max(0, Math.sin(t * 1.3 + s.p)) ** 3;
        if (!a) continue;
        const x = s.x * w, y = s.y * h, r = s.r * (.6 + .4 * a), q = r * .16;
        ctx.fillStyle = `rgba(255,240,196,${a})`; ctx.shadowColor = "#ffc766"; ctx.shadowBlur = 9;
        ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + q, y - q); ctx.lineTo(x + r, y); ctx.lineTo(x + q, y + q);
        ctx.lineTo(x, y + r); ctx.lineTo(x - q, y + q); ctx.lineTo(x - r, y); ctx.lineTo(x - q, y - q); ctx.fill();
        ctx.shadowBlur = 0;
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }

  function fly(from, to) {
    const source = from?.querySelector?.(".binding");
    if (reduced || !source) return;
    const a = source.getBoundingClientRect(), b = to.getBoundingClientRect(), ghost = source.cloneNode(true);
    Object.assign(ghost.style, { position: "fixed", left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px", zIndex: 40, pointerEvents: "none" });
    document.body.append(ghost);
    const dx = b.left - a.left - a.width / 2, dy = b.top - a.top - a.height / 2;
    ghost.animate([
      { transform: "none" },
      { transform: `translate(${dx * .35}px,${dy * .55 - 90}px) rotate(-12deg) scale(.75)`, offset: .45 },
      { transform: `translate(${dx}px,${dy}px) rotate(25deg) scale(.08)`, opacity: .4 }
    ], { duration: 850, easing: "cubic-bezier(.4,0,.3,1)" }).onfinish = () => ghost.remove();
  }

  return { reveal, turn, fly, lights };
})();
