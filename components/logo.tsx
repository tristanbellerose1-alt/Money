export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M30.5 8.2a14 14 0 1 0 .2 23.4"
        fill="none"
        stroke="#2F6BFF"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      <path
        d="M13 28V14.2L20 21.4 27 14.2V28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
      <circle cx="33.2" cy="20" r="1.35" fill="#2F6BFF" className="door-light" />
    </svg>
  );
}

export function Logo({
  tone = "light",
  word = true,
}: {
  tone?: "light" | "dark";
  word?: boolean;
}) {
  const color = tone === "light" ? "#F4F4F1" : "#070707";

  return (
    <span className="inline-flex items-center gap-2.5" style={{ color }}>
      <Mark />
      {word ? (
        <span className="flex items-baseline gap-2">
          <span className="font-serif text-[15px] leading-none font-normal tracking-[0.14em]">MONEY</span>
          <span className="font-mono text-[9px] leading-none tracking-[0.24em] text-blue">CLUB</span>
        </span>
      ) : null}
    </span>
  );
}
