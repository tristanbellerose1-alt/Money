export function Mark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M30.5 8.2a14 14 0 1 0 .2 23.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M13 28V14.2L20 21.4 27 14.2V28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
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
  const color = tone === "light" ? "#ffffff" : "#0b0b0b";

  return (
    <span className="inline-flex items-center gap-2.5" style={{ color }}>
      <Mark />
      {word ? (
        <span className="text-[13px] leading-none font-medium tracking-[0.22em]">MONEY</span>
      ) : null}
    </span>
  );
}
