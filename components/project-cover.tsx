import Image from "next/image";
import type { Project } from "@/lib/projects";
import { ProjectLogo } from "./project-logo";

type Props = {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
  stretch?: boolean;
  altPrefix?: string;
};

/**
 * The screenshot when there is one; otherwise cover art made from the project's
 * logo and colour. `stretch` lets the cover fill a taller tile.
 */
export function ProjectCover({
  project,
  priority,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className = "",
  stretch,
  altPrefix = "Screenshot of",
}: Props) {
  const box = stretch ? "min-h-[260px] flex-1 lg:min-h-0" : "aspect-[16/10]";
  return (
    <div className={`relative flex flex-col overflow-hidden rounded-[16px] bg-elev-2 ${stretch ? "flex-1" : ""} ${className}`}>
      {project.image ? (
        <div className={`relative overflow-hidden ${box}`}>
          <Image
            src={project.image}
            alt={`${altPrefix} ${project.title}`}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
                  </div>
      ) : (
        <div
          className={`relative grid place-items-center overflow-hidden ${box}`}
          style={{
            background: `color-mix(in oklab, ${project.tint} 34%, #0c0c0d)`,
          }}
        >
          <span
            className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 font-display text-[clamp(4rem,11vw,9rem)] leading-none font-bold tracking-tighter whitespace-nowrap text-white/[0.06]"
            aria-hidden="true"
          >
            {project.title}
          </span>
          <div className="relative transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3">
            <ProjectLogo project={project} size={104} className="shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]" />
          </div>
        </div>
      )}
    </div>
  );
}
