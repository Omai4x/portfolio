# Emmanuel Okechukwu · Portfolio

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

## SEO and environment variables

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The public address, e.g. `https://your-domain.com`. Optional on Vercel/Netlify, which supply their production URL automatically; set it once you use a custom domain. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | The code from Google Search Console's "HTML tag" verification. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional form service URL (e.g. Formspree) so the contact form sends without opening an email app. |

After the first deploy, add the site in Google Search Console and submit `/sitemap.xml`.

## Editing content

| What | Where |
| --- | --- |
| Projects (title, summary, highlights, stack, links, screenshot, logo) | `lib/projects.ts` (English), `lib/projects-fr.ts` (French copy) |
| Experience, education, certifications, languages | `lib/experience.ts` (per language) |
| Name, email, socials, nav, tech stack, NeoWeb / Techlix / studio | `lib/site.ts` |
| All interface and page text | `lib/i18n/en.ts` and `lib/i18n/fr.ts` |

- The site is in English and French: every page lives at `/en/...` and `/fr/...`, and `/` redirects to `/en`.
- Pages: home, `/work` (featured), `/projects` (full index), `/about`, `/services`, `/experience`, `/contact`, and `/work/<slug>` for every project.
- A project is featured when `featured: true`. Screenshots go in `public/projects/`, logos in `public/logos/`. A project without an `image` gets a cover in its `tint` color with its logo.
- Portrait: `public/portrait/emmanuel.jpg`. Résumé: `public/resume/emmanuel-okechukwu-resume.pdf`.

## Structure

```
app/[lang]/          layout (loader, header, footer), home and one folder per page, /work/[slug]
app/                 global styles, sitemap, robots, OG image, icon
components/          header, language switch, loader, theme toggle, page header, project cover and logo
components/sections/ hero, ticker, work, project index, about, studio, services, experience, contact
lib/                 content (site, projects, experience), i18n dictionaries, page helpers
public/              images, logos, portrait, résumé
```
