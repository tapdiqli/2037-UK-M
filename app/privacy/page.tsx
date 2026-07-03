import type { Metadata } from "next";
import { PageIntro } from "@/interface/PageIntro";
import { flightConfig } from "@/engine/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CasinoPilotUK handles data and respects your privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro kicker="Legal" title="Privacy Policy" lead="How we handle information when you use our website." />
      <section className="shell pb-16">
        <div className="glass mx-auto max-w-3xl space-y-5 rounded-3xl p-6 text-sm leading-relaxed text-[color:var(--color-haze)] md:p-8">
          <div>
            <h2 className="text-base font-bold text-frost">What we collect</h2>
            <p className="mt-1.5">{flightConfig.name} collects only limited, standard analytics needed to understand how the site is used and to improve it. We do not sell personal data.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-frost">Cookies</h2>
            <p className="mt-1.5">We use cookies and similar technologies for analytics and to remember basic preferences. You can control cookies through your browser settings.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-frost">Third parties</h2>
            <p className="mt-1.5">When you follow a link to an operator, that operator&apos;s own privacy policy applies. We encourage you to review it.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-frost">Your rights</h2>
            <p className="mt-1.5">Under UK GDPR you have rights over your personal data, including access and erasure. Contact us via the contact page to make a request.</p>
          </div>
        </div>
      </section>
    </>
  );
}
