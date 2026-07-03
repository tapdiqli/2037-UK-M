export function PilotMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 44"
      className={className}
      role="img"
      aria-label="CasinoPilotUK"
    >
      <defs>
        <linearGradient id="pm-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7cc4ff" />
          <stop offset="1" stopColor="#8fe63a" />
        </linearGradient>
      </defs>
      <g transform="translate(2 2)">
        <circle cx="20" cy="20" r="18" fill="none" stroke="url(#pm-ring)" strokeWidth="2.4" />
        <path
          d="M20 6l3.4 10.6L34 20l-10.6 3.4L20 34l-3.4-10.6L6 20l10.6-3.4L20 6z"
          fill="url(#pm-ring)"
          opacity="0.9"
        />
        <circle cx="20" cy="20" r="3.2" fill="#060912" />
      </g>
      <text
        x="50"
        y="21"
        fontFamily="var(--font-space), system-ui, sans-serif"
        fontSize="17"
        fontWeight="800"
        letterSpacing="-0.3"
        fill="#eaf2ff"
      >
        Casino
      </text>
      <text
        x="50"
        y="38"
        fontFamily="var(--font-space), system-ui, sans-serif"
        fontSize="17"
        fontWeight="800"
        letterSpacing="-0.3"
        fill="#7cc4ff"
      >
        Pilot
        <tspan fill="#8fe63a">UK</tspan>
      </text>
    </svg>
  );
}
