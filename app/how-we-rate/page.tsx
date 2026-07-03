import type { Metadata } from "next";
import { PageIntro } from "@/interface/PageIntro";
import { InstrumentPanel } from "@/interface/panels";

export const metadata: Metadata = {
  title: "How We Rate",
  description:
    "How CasinoPilotUK scores and ranks UK online casinos — the criteria, the method and why placement matters.",
  alternates: { canonical: "/how-we-rate" },
};

export default function HowWeRatePage() {
  return (
    <>
      <PageIntro
        kicker="Our method"
        title="How we score each casino"
        lead="Every site on the list is measured the same way. Here's what goes into a score and how rankings are decided."
      />
      <InstrumentPanel />
      <section className="shell pb-16">
        <div className="glass mx-auto max-w-3xl space-y-4 rounded-3xl p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-frost">From review to ranking</h2>
          <p className="text-sm leading-relaxed text-[color:var(--color-haze)]">
            We combine our four criteria into a single score out of 10. The top-ranked casino gets the
            highest score; each position below scores slightly less. That keeps comparisons honest — a
            score is always relative to the rest of the current market.
          </p>
          <p className="text-sm leading-relaxed text-[color:var(--color-haze)]">
            We revisit the list regularly. When offers change or a site&apos;s experience improves or
            slips, its position moves accordingly. Nothing here is set in stone.
          </p>
          <p className="text-sm leading-relaxed text-[color:var(--color-haze)]">
            Commercial relationships never influence placement. If a partnership existed, the scoring
            would still work exactly the same way.
          </p>
        </div>
      </section>
    </>
  );
}
