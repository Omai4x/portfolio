/* =========================================================================
   2D-canvas ambient background — drifting dust + twinkling starfield with
   pointer parallax. Tuned to stay cheap on the main thread so it never
   competes with smooth scrolling (fewer points, fillRect, capped DPR).
   ========================================================================= */
(function () {
  'use strict';

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0, h = 0, dpr = 1;
  let particles = [];
  let stars = [];
  let running = true;

  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };

  const isMobile = () => window.innerWidth < 768;

  function counts() {
    if (reduced) return { p: 160, s: 120 };
    return isMobile() ? { p: 260, s: 140 } : { p: 440, s: 200 };
  }

  function seed() {
    const { p, s } = counts();
    particles = new Array(p).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.4 + Math.random() * 0.6,          // depth → size + parallax
      size: 1 + Math.round(Math.random()),   // 1–2px squares (cheap)
      speed: 0.1 + Math.random() * 0.3,      // upward drift
      o: 0.14 + Math.random() * 0.3,
    }));
    stars = new Array(s).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() < 0.5 ? 1 : 2,
      base: 0.22 + Math.random() * 0.45,
      tw: Math.random() * Math.PI * 2,
      tws: 0.4 + Math.random() * 1.1,
    }));
  }

  function resize() {
    // Cap DPR at 1.5 — halves fill cost vs 2x on retina with no visible loss.
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  let t = 0;
  function frame() {
    if (!running) return;
    t += 0.016;
    eased.x += (pointer.x - eased.x) * 0.045;
    eased.y += (pointer.y - eased.y) * 0.045;

    ctx.clearRect(0, 0, w, h);

    // ── Starfield ──
    const sx = eased.x * 8, sy = eased.y * 6;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const op = st.base + Math.sin(t * st.tws + st.tw) * 0.16;
      ctx.globalAlpha = op > 0 ? op * 0.8 : 0;
      ctx.fillRect(st.x + sx, st.y + sy, st.size, st.size);
    }

    // ── Dust particles ──
    ctx.fillStyle = '#8a8f99';
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      if (!reduced) {
        pt.y -= pt.speed;
        if (pt.y < -4) { pt.y = h + 4; pt.x = Math.random() * w; }
      }
      ctx.globalAlpha = pt.o;
      ctx.fillRect(pt.x + eased.x * 24 * pt.z, pt.y + eased.y * 16 * pt.z, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(frame);
  }

  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });

  resize();
  requestAnimationFrame(frame);
})();
