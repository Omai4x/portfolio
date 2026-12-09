import type { Status } from "@/lib/projects";

const tone: Record<Status, string> = {
  Live: "bg-emerald-500",
  "Launching soon": "bg-amber-500",
  "In development": "bg-sky-500",
  Private: "bg-zinc-400",
};

export function StatusDot({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${tone[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
}
