import type { ReactNode } from "react";

type StudyFigureProps = {
  label: string;
  children: ReactNode;
  className?: string;
  mediaClassName?: string;
  tone?: "light" | "dark";
};

export function StudyFigure({
  label,
  children,
  className = "",
  mediaClassName = "",
  tone = "light",
}: StudyFigureProps) {
  const caption = tone === "dark" ? "text-mist" : "text-muted";
  const frame = tone === "dark" ? "border-ivory/15" : "border-ink/10";

  return (
    <figure className={`study-frame ${className}`}>
      <div
        className={`study-media overflow-hidden border ${frame} ${mediaClassName}`}
      >
        {children}
      </div>
      <figcaption
        className={`mt-3 text-[0.68rem] uppercase tracking-[0.2em] ${caption}`}
      >
        {label}
      </figcaption>
    </figure>
  );
}

function Grain({ id, color = "#F4EFE6" }: { id: string; color?: string }) {
  return (
    <pattern id={id} width="3" height="3" patternUnits="userSpaceOnUse">
      <circle cx="0.55" cy="0.55" r="0.35" fill={color} />
    </pattern>
  );
}

export function HeroStillLife() {
  return (
    <svg viewBox="0 0 760 940" className="h-full w-full" aria-hidden="true">
      <rect width="760" height="940" fill="#141210" />
      <line
        x1="68"
        y1="64"
        x2="68"
        y2="876"
        stroke="#F4EFE6"
        strokeOpacity="0.2"
      />
      <rect x="118" y="824" width="520" height="1" fill="#F4EFE6" opacity="0.28" />

      <g transform="translate(455 688) rotate(-8)">
        <rect width="230" height="148" fill="#F4EFE6" />
        <path d="M0 0 L115 82 L230 0" fill="none" stroke="#7A3140" strokeWidth="1.2" />
        <circle cx="115" cy="72" r="14" fill="#7A3140" />
        <circle cx="115" cy="72" r="8" fill="none" stroke="#F4EFE6" strokeWidth="0.8" />
      </g>

      <path d="M156 292 H468 V748 H156 Z" fill="#0E0C0B" />
      <path d="M468 292 L578 240 L578 696 L468 748 Z" fill="#241F1C" />
      <path d="M156 292 L468 292 L578 240 L266 240 Z" fill="#2C2622" />
      <path d="M178 312 L446 312 L522 272 L254 272 Z" fill="#F3EEE6" />
      <path d="M214 304 L424 290 L412 356 L202 370 Z" fill="#E7DFD2" />
      <path d="M230 298 L440 284 L430 338 L220 352 Z" fill="#F7F3EC" />

      <path d="M142 156 H500 V236 H142 Z" fill="#0E0C0B" />
      <path d="M500 156 L612 104 L612 184 L500 236 Z" fill="#241F1C" />
      <path d="M142 156 L500 156 L612 104 L254 104 Z" fill="#3A332E" />

      <rect x="156" y="292" width="16" height="456" fill="#7A3140" />
      <circle cx="164" cy="520" r="24" fill="#7A3140" />
      <circle cx="164" cy="520" r="15" fill="none" stroke="#F4EFE6" strokeWidth="0.75" />

      <rect
        x="206"
        y="430"
        width="214"
        height="210"
        fill="none"
        stroke="#3A332E"
      />
      <text
        x="313"
        y="540"
        textAnchor="middle"
        fill="#8C7D72"
        fontSize="20"
        letterSpacing="7"
        fontFamily="Georgia, serif"
      >
        MONEY
      </text>

      <circle cx="214" cy="802" r="26" fill="none" stroke="#F4EFE6" strokeWidth="1.2" />
      <circle cx="252" cy="814" r="16" fill="#7A3140" />
    </svg>
  );
}

export function OpenBoxStudy() {
  return (
    <svg viewBox="90 36 560 760" className="h-full w-full" aria-hidden="true">
      <rect width="700" height="880" fill="#141210" />
      <rect x="90" y="760" width="500" height="1" fill="#F4EFE6" opacity="0.25" />

      <path d="M150 360 H470 V760 H150 Z" fill="#0E0C0B" />
      <path d="M470 360 L575 312 L575 712 L470 760 Z" fill="#241F1C" />
      <path d="M150 360 L470 360 L575 312 L255 312 Z" fill="#2C2622" />
      <path d="M174 378 L446 378 L518 342 L246 342 Z" fill="#F4EFE6" />

      <g transform="translate(196 250) rotate(-8)">
        <rect width="150" height="220" fill="#E7DFD2" />
      </g>
      <g transform="translate(250 214) rotate(3)">
        <rect width="156" height="236" fill="#F7F3EC" />
        <rect x="18" y="28" width="70" height="1" fill="#7A3140" />
        <rect x="18" y="48" width="108" height="1" fill="#12100E" opacity="0.25" />
        <rect x="18" y="68" width="92" height="1" fill="#12100E" opacity="0.18" />
      </g>
      <g transform="translate(318 236) rotate(9)">
        <rect width="140" height="210" fill="#F4EFE6" stroke="#12100E" strokeOpacity="0.12" />
      </g>

      <path d="M128 118 H492 V198 H128 Z" fill="#0E0C0B" />
      <path d="M492 118 L604 66 L604 146 L492 198 Z" fill="#241F1C" />
      <path d="M128 118 L492 118 L604 66 L240 66 Z" fill="#3A332E" />

      <rect x="150" y="360" width="16" height="400" fill="#7A3140" />
      <circle cx="158" cy="560" r="22" fill="#7A3140" />
      <circle cx="158" cy="560" r="13" fill="none" stroke="#F4EFE6" strokeWidth="0.75" />
      <text
        x="320"
        y="590"
        textAnchor="middle"
        fill="#8C7D72"
        fontSize="18"
        letterSpacing="6"
        fontFamily="Georgia, serif"
      >
        MONEY
      </text>
    </svg>
  );
}

export function LetterStudy() {
  return (
    <svg viewBox="0 0 640 860" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="860" fill="#E7DFD2" />
      <defs>
        <Grain id="letter-grain" color="#12100E" />
      </defs>
      <rect width="640" height="860" fill="url(#letter-grain)" opacity="0.08" />
      <rect x="78" y="70" width="470" height="700" fill="#F7F3EC" />
      <rect
        x="78"
        y="70"
        width="470"
        height="700"
        fill="none"
        stroke="#12100E"
        strokeOpacity="0.12"
      />
      <path d="M78 70 H548 L313 250 Z" fill="#F4EFE6" />
      <path d="M78 70 L313 250 L548 70" fill="none" stroke="#7A3140" strokeWidth="1.1" />
      {Array.from({ length: 7 }, (_, index) => (
        <rect
          key={index}
          x="128"
          y={330 + index * 46}
          width={index % 3 === 2 ? 250 : 360}
          height="1"
          fill="#12100E"
          opacity="0.2"
        />
      ))}
      <circle cx="470" cy="690" r="26" fill="#7A3140" />
      <circle cx="470" cy="690" r="16" fill="none" stroke="#F4EFE6" strokeWidth="0.8" />
    </svg>
  );
}

export function EnvelopeStudy() {
  return (
    <svg viewBox="0 0 640 500" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="500" fill="#E7DFD2" />
      <rect x="70" y="90" width="500" height="320" fill="#F7F3EC" />
      <path d="M70 90 L320 270 L570 90" fill="#F4EFE6" />
      <path
        d="M70 90 L320 270 L570 90"
        fill="none"
        stroke="#7A3140"
        strokeWidth="1.2"
      />
      <rect x="118" y="300" width="220" height="1" fill="#12100E" opacity="0.2" />
      <rect x="118" y="324" width="160" height="1" fill="#12100E" opacity="0.16" />
      <circle cx="470" cy="300" r="28" fill="#7A3140" />
      <circle cx="470" cy="300" r="17" fill="none" stroke="#F4EFE6" strokeWidth="0.8" />
    </svg>
  );
}

export function CardsStudy() {
  return (
    <svg viewBox="0 0 640 480" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="480" fill="#1C1916" />
      <g transform="translate(120 100) rotate(-10)">
        <rect width="210" height="290" fill="#12100E" stroke="#F4EFE6" strokeOpacity="0.25" />
      </g>
      <g transform="translate(210 78) rotate(2)">
        <rect width="210" height="290" fill="#F4EFE6" />
        <rect x="22" y="34" width="72" height="1.5" fill="#7A3140" />
        <rect x="22" y="58" width="140" height="1" fill="#12100E" opacity="0.22" />
        <rect x="22" y="80" width="110" height="1" fill="#12100E" opacity="0.16" />
      </g>
      <g transform="translate(330 110) rotate(11)">
        <rect width="190" height="270" fill="#E7DFD2" />
        <circle cx="150" cy="210" r="16" fill="#7A3140" />
      </g>
    </svg>
  );
}

export function JournalStudy() {
  return (
    <svg viewBox="0 0 980 520" className="h-full w-full" aria-hidden="true">
      <rect width="980" height="520" fill="#1C1916" />
      <rect x="60" y="48" width="420" height="424" fill="#F4EFE6" />
      <rect x="500" y="48" width="420" height="424" fill="#F7F3EC" />
      <rect x="480" y="48" width="20" height="424" fill="#12100E" />
      {Array.from({ length: 6 }, (_, index) => (
        <rect
          key={`left-${index}`}
          x="100"
          y={110 + index * 48}
          width={index === 5 ? 220 : 320}
          height="1"
          fill="#12100E"
          opacity="0.2"
        />
      ))}
      {Array.from({ length: 6 }, (_, index) => (
        <rect
          key={`right-${index}`}
          x="540"
          y={110 + index * 48}
          width={index % 2 === 0 ? 300 : 240}
          height="1"
          fill="#12100E"
          opacity="0.18"
        />
      ))}
      <rect x="860" y="48" width="14" height="180" fill="#7A3140" />
    </svg>
  );
}

export function TokensStudy() {
  return (
    <svg viewBox="0 0 520 520" className="h-full w-full" aria-hidden="true">
      <rect width="520" height="520" fill="#141210" />
      <circle cx="190" cy="210" r="62" fill="none" stroke="#F4EFE6" strokeWidth="1.4" />
      <circle cx="268" cy="250" r="46" fill="#7A3140" />
      <rect
        x="320"
        y="140"
        width="78"
        height="78"
        fill="none"
        stroke="#E4C5CC"
        strokeWidth="1.2"
      />
      <rect x="128" y="360" width="150" height="16" fill="#F4EFE6" />
      <rect x="300" y="348" width="16" height="70" fill="#E7DFD2" />
    </svg>
  );
}
