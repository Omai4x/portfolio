# Emmanuel Okechukwu — Portfolio

Personal portfolio built with **Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4**.
Editorial, minimal design with light and dark themes (follows the system setting, with a toggle).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page is prerendered)
npm run typecheck
```

## Deploy (Vercel or Netlify)

Import the repository; the defaults work with no build settings. Then set one environment variable:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

It's used for canonical URLs, the sitemap, `robots.txt` and Open Graph images.

## Editing content

| What | Where |
| --- | --- |
| Projects (title, summary, highlights, stack, links, screenshot) | `lib/projects.ts` |
| Experience timeline | `lib/experience.ts` |
| Name, email, socials, capabilities, tech stack | `lib/site.ts` |
| Page copy (hero, about, contact) | `components/sections/*.tsx` |

- A project is shown in **Selected work** when `featured: true`; every project appears in the index and gets its own page at `/work/<slug>`.
- Project screenshots go in `public/projects/`. A project with no `image` gets a typographic cover in its `tint` color.
- Portrait: `public/portrait/emmanuel.jpg`. Résumé: `public/resume/emmanuel-okechukwu-resume.pdf`.

## Structure

```
app/                 layout, home page, /work/[slug], sitemap, robots, OG image, icon
components/          header, footer, theme toggle, project cover, reveal animation
components/sections/ hero, featured work + project index, about, experience, contact
lib/                 content data (site, projects, experience)
public/              images, portrait, résumé
```
