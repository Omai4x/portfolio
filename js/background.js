/* =========================================================================
   2D-canvas ambient background — drifting dust + twinkling starfield with
   pointer parallax. Ports the former React-Three-Fiber Particles/Stars/Scene.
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

  // Pointer, normalized to -1..1, eased for soft parallax.
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };

  function isMobile() { return window.innerWidth < 768; }

  function counts() {
    if (reduced) return { p: 220, s: 160 };
    return isMobile() ? { p: 380, s: 200 } : { p: 850, s: 320 };
  }

  function seed() {
    const { p, s } = counts();
    particles = new Array(p).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.3 + Math.random() * 0.7,               // depth → size + parallax
      r: 0.4 + Math.random() * 1.1,
      speed: (0.12 + Math.random() * 0.35),        // upward drift (px/frame-ish)
      o: 0.15 + Math.random() * 0.35,
    }));
    stars = new Array(s).fill(0).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.3 + Math.random() * 0.9,
      base: 0.25 + Math.random() * 0.5,
      tw: Math.random() * Math.PI * 2,             // twinkle phase
      tws: 0.4 + Math.random() * 1.2,
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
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

    // Ease pointer toward target for gentle camera-like parallax.
    eased.x += (pointer.x - eased.x) * 0.04;
    eased.y += (pointer.y - eased.y) * 0.04;

    ctx.clearRect(0, 0, w, h);

    // ── Starfield (far, slowly twinkling) ──
    const sx = eased.x * 8, sy = eased.y * 6;
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const op = st.base + Math.sin(t * st.tws + st.tw) * 0.18;
      ctx.globalAlpha = Math.max(0, op) * 0.8;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(st.x + sx, st.y + sy, st.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── Dust particles (drift up, wrap, pointer parallax by depth) ──
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      if (!reduced) {
        pt.y -= pt.speed;
        if (pt.y < -4) { pt.y = h + 4; pt.x = Math.random() * w; }
      }
      const px = pt.x + eased.x * 26 * pt.z;
      const py = pt.y + eased.y * 18 * pt.z;
      ctx.globalAlpha = pt.o;
      ctx.fillStyle = '#8a8f99';
      ctx.beginPath();
      ctx.arc(px, py, pt.r * pt.z + 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    requestAnimationFrame(frame);
  }

  // ── Events ──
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
