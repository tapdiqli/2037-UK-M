import type { Metadata } from "next";
import { PageIntro } from "@/interface/PageIntro";
import { flightConfig } from "@/engine/config";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who runs CasinoPilotUK — an independent team reviewing the UK online casino market with a consistent, transparent method.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About us"
        title="Who we are"
        lead="We're an independent team of UK-focused reviewers who care about clear, honest comparisons — not hype."
      />
      <section className="shell pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="glass rounded-3xl p-6 md:col-span-2">
            <h2 className="text-xl font-extrabold text-frost">Why we built {flightConfig.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-haze)]">
              Comparing UK casinos usually means wading through inconsistent, cluttered pages. We wanted one
              place where every licensed site is measured the same way and presented plainly. Fewer tabs,
              clearer comparisons, better decisions.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-haze)]">
              We focus exclusively on operators licensed by the UK Gambling Commission, and we keep the list
              current as the market shifts. Our method is documented openly so you can see exactly how a
              casino earned its place.
            </p>
          </div>
          <div className="glass glow-line rounded-3xl p-6">
            <h3 className="text-base font-bold text-frost">Our promise</h3>
            <ul className="mt-3 space-y-2 text-sm text-[color:var(--color-haze)]">
              <li>Licensed casinos only</li>
              <li>One consistent method</li>
              <li>Regular, dated updates</li>
              <li>Safer play front and centre</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
