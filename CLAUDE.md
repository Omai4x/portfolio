# Portfolio — notes for Claude

Emmanuel Okechukwu's personal portfolio. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4,
`motion` for scroll reveals, `next-themes` for light/dark, `lucide-react` for UI icons. Deployed on Vercel/Netlify.

## Design direction

Editorial and minimal: serif display type (Instrument Serif), Geist for body, Geist Mono for small labels,
hairline borders, generous whitespace and restrained motion. One accent color (`--accent`).
Light and dark themes both have to look right — colors come from the CSS variables in `app/globals.css`,
never hard-coded hex values in components.

## Content

- Projects: `lib/projects.ts` (featured ones show as large cards; every project gets `/work/<slug>`).
- Experience, education, certifications, languages: `lib/experience.ts` — source of truth is the résumé in `public/resume/`.
- Identity, socials, capabilities, tech stack: `lib/site.ts`.
- Only state facts that come from the user, their résumé or their repos. No invented testimonials, clients or stats.

## Conventions

- Server components by default; `"use client"` only for interactive pieces (theme toggle, mobile menu, filter, copy button, reveal).
- Keep files under ~300 lines; one section per file in `components/sections/`.
- Respect `prefers-reduced-motion`; keep pages statically prerendered.
- Check with `npm run typecheck` and `npm run build`.
