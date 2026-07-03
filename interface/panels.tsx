export const DECK_FAQ = [
  {
    q: "How do you choose which casinos to list?",
    a: "We only include casinos licensed by the UK Gambling Commission. Each site is reviewed on the same criteria — welcome offer value, game range, mobile experience and overall reliability — then ranked in order.",
  },
  {
    q: "What do the scores actually mean?",
    a: "Every score out of 10 reflects a casino's position relative to the others on our list. The top-ranked site gets the highest score; lower positions score slightly less.",
  },
  {
    q: "Is the information kept up to date?",
    a: "Yes. Offers and rankings are reviewed regularly throughout 2026, so the list reflects the current UK market rather than a one-off snapshot.",
  },
  {
    q: "Does using CasinoPilotUK cost anything?",
    a: "No. The site is free to use. We may earn a commission when you visit a partner casino, which never changes how we score or rank them.",
  },
];

export function InstrumentPanel() {
  const items = [
    { t: "Offer value", d: "We weigh the headline welcome offer against realistic, plain-English terms." },
    { t: "Game range", d: "Breadth and quality of slots and live tables from trusted studios." },
    { t: "Experience", d: "Speed, mobile handling and how quickly you find what you need." },
    { t: "Reliability", d: "Licensing, reputation and consistency across the whole journey." },
  ];
  return (
    <section className="shell py-12">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-extrabold text-frost md:text-3xl">What we look at</h2>
        <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-haze)]">
          Four criteria, applied the same way to every casino. No favourites, no shortcuts.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <div key={it.t} className="glass rounded-2xl p-5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[rgba(56,166,255,0.14)] text-sm font-extrabold text-sky-300">
              0{i + 1}
            </span>
            <h3 className="mt-3 text-base font-bold text-frost">{it.t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[color:var(--color-haze)]">{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SaferPlayStrip() {
  return (
    <section className="shell py-6">
      <div className="glass glow-line flex flex-col items-start gap-4 rounded-3xl p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-frost">Play responsibly</h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[color:var(--color-haze)]">
            Set your limits before you play, take breaks, and treat gambling as
            entertainment. Support is always available if you need it.
          </p>
        </div>
        <a
          href="/safer-play"
          className="shrink-0 rounded-2xl border border-[color:var(--color-glass-line)] px-5 py-3 text-sm font-bold text-frost transition hover:bg-[rgba(56,166,255,0.12)]"
        >
          Safer play tools
        </a>
      </div>
    </section>
  );
}

export function DeckFaq() {
  return (
    <section className="shell py-12">
      <h2 className="text-2xl font-extrabold text-frost md:text-3xl">Common questions</h2>
      <div className="mt-6 grid gap-3">
        {DECK_FAQ.map((f) => (
          <details key={f.q} className="glass group rounded-2xl p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-frost">
              {f.q}
              <span className="text-sky-300 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-haze)]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
