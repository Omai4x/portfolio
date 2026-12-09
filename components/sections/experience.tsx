import { certifications, education, experience, languages, type Role } from "@/lib/experience";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

function RoleList({ roles }: { roles: Role[] }) {
  return (
    <ol className="border-t border-line">
      {roles.map((r) => (
        <li key={`${r.organization}-${r.title}`} className="border-b border-line">
          <Reveal className="grid gap-2 py-7 md:grid-cols-12 md:gap-8">
            <p className="label pt-1 md:col-span-3">{r.period}</p>
            <div className="md:col-span-4">
              <h3 className="text-lg font-medium">{r.title}</h3>
              <p className="text-muted">{r.organization}</p>
            </div>
            {r.description && <p className="text-muted md:col-span-5">{r.description}</p>}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <section id="experience" className="container-page py-20 md:py-28">
      <SectionHeading index="03" title="Experience" />
      <RoleList roles={experience} />

      <h3 className="label mt-16 mb-4">Education</h3>
      <RoleList roles={education} />

      <div className="mt-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6 md:col-start-4">
          <h3 className="label">Certifications</h3>
          <ul className="mt-4 space-y-2">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="label">Languages</h3>
          <ul className="mt-4 space-y-2">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
