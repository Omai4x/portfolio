import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featured } from "@/lib/projects";
import { ProjectCover } from "@/components/project-cover";
import { SectionHeading } from "@/components/section-heading";
import { StatusDot } from "@/components/status";
import { Reveal } from "@/components/reveal";
import { ProjectIndex } from "./project-index";

export function FeaturedWork() {
  return (
    <section id="work" className="container-page py-20 md:py-28">
      <SectionHeading index="01" title="Selected work">
        <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl">
          Hospital systems, marketplaces, storefronts and native apps.
        </h2>
      </SectionHeading>

      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {featured.map((p, i) => (
          <li key={p.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
            <Reveal>
              <Link href={`/work/${p.slug}`} className="group block">
                <ProjectCover project={p} priority={i < 2} />
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="flex items-center gap-1.5 text-lg font-medium">
                      {p.title}
                      <ArrowUpRight
                        size={16}
                        className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </h3>
                    <p className="mt-1 max-w-md text-muted">{p.summary}</p>
                  </div>
                  <span className="label shrink-0 pt-1.5">{p.year}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <StatusDot status={p.status} />
                  <span className="text-xs text-muted">{p.stack.slice(0, 4).join(" · ")}</span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <ProjectIndex />
    </section>
  );
}
