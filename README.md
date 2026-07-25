# Emmanuel Okechukwu — Portfolio

A cinematic, dark-mode developer portfolio built with **plain HTML, CSS, and JavaScript** — no build step, no framework. Converted from an earlier Next.js/React app while preserving the design and interactions.

## Run locally

It's a static site — just serve the folder:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000. (Open with a server rather than `file://` so absolute paths like `/css/styles.css` resolve.)

## Deploy

Drop the whole folder on any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3). No configuration or build command needed.

## Structure

```
index.html        # the whole page (markup + SEO/meta + Tailwind config + JSON-LD)
css/styles.css    # component classes, keyframes, reveal & nav styles
js/main.js        # data + rendering + all interactions
js/background.js  # 2D-canvas particle/star background
assets/           # portrait, logo, project screenshots, résumé, og image
favicon.svg  robots.txt  sitemap.xml
```

## How it works

- **Styling** — [Tailwind CSS](https://tailwindcss.com) **precompiled** to a small static `css/tailwind.css` (only the classes actually used) for fast, render-blocking-free loads. Theme lives in `tailwind.config.js`; bespoke classes (`.glass`, `.hud`, reveal, nav) live in `css/styles.css`.
- **Fonts** — Geist + Geist Mono from Google Fonts.
- **Icons** — [Lucide](https://lucide.dev) (`<i data-lucide="…">`) for UI icons; [Simple Icons](https://simpleicons.org) CDN for brand logos.
- **Smooth scroll** — [Lenis](https://github.com/darkroomengineering/lenis) via CDN.
- **Interactions** (`js/main.js`) — typewriter, scroll reveals (IntersectionObserver), magnetic buttons, 3D card tilt, skills filter, animated counters, live-preview modal, and marquees. All respect `prefers-reduced-motion`.
- **Background** (`js/background.js`) — a 2D `<canvas>` of drifting dust + a twinkling starfield with pointer parallax.

## Editing content

All content lives in two places:

- **Text-heavy sections** (hero, about, headings, contact) — edit directly in `index.html`.
- **Repeating lists** (skills, projects, timeline, stats, testimonials, socials, hero tech tiles) — edit the data arrays near the top of `js/main.js`.

To swap images, replace files in `assets/` (keep the same names) or update the paths in the data arrays.

### Rebuilding the CSS

If you **add or remove Tailwind classes** (in `index.html` or `js/main.js`), regenerate the stylesheet:

```bash
npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o css/tailwind.css --minify
```

You only need this when class usage changes — the site otherwise runs with no build step.

### Contact form

The form is **visual-only** — on submit it shows a success state but does not send. To make it live, point the `<form>` at a service like [Formspree](https://formspree.io) or wire up your own endpoint in the `contactForm()` handler in `js/main.js`.
