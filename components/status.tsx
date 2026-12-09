import type { Status } from "@/lib/projects";

const tone: Record<Status, string> = {
  Live: "text-ok",
  "Launching soon": "text-warn",
  "In development": "text-info",
  Private: "text-muted",
};

export function StatusDot({ status, label }: { status: Status; label?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[0.7rem] tracking-wide whitespace-nowrap uppercase ${tone[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label ?? status}
    </span>
  );
}
