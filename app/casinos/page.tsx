import type { Metadata } from "next";
import { getDeckData } from "@/engine/feed";
import { DeckList } from "@/interface/DeckList";
import { PageIntro } from "@/interface/PageIntro";

export const metadata: Metadata = {
  title: "All Casinos",
  description:
    "Every UKGC-licensed casino we currently review, ranked from top to bottom using the same scoring method.",
  alternates: { canonical: "/casinos" },
};

export default async function CasinosPage() {
  const { desktopBrands, mobileBrands } = await getDeckData();
  return (
    <>
      <PageIntro
        kicker="Full list"
        title="Every casino we review right now"
        lead="These are the UK-licensed sites on our list today, ranked highest to lowest. Rankings change when offers or site quality shift."
      />
      <section className="shell py-8">
        <DeckList desktopBrands={desktopBrands} mobileBrands={mobileBrands} />
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-[color:var(--color-haze)]">
          Offers are subject to each operator&apos;s terms and conditions. 18+ only. Please play responsibly.
        </p>
      </section>
    </>
  );
}
