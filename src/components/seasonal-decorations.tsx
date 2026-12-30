import type { CSSProperties } from "react";

type SeasonalVariant = "hero" | "confetti" | "celebration";

function PartyHorn() {
  return (
    <svg className="seasonal-horn" viewBox="0 0 200 180" fill="none" focusable="false">
      <g className="party-horn-body">
        <path className="party-horn-fill" d="M28 145L78 62L117 101L36 153Z" />
        <path d="M28 145L78 62L117 101L36 153ZM21 150L29 143L38 152L31 159Z" />
        <path d="M46 117L64 135M59 95L85 121M72 74L105 107" />
        <path d="M79 62C91 59 122 90 117 101C105 104 74 73 79 62Z" />
        <path className="party-horn-ribbon" pathLength="1" d="M112 68C133 48 117 28 138 25C157 23 159 45 146 45C134 45 141 31 149 36" />
        <g className="party-horn-burst">
          <path d="M121 83L144 77M101 55L104 37M129 59L140 48M153 65L163 62" />
          <circle cx="162" cy="37" r="2" />
          <path d="M168 84L173 89L178 84L173 79Z" />
        </g>
      </g>
    </svg>
  );
}

// Fixed positions keep server HTML and browser hydration identical.
const confettiPieces = [
  [4, 12, -2], [11, 55, -8], [23, 92, -4], [89, 17, -10],
  [95, 42, -1], [85, 78, -7], [6, 81, -11], [76, 6, -5],
  [97, 88, -3], [44, 4, -9], [61, 94, -6], [2, 38, 0],
] as const;

function Confetti() {
  return (
    <div className="seasonal-confetti">
      {confettiPieces.map(([left, top, delay], index) => (
        <span
          key={index}
          className={`confetti-piece confetti-tone-${index % 3}`}
          style={{ left: `${left}%`, top: `${top}%`, "--confetti-delay": `${delay}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

// CSS animates these decorative elements; no timers or client bundle are needed.
export function SeasonalDecorations({ variant = "confetti" }: { variant?: SeasonalVariant }) {
  return (
    <div className={`seasonal-decor seasonal-decor-${variant}`} aria-hidden="true">
      <Confetti />
      {variant !== "confetti" && <PartyHorn />}
    </div>
  );
}
