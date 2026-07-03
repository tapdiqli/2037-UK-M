import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/interface/PageIntro";
import { ContactForm } from "./ContactForm";
import { flightConfig } from "@/engine/config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the CasinoPilotUK team — questions, feedback and corrections welcome.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Get in touch"
        lead="Spotted something that needs updating, or have a question about the site? Send us a message and we'll respond as soon as we can."
      />
      <section className="shell grid gap-6 py-8 md:grid-cols-[1fr_1.1fr]">
        <div className="glass rounded-3xl p-6 md:p-8">
          <h2 className="text-lg font-bold text-frost">Prefer email?</h2>
          <p className="mt-2 text-sm text-[color:var(--color-haze)]">
            Write to us directly at
          </p>
          <p className="mt-1 font-bold text-sky-300">hello@{flightConfig.domain}</p>
          <div className="mt-6 space-y-2 text-sm text-[color:var(--color-haze)]">
            <p>We aim to reply within two working days.</p>
            <p>
              For safer-gambling support, please see our{" "}
              <Link href="/safer-play" className="text-sky-300 hover:text-frost">
                Safer Play
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
