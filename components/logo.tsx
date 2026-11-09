import { brand } from "@/lib/site";

export function Logo({
  tone = "light",
  word = true,
}: {
  tone?: "light" | "dark";
  word?: boolean;
}) {
  const color = tone === "light" ? "#FFFFFF" : "#111111";

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.75"
          y="0.75"
          width="20.5"
          height="20.5"
          fill="none"
          stroke="#2F6BFF"
          strokeWidth="1"
        />
        <path
          fill="#2F6BFF"
          d="M5.4 16.2V5.8h1.85l3.75 7.15L14.75 5.8H16.6v10.4h-1.55V8.55l-3.35 6.15h-.9L7 8.55v7.65H5.4Z"
        />
      </svg>
      {word ? (
        <span
          className="text-lg font-semibold tracking-tight md:text-xl"
          style={{ color }}
        >
          {brand}
        </span>
      ) : null}
    </span>
  );
}
