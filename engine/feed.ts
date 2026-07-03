export interface DeckBrand {
  id: string;
  name: string;
  logo: string;
  bonusText: string;
  partnerUrl: string;
}

export interface DeckData {
  pageTitle: string;
  headText: string;
  headParagraph: string;
  desktopBrands: DeckBrand[];
  mobileBrands: DeckBrand[];
}

const featuredBrand: DeckBrand = {
  id: "brand-1",
  name: "Karamba",
  logo: "/karamba.png",
  bonusText: "100% BONUS UP TO £250 + 250 SPINS on BIG BASS SPLASH",
  partnerUrl: "https://karambacasino.co.uk/",
};

export async function getDeckData(): Promise<DeckData> {
  return {
    pageTitle: "Best UK Online Casinos for 2026",
    headText: "Best UK Online Casinos — Welcome Offers, Reviews & Rankings",
    headParagraph:
      "Compare UKGC-licensed online casinos ranked on welcome offers, games and player experience. Independent UK casino reviews, updated for 2026. 18+ only.",
    desktopBrands: [featuredBrand],
    mobileBrands: [featuredBrand],
  };
}
