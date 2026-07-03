"use client";

import Image from "next/image";
import type { DeckBrand } from "@/engine/feed";
import { resolveLogo } from "@/engine/assets";
import { useClickId, appendClickId } from "@/engine/tracking";
import { ScoreStars } from "./ScoreStars";

interface Props {
  brand: DeckBrand;
  rank: number;
  score: number;
  stars: number;
  highlights: string[];
}

export function CasinoDeckCard({ brand, rank, score, stars, highlights }: Props) {
  const clickId = useClickId();
  const href = appendClickId(brand.partnerUrl, clickId);
  const logo = resolveLogo(brand.logo);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      aria-label={`${brand.name} — ${brand.bonusText}`}
      className="group relative block overflow-hidden rounded-3xl glass glow-line transition hover:border-[rgba(56,166,255,0.5)]"
    >
      <span className="absolute left-4 top-4 z-10 grid h-8 min-w-8 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-lime-400 px-2 text-sm font-extrabold text-void-950">
        {rank}
      </span>

      {/* Desktop */}
      <div className="hidden items-center gap-5 py-4 pl-16 pr-5 lg:flex">
        <div className="flex w-[180px] shrink-0 items-center justify-center">
          <Image src={logo} alt={`${brand.name} logo`} width={180} height={90} unoptimized className="h-[90px] w-[180px] object-contain" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-base font-bold leading-snug text-frost">{brand.bonusText}</p>
          <p className="mt-0.5 text-xs font-medium text-[color:var(--color-haze)]">{brand.name}</p>
        </div>
        <ul className="hidden w-[220px] shrink-0 space-y-1.5 xl:block">
          {highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-center gap-2 text-xs text-[color:var(--color-haze)]">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
              {h}
            </li>
          ))}
        </ul>
        <div className="flex w-[104px] shrink-0 flex-col items-center">
          <span className="text-2xl font-extrabold leading-none text-sky-300">
            {score.toFixed(1)}<span className="text-sm text-[color:var(--color-haze)]">/10</span>
          </span>
          <ScoreStars value={stars} className="mt-1.5" />
        </div>
        <span className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-400 to-lime-400 px-7 py-3 text-sm font-extrabold text-void-950 transition group-hover:scale-[1.04]">
          Get Offer
        </span>
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-3 p-4 pt-14 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <Image src={logo} alt={`${brand.name} logo`} width={170} height={80} unoptimized className="h-[80px] w-[170px] object-contain" />
          <div className="flex flex-col items-center">
            <span className="text-xl font-extrabold leading-none text-sky-300">
              {score.toFixed(1)}<span className="text-xs text-[color:var(--color-haze)]">/10</span>
            </span>
            <ScoreStars value={stars} className="mt-1" />
          </div>
        </div>
        <div>
          <p className="text-sm font-bold leading-snug text-frost">{brand.bonusText}</p>
          <span className="mt-3 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-sky-400 to-lime-400 px-4 py-3 text-sm font-extrabold text-void-950">
            Get Offer
          </span>
        </div>
      </div>
    </a>
  );
}
