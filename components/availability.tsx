import type { Dictionary } from "@/lib/i18n";

/** Status pill: available for new projects. */
export function Availability({ t, className = "" }: { t: Dictionary; className?: string }) {
  const b = t.availability;
  return (
    <p className={`inline-flex items-center gap-3 rounded-full border border-line bg-elev p-1 pr-4 text-sm ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full bg-elev-2 px-3 py-1.5 font-mono text-[0.66rem] font-medium tracking-[0.14em] text-ok uppercase">
        <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
        {b.status}
      </span>
      <span className="text-fg-2">{b.label}</span>
    </p>
  );
}
