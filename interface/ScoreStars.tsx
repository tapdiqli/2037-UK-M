export function ScoreStars({ value, className = "" }: { value: number; className?: string }) {
  const marks: ("full" | "half" | "empty")[] = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) marks.push("full");
    else if (value >= i - 0.5) marks.push("half");
    else marks.push("empty");
  }
  return (
    <div className={`flex items-center gap-0.5 ${className}`} role="img" aria-label={`${value} out of 5`}>
      {marks.map((m, i) => {
        const gid = `s-${i}-${Math.random().toString(36).slice(2, 7)}`;
        return (
          <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            {m === "half" && (
              <defs>
                <linearGradient id={gid}>
                  <stop offset="50%" stopColor="#8fe63a" />
                  <stop offset="50%" stopColor="rgba(159,178,214,0.35)" />
                </linearGradient>
              </defs>
            )}
            <path
              d="M12 2l2.6 5.6L21 8.4l-4.5 4.3 1.1 6.3L12 16.9 6.4 19l1.1-6.3L3 8.4l6.4-.8L12 2z"
              fill={m === "full" ? "#8fe63a" : m === "half" ? `url(#${gid})` : "rgba(159,178,214,0.35)"}
            />
          </svg>
        );
      })}
    </div>
  );
}
