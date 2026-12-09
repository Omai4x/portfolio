import type { Dictionary } from "@/lib/i18n";

/** Status pill: available for new projects. */
export function Availability({ t, className = "" }: { t: Dictionary; className?: string }) {
  const b = t.availability;
  return (
    <p className={`inline-flex items-center gap-3 rounded-full border border-line bg-elev p-1 pr-4 text-sm ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full bg-ok/15 px-3 py-1.5 font-mono text-[0.66rem] font-medium tracking-[0.14em] text-ok uppercase">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
        </span>
        {b.status}
      </span>
      <span className="text-fg-2">{b.label}</span>
    </p>
  );
}
