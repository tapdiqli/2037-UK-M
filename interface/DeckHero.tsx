const BADGES = [
  "UKGC licensed only",
  "Independent scoring",
  "Updated 2026",
  "18+ safer play",
];

export function DeckHero({ headText, headParagraph }: { headText: string; headParagraph: string }) {
  return (
    <section className="relative">
      <div className="shell grid gap-6 py-8">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-glass-line)] bg-[rgba(56,166,255,0.1)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-400" /> Independent UK reviews
          </span>
          <h1 className="mt-4 text-pretty text-3xl font-extrabold leading-tight tracking-tight text-frost break-words md:text-5xl md:leading-[1.05]">
            {headText}
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-[color:var(--color-haze)] break-words md:text-base">
            {headParagraph}
          </p>
          <div className="no-bars mt-6 flex snap-x gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
            {BADGES.map((b) => (
              <span
                key={b}
                className="flex shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-full glass px-3 py-1.5 text-xs font-medium text-frost"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
