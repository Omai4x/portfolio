# Assets — how to replace the placeholders

Drop your real files at these exact paths (keep the file names or update
`constants/site.ts` and `constants/projects.ts` accordingly).

| What | Path | Notes |
| --- | --- | --- |
| Hero video (living portrait) | `hero/hero.mp4` | ✅ already added. Muted, autoplay-safe, ~1080p, loopable. |
| Hero poster (first frame) | `hero/poster.svg` → replace with `poster.jpg` | Shown before the video loads / on reduced-motion. Then set `heroPoster` in `constants/site.ts`. |
| Portrait photo | `portrait/portrait.jpg` | Used in the About card. Portrait ratio (3:4). Falls back gracefully if missing. |
| Résumé | `resume/emmanuel-okechukwu-resume.pdf` | Replace the placeholder PDF with your real résumé. |
| Project screenshots | `projects/<slug>.jpg` | `swiftdrop.jpg`, `hms.jpg`, `srms.jpg`, `design-by-neo.jpg`. Auto-fallback to a placeholder image if missing. |
| Social/OG image | `og.svg` → replace with `og.jpg` (1200×630) | For link previews. Then update `ogImage` in `constants/site.ts`. |

## Content lives in `/constants`
- `site.ts` — name, roles, email, location, asset paths, nav items
- `projects.ts` — project cards (title, description, stack, GitHub, demo)
- `skills.ts` — skills & categories
- `timeline.ts` — experience / education entries
- `stats.ts` — animated counters
- `testimonials.ts` — testimonial quotes
- `socials.ts` — contact & social links
- `about.ts` — About-section copy

Search the codebase for `TODO` to find every value you should personalize.
