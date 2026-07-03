import type { Metadata } from "next";
import { getDeckData } from "@/engine/feed";
import { flightConfig } from "@/engine/config";
import { DeckHero } from "@/interface/DeckHero";
import { DeckList } from "@/interface/DeckList";
import { InstrumentPanel, SaferPlayStrip, DeckFaq, DECK_FAQ } from "@/interface/panels";

export async function generateMetadata(): Promise<Metadata> {
  const { pageTitle, headParagraph } = await getDeckData();
  return {
    title: pageTitle,
    description: headParagraph,
    alternates: { canonical: "/" },
    openGraph: {
      title: pageTitle,
      description: headParagraph,
      url: "/",
    },
    twitter: {
      title: pageTitle,
      description: headParagraph,
    },
  };
}

export default async function FlightDeckPage() {
  const { headText, headParagraph, desktopBrands, mobileBrands } = await getDeckData();

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DECK_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <DeckHero headText={headText} headParagraph={headParagraph} />

      <section id="casinos" className="shell md:py-6">
        <div className="mb-5 hidden md:flex items-end justify-between">
          <h2 className="text-2xl font-extrabold text-frost md:text-3xl">Top picks this month</h2>
          <span className="hidden text-xs text-[color:var(--color-haze)] sm:block">Ranked top to bottom</span>
        </div>
        <DeckList desktopBrands={desktopBrands} mobileBrands={mobileBrands} />
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-[color:var(--color-haze)]">
          Offers are subject to each operator&apos;s terms and conditions. 18+ only. Please play responsibly.
        </p>
      </section>

      <SaferPlayStrip />
      <InstrumentPanel />
      <DeckFaq />

      <section className="shell pb-16">
        <div className="glass space-y-4 rounded-3xl p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-frost">Finding a UK online casino in 2026</h2>
          <p className="text-sm leading-relaxed text-[color:var(--color-haze)]">
            {flightConfig.name} puts licensed UK casinos in one place so you can compare them properly.
            Every site here is scored the same way — on welcome offers, games, usability and reliability —
            rather than buried in marketing pages.
          </p>
          <p className="text-sm leading-relaxed text-[color:var(--color-haze)]">
            Every brand shown here holds a UK Gambling Commission licence, which means a regulated,
            accountable environment. Before you activate any welcome offer, read the operator&apos;s terms
            in full, including wagering requirements, eligible games and time limits.
          </p>
          <p className="text-sm leading-relaxed text-[color:var(--color-haze)]">
            Above all, gambling should stay fun. Set limits, take regular breaks, and reach out for
            support the moment it stops feeling like entertainment.
          </p>
        </div>
      </section>
    </>
  );
}
