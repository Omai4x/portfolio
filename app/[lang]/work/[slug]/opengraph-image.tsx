import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getProject, projects } from "@/lib/projects";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Project by Emmanuel Okechukwu";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

const initials = (title: string) =>
  title
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** Share card for a project: its title and summary, with its logo on its own colour. */
export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const t = getDictionary(locale);
  const p = getProject(locale, slug) ?? projects[0];

  let logo: string | null = null;
  if (p.logo) {
    const file = path.join(process.cwd(), "public/og-logos", `${path.basename(p.logo, path.extname(p.logo))}.png`);
    logo = `data:image/png;base64,${(await readFile(file)).toString("base64")}`;
  }
  const fill = p.logoFit === "fill";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0c0c0d", color: "#ededea" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px 56px 72px" }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#3ccfbf" }}>
            Emmanuel Okechukwu · {t.pages.work.title}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: p.title.length > 22 ? 64 : 84, lineHeight: 1, letterSpacing: -2, fontWeight: 700 }}>{p.title}</div>
            <div style={{ marginTop: 24, fontSize: 30, lineHeight: 1.35, color: "#bdbdb8", maxWidth: 620 }}>{p.summary}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#85857f" }}>
            <span>emmanuelokechukwu.online</span>
            <span>
              {p.year} · {t.category[p.category]}
            </span>
          </div>
        </div>
        <div style={{ width: 430, display: "flex", alignItems: "center", justifyContent: "center", background: p.tint }}>
          <div
            style={{
              width: 240,
              height: 240,
              borderRadius: 56,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: fill ? "transparent" : "#101012",
            }}
          >
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logo} width={fill ? 240 : 180} height={fill ? 240 : 180} alt="" style={{ objectFit: fill ? "cover" : "contain" }} />
            ) : (
              <div style={{ fontSize: 110, fontWeight: 700, color: "#ffffff" }}>{initials(p.title)}</div>
            )}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
