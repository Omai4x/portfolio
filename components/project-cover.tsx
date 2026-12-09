import Image from "next/image";
import type { Project } from "@/lib/projects";

type Props = { project: Project; priority?: boolean; sizes?: string; className?: string };

/** A screenshot when we have one, otherwise a typographic cover in the project's tint. */
export function ProjectCover({ project, priority, sizes = "(min-width: 768px) 50vw, 100vw", className = "" }: Props) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-md bg-surface ${className}`}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col justify-between p-6 text-white transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-8"
          style={{
            background: `radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, ${project.tint} 85%, white) 0%, transparent 55%), color-mix(in oklab, ${project.tint} 62%, black)`,
          }}
          aria-hidden="true"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
            {project.category} · {project.year}
          </span>
          <span className="font-serif text-4xl leading-none sm:text-5xl">{project.title}</span>
        </div>
      )}
    </div>
  );
}
