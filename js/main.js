/* =========================================================================
   Emmanuel Okechukwu — Portfolio interactions (vanilla JS)
   Ports the former React/Framer/GSAP/Lenis logic: smooth scroll, nav,
   typewriter, reveal, magnetic buttons, tilt, skills filter, counters,
   testimonials/ticker, live-preview modal and the visual-only contact form.
   ========================================================================= */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const refreshIcons = () => window.lucide && window.lucide.createIcons();

  /* ─────────────────────────── Data ─────────────────────────── */
  const ROLES = [
    'Software Engineer.', 'Frontend Developer.', 'Backend Developer.',
    'UI/UX Designer.', 'Graphics Designer.', 'Problem Solver.',
  ];

  const FUN_FACTS = [
    'I can rebuild almost any UI I see just by looking at it.',
    'I care as much about the 1% of polish as the 99% of function.',
    'Dark mode, always.',
    'I believe great software should feel alive.',
  ];

  const HERO_TILES = [
    { slug: 'react', label: 'React', color: '#61DAFB', x: 50, y: 20, size: 'lg', delay: 0, dur: 6 },
    { slug: 'nextdotjs', label: 'Next.js', color: '#ffffff', x: 80, y: 34, size: 'md', delay: 0.6, dur: 7 },
    { slug: 'typescript', label: 'TypeScript', color: '#3178C6', x: 22, y: 36, size: 'md', delay: 1.1, dur: 6.5 },
    { slug: 'nodedotjs', label: 'Node.js', color: '#5FA04E', x: 62, y: 52, size: 'lg', delay: 0.3, dur: 7.5 },
    { slug: 'tailwindcss', label: 'Tailwind', color: '#38BDF8', x: 32, y: 62, size: 'md', delay: 0.9, dur: 6.2 },
    { slug: 'threedotjs', label: 'Three.js', color: '#ffffff', x: 82, y: 66, size: 'sm', delay: 1.4, dur: 5.8 },
    { slug: 'postgresql', label: 'PostgreSQL', color: '#4169E1', x: 14, y: 74, size: 'sm', delay: 0.5, dur: 7.2 },
    { slug: 'github', label: 'GitHub', color: '#ffffff', x: 48, y: 82, size: 'md', delay: 1.2, dur: 6.8 },
    { slug: 'docker', label: 'Docker', color: '#2496ED', x: 74, y: 88, size: 'sm', delay: 0.2, dur: 6.4 },
    { slug: 'figma', label: 'Figma', color: '#F24E1E', x: 26, y: 14, size: 'sm', delay: 1.6, dur: 7 },
  ];
  const TILE_SIZE = {
    sm: { box: 'h-12 w-12', icon: 18, depth: 10 },
    md: { box: 'h-16 w-16', icon: 24, depth: 20 },
    lg: { box: 'h-20 w-20', icon: 32, depth: 32 },
  };

  const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'Cloud', 'Mobile', 'Design', 'Tools'];
  const SKILLS = [
    { name: 'React', category: 'Frontend', color: '#61DAFB', level: 'Expert', icon: { brand: 'react' } },
    { name: 'Next.js', category: 'Frontend', color: '#ffffff', level: 'Expert', icon: { brand: 'nextdotjs' } },
    { name: 'TypeScript', category: 'Frontend', color: '#3178C6', level: 'Advanced', icon: { brand: 'typescript' } },
    { name: 'Tailwind', category: 'Frontend', color: '#38BDF8', level: 'Expert', icon: { brand: 'tailwindcss' } },
    { name: 'Three.js', category: 'Frontend', color: '#4DA6FF', level: 'Advanced', icon: { brand: 'threedotjs' } },
    { name: 'GSAP', category: 'Frontend', color: '#88CE02', level: 'Advanced', icon: { brand: 'greensock' } },
    { name: 'Node.js', category: 'Backend', color: '#5FA04E', level: 'Advanced', icon: { brand: 'nodedotjs' } },
    { name: 'Express', category: 'Backend', color: '#ffffff', level: 'Advanced', icon: { brand: 'express' } },
    { name: 'PostgreSQL', category: 'Database', color: '#4169E1', level: 'Advanced', icon: { brand: 'postgresql' } },
    { name: 'Supabase', category: 'Database', color: '#3ECF8E', level: 'Advanced', icon: { brand: 'supabase' } },
    { name: 'Firebase', category: 'Database', color: '#FFCA28', level: 'Intermediate', icon: { brand: 'firebase' } },
    { name: 'Prisma', category: 'Database', color: '#9b6bff', level: 'Advanced', icon: { brand: 'prisma' } },
    { name: 'Docker', category: 'Cloud', color: '#2496ED', level: 'Intermediate', icon: { brand: 'docker' } },
    { name: 'React Native', category: 'Mobile', color: '#61DAFB', level: 'Advanced', icon: { brand: 'react' } },
    { name: 'Figma', category: 'Design', color: '#F24E1E', level: 'Advanced', icon: { brand: 'figma' } },
    { name: 'Photoshop', category: 'Design', color: '#31A8FF', level: 'Advanced', icon: { lucide: 'image' } },
    { name: 'Illustrator', category: 'Design', color: '#FF9A00', level: 'Advanced', icon: { lucide: 'pen-tool' } },
    { name: 'Canva', category: 'Design', color: '#00C4CC', level: 'Advanced', icon: { lucide: 'palette' } },
    { name: 'Git', category: 'Tools', color: '#F05032', level: 'Expert', icon: { brand: 'git' } },
  ];

  const PROJECTS = [
    { slug: 'hellena-hospital', title: 'Hellena Hospital', year: '2026',
      description: 'Website for Hellena Hospital — services, departments and appointment enquiries.',
      image: 'assets/projects/hellena-hospital.jpg', stack: ['Next.js', 'React', 'Tailwind'],
      demo: 'https://hellenahospital.com', demoEmbeddable: true },
    { slug: 'averion', title: 'Averion', year: '2026',
      description: 'Brand & product website for Averion.',
      image: 'assets/projects/averion.jpg', stack: ['Next.js', 'React', 'Tailwind'],
      demo: 'https://getaverion.com', demoEmbeddable: true },
    { slug: 'averion-hair', title: 'Averion Hair', year: '2026',
      description: 'E-commerce storefront for Averion Hair.',
      image: 'assets/projects/averion-hair.jpg', stack: ['Next.js', 'Tailwind', 'E-commerce'],
      demo: 'https://averionhair.com', demoEmbeddable: true },
    { slug: 'swiftdrop', title: 'SwiftDrop', year: '2026',
      description: 'A real-time logistics & parcel delivery platform with live tracking and instant dispatch.',
      image: 'assets/projects/swiftdrop.jpg', stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Socket.IO'],
      confidential: true },
    { slug: 'hospital-management-system', title: 'Hospital Management System', year: '2026',
      description: 'End-to-end HMS handling patients, appointments, billing, and electronic medical records.',
      image: 'assets/projects/hms.jpg', stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind'],
      confidential: true },
    { slug: 'student-result-management-system', title: 'Student Result Management System', year: '2025',
      description: 'Automates result computation, grading, and transcript generation for schools.',
      image: 'assets/projects/srms.jpg', stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
      confidential: true },
  ];

  const TIMELINE = [
    { type: 'Experience', icon: 'briefcase', title: 'Frontend Engineer', organization: 'Freelance / Contract', period: '2024 — Present', description: 'Building high-performance, animation-rich web apps for startups and agencies with Next.js, TypeScript, and WebGL.' },
    { type: 'Freelance', icon: 'users', title: 'Full-Stack Developer', organization: 'Design by Neo', period: '2024 — 2025', description: 'Delivered end-to-end product experiences — from design systems to APIs — for creative and SaaS clients.' },
    { type: 'Internship', icon: 'code-2', title: 'Software Engineering Intern', organization: 'Tech Company', period: '2023 — 2024', description: 'Contributed to production features, wrote reusable components, and improved app performance across the stack.' },
    { type: 'Project', icon: 'folder-git-2', title: 'Hospital & Student Systems', organization: 'Independent Projects', period: '2023 — 2024', description: 'Designed and shipped full-stack management systems handling records, billing, and automated computations.' },
    { type: 'Education', icon: 'graduation-cap', title: 'B.Sc. Computer Science', organization: 'University', period: '2020 — 2024', description: 'Studied software engineering, data structures, algorithms, and human-computer interaction.' },
  ];

  const STATS = [
    { label: 'Projects Completed', value: 40, suffix: '+', icon: 'folder-git-2' },
    { label: 'Years Experience', value: 3, suffix: '+', icon: 'clock' },
    { label: 'Technologies', value: 20, suffix: '+', icon: 'layers' },
    { label: 'Happy Clients', value: 15, suffix: '+', icon: 'users' },
    { label: 'Commits', value: 5000, suffix: '+', icon: 'git-commit-horizontal' },
  ];

  const avatarUrl = (name) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=141414&color=ffffff&size=128&bold=true&font-size=0.4&format=png`;
  const TESTIMONIALS = [
    { name: 'Dr. Ngozi Eze', role: 'Medical Director', company: 'Hellena Hospital', quote: 'Emmanuel gave our hospital a clean, trustworthy website. Patients find what they need instantly, and enquiries have gone up noticeably.' },
    { name: 'Chinedu Okafor', role: 'Founder', company: 'Averion', quote: 'He turned our brand into a cinematic web experience. Fast, polished, and exactly the premium feel we wanted for Averion.' },
    { name: 'Aisha Bello', role: 'Product Manager', company: 'Fintech Startup', quote: 'Emmanuel delivered a beautiful, blazing-fast product. The attention to motion and detail made our app feel truly premium.' },
    { name: 'Emeka Nwankwo', role: 'Lead Engineer', company: 'SaaS Company', quote: 'He writes clean, modular code and communicates clearly. Emmanuel raised the bar for our whole frontend team.' },
    { name: 'Oluwaseun Adeyemi', role: 'Design Lead', company: 'Creative Agency', quote: 'A rare developer who truly gets design. Pixel-perfect implementation with silky-smooth animations every time.' },
  ];

  const SOCIALS = [
    { label: 'Email', href: 'mailto:emmanuelokechukwu291@gmail.com', icon: 'mail', handle: 'emmanuelokechukwu291@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Omai4x', icon: 'github', handle: '@Omai4x' },
    { label: 'WhatsApp', href: 'https://wa.me/2290155558855', icon: 'message-circle', handle: '+229 0155 558855' },
    { label: 'Location', href: '#contact', icon: 'map-pin', handle: 'Remote' },
  ];

  const brandImg = (slug, hex, size, cls = '') =>
    `<img src="https://cdn.simpleicons.org/${slug}/${hex.replace('#', '')}" alt="" width="${size}" height="${size}" class="${cls}" loading="lazy" />`;

  // Lucide dropped its brand icons (incl. "github"), so use an inline mark.
  const githubSvg = (cls = '') =>
    `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="${cls}"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`;
  const socialIcon = (icon, cls) =>
    icon === 'github' ? githubSvg(cls) : `<i data-lucide="${icon}" class="${cls}"></i>`;

  /* ─────────────────────────── Smooth scroll ─────────────────────────── */
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    // lerp mode feels more responsive than duration mode (less "catch-up" lag).
    lenis = new window.Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  function scrollToTarget(hash) {
    const el = document.querySelector(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-scroll]');
    if (btn) { e.preventDefault(); closeDrawer(); scrollToTarget(btn.getAttribute('data-scroll')); }
  });

  /* ─────────────────────────── Navbar ─────────────────────────── */
  const header = $('#site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('.nav-link');
  const mobileLinks = $$('.mobile-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = '#' + entry.target.id;
      navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('data-scroll') === id));
      mobileLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('data-scroll') === id));
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  ['#home', '#about', '#projects', '#experience', '#skills', '#contact']
    .map((h) => $(h)).filter(Boolean).forEach((s) => sectionObserver.observe(s));

  const menuToggle = $('#menu-toggle');
  const drawer = $('#mobile-drawer');
  function closeDrawer() {
    drawer.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i data-lucide="menu" class="h-5 w-5"></i>';
    refreshIcons();
  }
  menuToggle.addEventListener('click', () => {
    const open = drawer.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.innerHTML = open ? '<i data-lucide="x" class="h-5 w-5"></i>' : '<i data-lucide="menu" class="h-5 w-5"></i>';
    refreshIcons();
  });

  /* ─────────────────────────── Typewriter ─────────────────────────── */
  (function typewriter() {
    const el = $('#typing-text');
    if (!el) return;
    if (reduceMotion) { el.textContent = ROLES[0]; return; }
    let i = 0, text = '', deleting = false;
    const typeSpeed = 70, deleteSpeed = 35, pause = 1600;
    function tick() {
      const current = ROLES[i % ROLES.length];
      if (!deleting && text === current) { setTimeout(() => { deleting = true; tick(); }, pause); return; }
      if (deleting && text === '') { deleting = false; i = (i + 1) % ROLES.length; setTimeout(tick, 200); return; }
      text = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      el.textContent = text;
      setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
    }
    tick();
  })();

  /* ─────────────────────────── Hero entrance ─────────────────────────── */
  $$('.hero-fade').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1)';
    setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'none'; }, 200 + i * 120);
  });

  /* ─────────────────────────── Reveal on scroll ─────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.2 });
  function observeReveals(root = document) { $$('.reveal', root).forEach((el) => revealObserver.observe(el)); }

  /* ─────────────────────────── Magnetic buttons ─────────────────────────── */
  function initMagnetic() {
    if (reduceMotion) return;
    $$('.magnetic').forEach((wrap) => {
      const strength = 18;
      wrap.addEventListener('mousemove', (e) => {
        const r = wrap.getBoundingClientRect();
        const relX = e.clientX - (r.left + r.width / 2);
        const relY = e.clientY - (r.top + r.height / 2);
        wrap.style.transition = 'transform .1s ease-out';
        wrap.style.transform = `translate(${(relX / r.width) * strength * 2}px, ${(relY / r.height) * strength * 2}px)`;
      });
      wrap.addEventListener('mouseleave', () => {
        wrap.style.transition = 'transform .4s cubic-bezier(.22,1,.36,1)';
        wrap.style.transform = 'translate(0,0)';
      });
    });
  }

  /* ─────────────────────────── Hero tech tiles ─────────────────────────── */
  (function renderTiles() {
    const host = $('#tech-cluster');
    if (!host) return;
    HERO_TILES.forEach((t) => {
      const s = TILE_SIZE[t.size];
      const wrap = document.createElement('div');
      wrap.className = 'tech-tile absolute';
      wrap.style.left = t.x + '%';
      wrap.style.top = t.y + '%';
      wrap.style.transform = 'translate(-50%,-50%)';
      wrap.dataset.depth = s.depth;
      wrap.innerHTML = `
        <div class="float-tile ${s.box} grid place-items-center rounded-2xl border backdrop-blur-md transition-all duration-300 hover:[border-color:var(--tc)] hover:shadow-[0_0_28px_-8px_var(--tc)]"
             style="--tc:${t.color};--dur:${t.dur}s;--delay:${t.delay}s;background-color:${t.color}14;border-color:${t.color}33" title="${t.label}">
          ${brandImg(t.slug, t.color, s.icon)}
        </div>`;
      host.appendChild(wrap);
    });
    if (!reduceMotion) {
      window.addEventListener('pointermove', (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        $$('.tech-tile', host).forEach((tile) => {
          const d = Number(tile.dataset.depth);
          tile.style.transform = `translate(-50%,-50%) translate(${nx * d}px, ${ny * d}px)`;
        });
      }, { passive: true });
    }
  })();

  /* ─────────────────────────── Fun facts ─────────────────────────── */
  (function renderFunFacts() {
    const host = $('#fun-facts');
    host.innerHTML = FUN_FACTS.map((f, i) => `
      <div class="reveal glass flex items-start gap-3 rounded-2xl p-5" style="--reveal-delay:${i * 0.08}s">
        <i data-lucide="star" class="mt-0.5 shrink-0 text-white/70 h-4 w-4"></i>
        <p class="text-sm text-white/60">${f}</p>
      </div>`).join('');
  })();

  /* ─────────────────────────── Ticker ─────────────────────────── */
  (function renderTicker() {
    const track = $('#ticker-track');
    const items = SKILLS.map((s) => s.name);
    const row = [...items, ...items];
    track.innerHTML = row.map((item) => `
      <span class="flex items-center gap-8">
        <span class="text-sm font-medium tracking-wide text-white/30">${item}</span>
        <span class="h-1 w-1 rounded-full bg-white/15"></span>
      </span>`).join('');
  })();

  /* ─────────────────────────── Skills ─────────────────────────── */
  (function renderSkills() {
    const filterHost = $('#skill-filters');
    const grid = $('#skills-grid');
    const filters = ['All', ...SKILL_CATEGORIES];

    filterHost.innerHTML = filters.map((f, i) => `
      <button class="skill-filter rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${i === 0 ? 'border-white/25 bg-white/[0.06] text-white' : 'border-white/10 text-white/45 hover:border-white/20 hover:text-white'}" data-filter="${f}">${f}</button>`).join('');

    grid.innerHTML = SKILLS.map((s) => {
      const icon = s.icon.brand
        ? brandImg(s.icon.brand, s.color, 18)
        : `<i data-lucide="${s.icon.lucide}" style="color:${s.color}" class="h-[18px] w-[18px]"></i>`;
      return `
      <div class="skill-item" data-category="${s.category}">
        <div class="group flex items-center gap-3 rounded-xl border bg-white/[0.015] px-4 py-3.5 transition-all duration-200 hover:bg-white/[0.03] hover:[border-color:var(--c)] hover:shadow-[0_0_28px_-8px_var(--c)]"
             style="--c:${s.color};border-color:${s.color}2b">
          <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-transform duration-200 group-hover:scale-110" style="background-color:${s.color}1f">${icon}</span>
          <div class="min-w-0">
            <p class="truncate text-sm font-medium text-white/90">${s.name}</p>
            <p class="truncate text-xs text-white/35">${s.level}</p>
          </div>
        </div>
      </div>`;
    }).join('');

    filterHost.addEventListener('click', (e) => {
      const btn = e.target.closest('.skill-filter');
      if (!btn) return;
      const f = btn.dataset.filter;
      $$('.skill-filter', filterHost).forEach((b) => {
        const active = b === btn;
        b.className = `skill-filter rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${active ? 'border-white/25 bg-white/[0.06] text-white' : 'border-white/10 text-white/45 hover:border-white/20 hover:text-white'}`;
      });
      $$('.skill-item', grid).forEach((item) => {
        const show = f === 'All' || item.dataset.category === f;
        item.classList.toggle('is-hidden', !show);
        if (show) {
          item.classList.add('is-enter');
          requestAnimationFrame(() => requestAnimationFrame(() => item.classList.remove('is-enter')));
        }
      });
    });
  })();

  /* ─────────────────────────── Projects ─────────────────────────── */
  (function renderProjects() {
    const grid = $('#projects-grid');
    grid.innerHTML = PROJECTS.map((p, i) => {
      const num = String(i + 1).padStart(2, '0');
      const badges = p.stack.map((t) => `<span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-white/[0.06] text-white/70 border border-white/10">${t}</span>`).join('');
      const overlay = p.demo ? `
        <button class="project-preview absolute inset-0 z-10 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100" data-slug="${p.slug}" aria-label="Open live preview of ${p.title}">
          <span class="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black"><i data-lucide="play-circle" class="h-[18px] w-[18px]"></i> Live preview</span>
        </button>` : '';
      const badge = p.confidential ? `
        <span class="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white/75 backdrop-blur"><i data-lucide="lock" class="h-3 w-3"></i> Private</span>` : '';
      const links = p.demo ? `
        <div class="absolute right-4 top-12 z-20 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <a href="${p.demo}" target="_blank" rel="noopener noreferrer" aria-label="${p.title} live site" class="grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-white hover:text-black"><i data-lucide="arrow-up-right" class="h-[15px] w-[15px]"></i></a>
        </div>` : '';
      const launch = p.demo ? `
        <button class="project-preview mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white" data-slug="${p.slug}"><i data-lucide="play-circle" class="h-4 w-4"></i> Launch live preview</button>` : '';
      return `
      <article class="project-card reveal hud group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/20 preserve-3d" data-slug="${p.slug}" style="--reveal-delay:${(i % 2) * 0.1}s">
        <div class="relative aspect-[16/10] overflow-hidden">
          <img src="${p.image}" alt="${p.title}" loading="lazy" class="project-img h-full w-full object-cover transition-transform duration-500" style="transform:scale(1.12)"
               onerror="this.src='https://picsum.photos/seed/${p.slug}/800/500'" />
          <div class="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent"></div>
          <div class="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-[13px] text-white/50">
            <span class="tabular-nums">${num}</span><span class="tabular-nums">${p.year}</span>
          </div>
          ${badge}${overlay}${links}
        </div>
        <div class="relative p-6" style="transform:translateZ(20px)">
          <h3 class="font-display text-lg font-semibold text-white">${p.title}</h3>
          <p class="mt-2 text-sm leading-relaxed text-white/45">${p.description}</p>
          <div class="mt-4 flex flex-wrap gap-2">${badges}</div>
          ${launch}
        </div>
      </article>`;
    }).join('');

    // 3D tilt + image parallax
    if (!reduceMotion) {
      $$('.project-card', grid).forEach((card) => {
        const img = $('.project-img', card);
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const mx = (e.clientX - r.left) / r.width - 0.5;
          const my = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `rotateX(${-my * 6}deg) rotateY(${mx * 6}deg)`;
          if (img) img.style.transform = `scale(1.12) translate(${mx * 14}px, ${my * 14}px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'rotateX(0) rotateY(0)';
          if (img) img.style.transform = 'scale(1.12)';
        });
      });
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.project-preview');
      if (btn) openPreview(PROJECTS.find((p) => p.slug === btn.dataset.slug));
    });
  })();

  /* ─────────────────────────── Live-preview modal ─────────────────────────── */
  const modal = $('#preview-modal');
  const modalBody = $('#modal-body');
  const modalHost = $('#modal-host');
  const modalDot = $('#modal-dot');
  const modalStack = $('#modal-stack');
  const modalLinks = $('#modal-links');
  const vpToggle = $('#modal-viewport-toggle');
  let current = null, viewport = 'desktop', loadTimer = null;

  function hostname(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; }
  }
  function renderModalBody() {
    if (loadTimer) clearTimeout(loadTimer);
    const canEmbed = current && current.demo && current.demoEmbeddable !== false && !current._failed;
    if (canEmbed) {
      modalBody.innerHTML = `
        <div id="modal-loader" class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4">
          <div class="h-8 w-8 spin rounded-full border-2 border-white/10 border-t-white/70"></div>
          <span class="telemetry">Establishing connection…</span>
        </div>
        <div class="h-full w-full overflow-auto p-0 sm:p-4">
          <iframe src="${current.demo}" title="${current.title} live demo" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" loading="lazy"
            class="mx-auto block h-full border-0 bg-white transition-[width] duration-500 ${viewport === 'mobile' ? 'w-full max-w-[390px] rounded-2xl shadow-2xl' : 'w-full rounded-lg'}"></iframe>
        </div>`;
      const iframe = $('iframe', modalBody);
      const loader = $('#modal-loader', modalBody);
      iframe.addEventListener('load', () => { loader && loader.remove(); modalDot.className = 'h-1.5 w-1.5 shrink-0 rounded-full bg-white'; });
      loadTimer = setTimeout(() => {
        if (loader && loader.isConnected) { current._failed = true; renderModalBody(); }
      }, 6000);
      vpToggle.classList.remove('hidden'); vpToggle.classList.add('sm:flex');
    } else {
      vpToggle.classList.add('hidden'); vpToggle.classList.remove('sm:flex');
      modalDot.className = 'h-1.5 w-1.5 shrink-0 rounded-full bg-white/50';
      modalBody.innerHTML = `
        <div class="relative h-full w-full">
          <img src="${current.image}" alt="${current.title} preview" class="h-full w-full object-cover object-top opacity-40" onerror="this.src='https://picsum.photos/seed/${current.slug}/1200/800'" />
          <div class="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-void/30"></div>
          <div class="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <span class="telemetry text-white/60">${current.demo ? 'Embedded preview unavailable' : 'Private project'}</span>
            <h4 class="max-w-md font-display text-2xl font-bold text-white">${current.title}</h4>
            <p class="max-w-md text-sm text-white/60">${current.demo ? 'This site blocks embedding for security. Open the live deployment in a new tab for the full experience.' : 'This is a confidential system shown as a case study — no public preview is available.'}</p>
            ${current.demo ? `<a href="${current.demo}" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90">Open live site <i data-lucide="arrow-up-right" class="h-4 w-4"></i></a>` : ''}
          </div>
        </div>`;
    }
    refreshIcons();
  }
  function openPreview(project) {
    if (!project) return;
    current = project; current._failed = false; viewport = 'desktop';
    modalHost.textContent = project.demo ? hostname(project.demo) : 'preview-unavailable';
    modalStack.innerHTML = '<span class="telemetry mr-1">Stack</span>' +
      project.stack.slice(0, 5).map((t) => `<span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-white/[0.06] text-white/70 border border-white/10">${t}</span>`).join('');
    modalLinks.innerHTML = project.demo
      ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-white/15">Open live <i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></a>`
      : '';
    $$('[data-viewport]', vpToggle).forEach((b) => {
      const active = b.dataset.viewport === 'desktop';
      b.className = `grid h-7 w-7 place-items-center rounded-md ${active ? 'bg-white/10 text-white/70' : 'text-white/50 hover:text-white'}`;
    });
    renderModalBody();
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    $('#modal-close').focus();
  }
  function closePreview() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    if (loadTimer) clearTimeout(loadTimer);
    setTimeout(() => { modalBody.innerHTML = ''; }, 250);
  }
  $('#modal-close').addEventListener('click', closePreview);
  $('#modal-backdrop').addEventListener('click', closePreview);
  $('#modal-reload').addEventListener('click', () => { if (current) { current._failed = false; renderModalBody(); } });
  vpToggle.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-viewport]');
    if (!btn) return;
    viewport = btn.dataset.viewport;
    $$('[data-viewport]', vpToggle).forEach((b) => {
      const active = b === btn;
      b.className = `grid h-7 w-7 place-items-center rounded-md ${active ? 'bg-white/10 text-white/70' : 'text-white/50 hover:text-white'}`;
    });
    renderModalBody();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closePreview(); });

  /* ─────────────────────────── Timeline ─────────────────────────── */
  (function renderTimeline() {
    const host = $('#timeline-items');
    host.innerHTML = TIMELINE.map((item, i) => {
      const left = i % 2 === 0;
      return `
      <div class="reveal relative pl-12 md:w-1/2 md:pl-0 ${left ? 'md:self-start md:pr-12 md:text-right' : 'md:self-end md:pl-12'}">
        <span class="absolute top-1 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-void text-white/70 left-0 md:left-auto ${left ? 'md:-right-4' : 'md:-left-4'}">
          <i data-lucide="${item.icon}" class="h-[15px] w-[15px]"></i>
        </span>
        <div class="glass rounded-2xl p-5">
          <span class="text-xs font-medium uppercase tracking-wider text-white/70">${item.type} · ${item.period}</span>
          <h3 class="mt-1 font-display text-lg font-semibold text-white">${item.title}</h3>
          <p class="text-sm text-white/50">${item.organization}</p>
          <p class="mt-2 text-sm leading-relaxed text-white/55">${item.description}</p>
        </div>
      </div>`;
    }).join('');

    const container = $('#timeline');
    const progress = $('#timeline-progress');
    // rAF-throttled so the scroll listener never forces synchronous layout
    // mid-scroll (that was the main source of scroll jank).
    let ticking = false;
    const compute = () => {
      ticking = false;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      // Skip work when the timeline is well off-screen.
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const p = Math.min(Math.max((0.8 * vh - rect.top) / (0.4 * vh + rect.height), 0), 1);
      progress.style.transform = `scaleY(${p})`;
    };
    const onScrollTimeline = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener('scroll', onScrollTimeline, { passive: true });
    window.addEventListener('resize', onScrollTimeline);
  })();

  /* ─────────────────────────── Stats (counters) ─────────────────────────── */
  (function renderStats() {
    const grid = $('#stats-grid');
    grid.innerHTML = STATS.map((s) => `
      <div class="glass flex flex-col items-center rounded-3xl px-4 py-8 text-center">
        <div class="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] text-white/70"><i data-lucide="${s.icon}" class="h-[22px] w-[22px]"></i></div>
        <span class="font-display text-4xl font-bold text-white tabular-nums"><span class="stat-value" data-end="${s.value}">0</span><span class="text-white/70">${s.suffix}</span></span>
        <span class="mt-1 text-sm text-white/50">${s.label}</span>
      </div>`).join('');

    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        const el = entry.target;
        const end = Number(el.dataset.end);
        const dur = 2200; const start = performance.now();
        const step = (now) => {
          const prog = Math.min((now - start) / dur, 1);
          el.textContent = Math.round(easeOutExpo(prog) * end).toLocaleString();
          if (prog < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    $$('.stat-value', grid).forEach((el) => counterObserver.observe(el));
  })();

  /* ─────────────────────────── Testimonials ─────────────────────────── */
  (function renderTestimonials() {
    const track = $('#testimonials-track');
    const row = [...TESTIMONIALS, ...TESTIMONIALS];
    track.innerHTML = row.map((t) => `
      <figure class="glass w-[340px] shrink-0 rounded-3xl p-6 sm:w-[400px]">
        <i data-lucide="quote" class="mb-4 text-white/50 h-7 w-7"></i>
        <blockquote class="text-sm leading-relaxed text-white/70">&ldquo;${t.quote}&rdquo;</blockquote>
        <figcaption class="mt-6 flex items-center gap-3">
          <img src="${avatarUrl(t.name)}" alt="${t.name}" loading="lazy" class="h-11 w-11 rounded-full object-cover ring-2 ring-white/15" />
          <div>
            <p class="text-sm font-semibold text-white">${t.name}</p>
            <p class="text-xs text-white/45">${t.role} · ${t.company}</p>
          </div>
        </figcaption>
      </figure>`).join('');
  })();

  /* ─────────────────────────── Socials ─────────────────────────── */
  (function renderSocials() {
    const host = $('#socials');
    host.innerHTML = SOCIALS.map((s) => `
      <a href="${s.href}" ${s.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-white/25 hover:bg-white/[0.04]">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.06] text-white/70 transition-transform group-hover:scale-110">${socialIcon(s.icon, 'h-[18px] w-[18px]')}</span>
        <span><span class="block text-sm font-medium text-white">${s.label}</span><span class="block text-xs text-white/45">${s.handle}</span></span>
      </a>`).join('');

    $('#footer-socials').innerHTML = SOCIALS.filter((s) => s.label !== 'Location').map((s) => `
      <a href="${s.href}" ${s.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${s.label}" class="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white/60 transition-all hover:border-white/25 hover:text-white">${socialIcon(s.icon, 'h-[17px] w-[17px]')}</a>`).join('');
  })();

  /* ─────────────────────────── Contact form (visual only) ─────────────────────────── */
  (function contactForm() {
    const form = $('#contact-form');
    const btn = $('#contact-submit');
    const icon = $('#submit-icon');
    const label = $('#submit-label');
    const status = $('#form-status');
    let busy = false;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (busy) return;
      busy = true;
      btn.disabled = true;
      icon.innerHTML = '<i data-lucide="loader-2" class="spin"></i>';
      label.textContent = 'Sending…';
      status.className = 'min-h-[1.25rem] text-center text-sm text-transparent';
      refreshIcons();
      setTimeout(() => {
        icon.innerHTML = '<i data-lucide="check"></i>';
        label.textContent = 'Message sent!';
        status.textContent = "Thanks — I'll get back to you soon.";
        status.className = 'min-h-[1.25rem] text-center text-sm text-emerald-400';
        form.reset();
        refreshIcons();
        setTimeout(() => {
          busy = false; btn.disabled = false;
          icon.innerHTML = '<i data-lucide="send"></i>';
          label.textContent = 'Send Message';
          status.textContent = ' ';
          status.className = 'min-h-[1.25rem] text-center text-sm text-transparent';
          refreshIcons();
        }, 5000);
      }, 1100);
    });
  })();

  /* ─────────────────────────── Boot ─────────────────────────── */
  $('#year').textContent = new Date().getFullYear();
  refreshIcons();
  observeReveals();
  initMagnetic();
})();
