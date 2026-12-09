# Portfolio · notes for Claude

Emmanuel Okechukwu's personal portfolio. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4,
`motion` for scroll reveals, `next-themes` for light/dark, `lucide-react` for UI icons. Deployed on Vercel/Netlify.

## Design direction

Bold and flat: Bricolage Grotesque for display type, Geist for body, Geist Mono for small labels,
hairline borders, panels and oversized type. One accent color (`--accent`, teal). No gradients, glows,
aurora backgrounds, outline text or spinning borders. Both light and dark themes have to look right:
colors come from the CSS variables in `app/globals.css`, never hard-coded hex values in components
(the Glitch & Gloom studio panel is the one deliberate exception; it always uses the studio's dark look).
The navbar mark is the NeoWeb Services logo; the wordmark reads "Emmanuel.Dev".

## Routing and languages

- Everything lives under `app/[lang]` (`en`, `fr`). `/` redirects to `/en`, and paths without a prefix redirect to the English page (`next.config.ts`).
- Each nav item has its own page: work, projects, about, services, experience, contact. Project pages live at `/[lang]/work/<slug>`.
- UI text is in `lib/i18n/en.ts` and `fr.ts` (the French dictionary must match the English shape). Project copy in French is in `lib/projects-fr.ts`.
- Components take `lang` and `t` props. Build links with `href(lang, path)`, and use `resolveLang`/`pageMeta` from `lib/page.ts` in pages.
- `components/loader.tsx` is the loading screen shown on every load and internal page switch (skipped for reduced motion).

## Content

- Articles: `lib/articles.ts` (English; every fact must come from the project or its repo).
- Projects: `lib/projects.ts` (featured ones show as large cards; every project gets `/work/<slug>`).
- Experience, education, certifications, languages: `lib/experience.ts` (per locale); the source of truth is the résumé in `public/resume/`.
- Identity, socials, nav, tech stack, NeoWeb / Techlix / studio info: `lib/site.ts`. Capabilities and workflow text: the dictionaries.
- Only state facts that come from the user, their résumé or their repos. No invented testimonials, clients or stats.

## Conventions

- Server components by default; `"use client"` only for interactive pieces (theme toggle, mobile menu, filter, copy button, reveal).
- Keep files under ~300 lines; one section per file in `components/sections/`.
- Respect `prefers-reduced-motion`; keep pages statically prerendered.
- Check with `npm run typecheck` and `npm run build`.
