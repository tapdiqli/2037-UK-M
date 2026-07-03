import type { Metadata } from "next";
import { PageIntro } from "@/interface/PageIntro";

export const metadata: Metadata = {
  title: "Safer Play",
  description:
    "Practical safer-gambling tools and support resources for UK players. Set limits, take breaks and find help when you need it.",
  alternates: { canonical: "/safer-play" },
};

const TOOLS = [
  { t: "Set deposit and time limits", d: "Every UKGC-licensed casino lets you cap what you spend and how long you play. Configure these before your first session." },
  { t: "Take a timeout or self-exclude", d: "Short cool-off periods and longer self-exclusion are available on request. Use them freely — they exist to protect you." },
  { t: "Register with GamStop", d: "GamStop lets you self-exclude from all UK-licensed gambling sites in one step, for a period you choose." },
  { t: "Reality checks", d: "Enable in-session reminders so you always know how long you've been playing." },
];

const HELP = [
  { name: "BeGambleAware", detail: "Free, confidential advice — begambleaware.org, 0808 8020 133" },
  { name: "GamCare", detail: "Support and the National Gambling Helpline — gamcare.org.uk" },
  { name: "GamStop", detail: "Self-exclusion across UK-licensed sites — gamstop.co.uk" },
];

export default function SaferPlayPage() {
  return (
    <>
      <PageIntro
        kicker="Safer play"
        title="Stay in control while you play"
        lead="Gambling should always feel like entertainment. These tools and services help you stay in control, and support is here whenever you need it."
      />
      <section className="shell py-8">
        <div className="grid gap-4 md:grid-cols-2">
          {TOOLS.map((t) => (
            <div key={t.t} className="glass rounded-2xl p-5">
              <h3 className="text-base font-bold text-frost">{t.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[color:var(--color-haze)]">{t.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="shell pb-16">
        <div className="glass glow-line rounded-3xl p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-frost">Where to find support</h2>
          <ul className="mt-4 grid gap-3">
            {HELP.map((h) => (
              <li key={h.name} className="flex flex-col gap-0.5 border-b border-[color:var(--color-glass-line)] pb-3 last:border-0">
                <span className="font-bold text-frost">{h.name}</span>
                <span className="text-sm text-[color:var(--color-haze)]">{h.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-[color:var(--color-haze)]">You must be 18 or over to gamble in the UK.</p>
        </div>
      </section>
    </>
  );
}
