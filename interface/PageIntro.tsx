export function PageIntro({ kicker, title, lead }: { kicker: string; title: string; lead: string }) {
  return (
    <section className="shell pt-10 pb-2">
      <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-glass-line)] bg-[rgba(56,166,255,0.1)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
        {kicker}
      </span>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-frost md:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[color:var(--color-haze)] md:text-base">{lead}</p>
    </section>
  );
}
