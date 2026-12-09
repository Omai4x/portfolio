import { Award, GraduationCap, Languages } from "lucide-react";
import { certifications, education, experience, languages, type Role } from "@/lib/experience";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";

function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="relative ml-2 border-l border-line">
      {roles.map((r, i) => (
        <li key={`${r.organization}-${r.title}`} className="relative pb-12 pl-8 last:pb-0">
          <span
            className={`absolute top-1.5 -left-[6.5px] h-3 w-3 rounded-full border-2 border-bg ${i < 3 ? "bg-accent" : "bg-line-strong"}`}
            aria-hidden="true"
          />
          <Reveal>
            <p className="tag text-accent">{r.period}</p>
            <h3 className="mt-2 text-[1.6rem]">{r.title}</h3>
            <p className="text-muted">{r.organization}</p>
            {r.description && <p className="mt-3 max-w-[60ch] text-fg-2">{r.description}</p>}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function Card({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="panel p-7">
      <h3 className="flex items-center gap-2 text-lg">
        <span className="text-accent">{icon}</span> {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function Experience({ lang, t }: { lang: Locale; t: Dictionary }) {
  const e = t.pages.experience;
  return (
    <section className="section">
      <div className="container-page grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <Timeline roles={experience[lang]} />
        <div className="space-y-4">
          <Reveal>
            <Card icon={<GraduationCap size={18} />} title={e.education}>
              <ul className="space-y-4">
                {education[lang].map((ed) => (
                  <li key={ed.title}>
                    <p className="font-medium">{ed.title}</p>
                    <p className="text-sm text-muted">
                      {ed.organization} · {ed.period}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.06}>
            <Card icon={<Award size={18} />} title={e.certifications}>
              <ul className="space-y-2 text-fg-2">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.12}>
            <Card icon={<Languages size={18} />} title={e.languages}>
              <ul className="space-y-2 text-fg-2">
                {languages[lang].map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
