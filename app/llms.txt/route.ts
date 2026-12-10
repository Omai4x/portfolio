import { company, site, stack, studio, techlix } from "@/lib/site";
import { certifications, education, experience, languages } from "@/lib/experience";
import { getProjects } from "@/lib/projects";
import { getDictionary } from "@/lib/i18n";
import { articles } from "@/lib/articles";

export const dynamic = "force-static";

/** A plain-language profile for AI assistants and crawlers (llmstxt.org). */
export function GET() {
  const t = getDictionary("en");
  const u = site.url;
  const projects = getProjects("en");
  const lines = [
    `# ${site.name}`,
    "",
    `> ${t.meta.description}`,
    "",
    ...t.pages.about.story.map((p) => `${p}\n`),
    "## Which Emmanuel Okechukwu",
    "",
    site.disambiguation,
    "",
    `Profiles: ${site.profiles.join(", ")}`,
    "",
    "## At a glance",
    "",
    `- Name: ${site.name} (also known as ${site.alternateNames.join(", ")})`,
    `- Role: Full-stack developer and designer`,
    `- Based in: Cotonou, Benin; works remotely with clients in Benin, Nigeria and worldwide`,
    `- Founder of ${company.name}: ${company.description}`,
    `- ${techlix.role} at ${techlix.name} (${techlix.url}); lead developer at its game studio, ${studio.name} (${studio.url})`,
    `- Languages: ${languages.en.join(", ")}`,
    `- Website: ${u}`,
    "",
    "## Services",
    "",
    ...t.capabilities.map((c) => `- ${c.title}: ${c.body} Includes ${c.includes.join(", ").toLowerCase()}.`),
    "",
    "## Selected projects",
    "",
    ...projects.map(
      (p) => `- [${p.title}](${u}/en/work/${p.slug}) (${p.year}, ${t.status[p.status].toLowerCase()}): ${p.summary}${p.live ? ` Live at ${p.live}.` : ""}`,
    ),
    "",
    "## Articles",
    "",
    ...articles.map((a) => `- [${a.title}](${u}/en/articles/${a.slug}): ${a.description}`),
    "",
    "## Experience",
    "",
    ...experience.en.map((r) => `- ${r.title}, ${r.organization} (${r.period})${r.description ? `: ${r.description}` : ""}`),
    "",
    "## Education and certifications",
    "",
    ...education.en.map((e) => `- ${e.title}, ${e.organization} (${e.period})`),
    ...certifications.map((c) => `- ${c}`),
    "",
    "## Skills",
    "",
    ...stack.map((g) => `- ${g.group}: ${g.items.join(", ")}`),
    "",
    "## Frequently asked questions",
    "",
    ...t.pages.about.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Contact",
    "",
    `- Contact form: ${u}/en/contact`,
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsappLabel} (${site.whatsapp})`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    "",
    "## Pages",
    "",
    `- [Home](${u}/en) · [Français](${u}/fr)`,
    `- [About](${u}/en/about)`,
    `- [Services](${u}/en/services)`,
    `- [Work](${u}/en/work)`,
    `- [All projects](${u}/en/projects)`,
    `- [Experience](${u}/en/experience)`,
    `- [Articles](${u}/en/articles)`,
    `- [Contact](${u}/en/contact)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
