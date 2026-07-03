import Image from "next/image";
import Link from "next/link";
import { PilotMark } from "./PilotMark";
import { flightConfig, footerRoutes } from "@/engine/config";

const regulatorySigns = [
  {
    src: "/signs/begambleaware.png",
    alt: "BeGambleAware",
    href: "https://www.begambleaware.org/",
  },
  {
    src: "/signs/gambling-therapy.png",
    alt: "Gambling Therapy",
    href: "https://www.gamblingtherapy.org/",
  },
  {
    src: "/signs/gbga.png",
    alt: "Gibraltar Betting and Gaming Association",
    href: "http://gbga.gi/",
  },
  {
    src: "/signs/gibraltar.png",
    alt: "Government of Gibraltar",
    href: "https://www.gibraltar.gov.gi/new/remote-gambling",
  },
  {
    src: "/signs/ibas.png",
    alt: "Independent Betting Adjudication Service",
    href: "https://www.ibas-uk.com/",
  },
  {
    src: "/signs/gamcare.png",
    alt: "GamCare",
    href: "https://www.gamcare.org.uk/",
  },
  {
    src: "/signs/gambling-commission.png",
    alt: "UK Gambling Commission",
    href: "https://www.gamblingcommission.gov.uk",
  },
] as const;

export function DeckFooter() {
  return (
    <footer className="mt-16 border-t border-[color:var(--color-glass-line)] bg-[rgba(6,9,18,0.6)]">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <PilotMark className="h-9 w-auto" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[color:var(--color-haze)]">
            {flightConfig.tagline}. Independent, UKGC-focused casino guidance —
            updated throughout 2026.
          </p>
          <div className="mt-5 inline-flex items-center rounded-full border border-[color:var(--color-glass-line)] px-3 py-1 text-xs text-[color:var(--color-haze)]">
            18+ only
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-2 text-sm">
          {footerRoutes.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="text-[color:var(--color-haze)] transition hover:text-frost"
            >
              {r.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-[color:var(--color-glass-line)]">
        <div className="shell flex flex-wrap items-center justify-center gap-4 py-8 sm:gap-6">
          {regulatorySigns.map((sign) => (
            <Link
              key={sign.alt}
              href={sign.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block opacity-70 transition hover:opacity-100"
            >
              <Image
                src={sign.src}
                alt={sign.alt}
                width={140}
                height={40}
                className="h-9 w-auto object-contain"
              />
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-[color:var(--color-glass-line)]">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-[color:var(--color-haze)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {flightConfig.name}. All rights reserved.</p>
          <p>Play responsibly. Gambling should feel like entertainment, never a solution.</p>
        </div>
      </div>
    </footer>
  );
}
