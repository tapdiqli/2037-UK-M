import type { Metadata } from "next";
import { PageIntro } from "@/interface/PageIntro";
import { flightConfig } from "@/engine/config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of CasinoPilotUK.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageIntro kicker="Legal" title="Terms of Use" lead="Please read these terms carefully before using our website." />
      <section className="shell pb-16">
        <div className="glass mx-auto max-w-3xl space-y-5 rounded-3xl p-6 text-sm leading-relaxed text-[color:var(--color-haze)] md:p-8">
          <div>
            <h2 className="text-base font-bold text-frost">Informational purpose</h2>
            <p className="mt-1.5">{flightConfig.name} provides comparison and editorial content about UK-licensed online casinos for information only. Nothing here is financial or legal advice.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-frost">Eligibility</h2>
            <p className="mt-1.5">Our content is intended for adults aged 18 or over who are legally permitted to gamble in the United Kingdom.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-frost">Third-party offers</h2>
            <p className="mt-1.5">Offers shown belong to the respective operators and are subject to their own terms and conditions, which may change at any time. Always confirm details on the operator&apos;s site.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-frost">Commercial relationships</h2>
            <p className="mt-1.5">We may earn a commission when you visit a partner brand. This never affects our scoring or the order in which brands appear.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-frost">Liability</h2>
            <p className="mt-1.5">We work to keep information accurate but cannot guarantee it is always complete or current. Use of the site is at your own discretion.</p>
          </div>
        </div>
      </section>
    </>
  );
}
