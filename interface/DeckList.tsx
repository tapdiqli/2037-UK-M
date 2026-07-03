import type { DeckBrand } from "@/engine/feed";
import { deckScore, deckStars } from "@/engine/scoring";
import { CasinoDeckCard } from "./CasinoDeckCard";

const POOL = [
  "UKGC licensed",
  "Fast, lightweight mobile app",
  "Wide slots & live library",
  "Round-the-clock support",
  "Regular loyalty rewards",
  "Clean, no-clutter interface",
];

function highlightsFor(i: number) {
  return ["UKGC licensed", POOL[(i + 1) % POOL.length], POOL[(i + 3) % POOL.length]];
}

export function DeckList({
  desktopBrands,
  mobileBrands,
}: {
  desktopBrands: DeckBrand[];
  mobileBrands: DeckBrand[];
}) {
  return (
    <>
      <div className="hidden flex-col gap-3.5 lg:flex">
        {desktopBrands.map((brand, i) => (
          <CasinoDeckCard
            key={`d-${brand.id}`}
            brand={brand}
            rank={i + 1}
            score={deckScore(i + 1)}
            stars={deckStars(i + 1)}
            highlights={highlightsFor(i)}
          />
        ))}
      </div>
      <div className="flex flex-col gap-3.5 lg:hidden">
        {mobileBrands.map((brand, i) => (
          <CasinoDeckCard
            key={`m-${brand.id}`}
            brand={brand}
            rank={i + 1}
            score={deckScore(i + 1)}
            stars={deckStars(i + 1)}
            highlights={highlightsFor(i)}
          />
        ))}
      </div>
    </>
  );
}
