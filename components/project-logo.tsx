import Image from "next/image";
import type { Project } from "@/lib/projects";

type Props = { project: Pick<Project, "title" | "logo" | "logoFit" | "tint">; size?: number; className?: string };

const monogram = (title: string) =>
  title
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** Square app-icon-style tile with the project's logo, or a monogram when it has none. */
export function ProjectLogo({ project, size = 48, className = "" }: Props) {
  const fill = project.logoFit === "fill";
  return (
    <span
      className={`logo-tile ${className}`}
      style={{ width: size, height: size, borderRadius: size * 0.24 }}
      aria-hidden="true"
    >
      {project.logo ? (
        <Image
          src={project.logo}
          alt=""
          width={size * 2}
          height={size * 2}
          className={fill ? "h-full w-full object-cover" : "h-[74%] w-[74%] object-contain"}
        />
      ) : (
        <span
          className="grid h-full w-full place-items-center font-display font-bold tracking-tight text-white"
          style={{
            fontSize: size * 0.34,
            background: project.tint,
          }}
        >
          {monogram(project.title)}
        </span>
      )}
    </span>
  );
}
