/** Oversized type between sections; alternate words are muted. */
export function Ticker({ words }: { words: readonly string[] }) {
  const row = [...words, ...words];
  return (
    <div className="ticker mt-24 overflow-hidden border-y border-line py-6" aria-hidden="true">
      <div className="ticker-track items-center gap-10">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-semibold tracking-tight whitespace-nowrap">
            <span className={i % 2 ? "text-muted" : ""}>{w}</span>
            <span className="text-[0.6em] font-normal text-line-strong">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
