/**
 * Rating derived purely from a brand's displayed position (1-based).
 * Position 1 starts at 9.9 and drops 0.1 per place with a 9.4 floor.
 * Displayed as X.X/10 across the flight deck.
 */
export function deckScore(position: number): number {
  const raw = 9.9 - (position - 1) * 0.1;
  return Math.round(Math.max(9.4, raw) * 10) / 10;
}

/** Star count from position: top 3 -> 5, next four -> 4.5, else 4. */
export function deckStars(position: number): number {
  if (position <= 3) return 5;
  if (position <= 7) return 4.5;
  return 4;
}
