export function ChapterHead({
  index,
  kicker,
  title,
  tone = "light",
}: {
  index?: string;
  kicker: string;
  title: string;
  tone?: "light" | "dark";
}) {
  const accent = tone === "dark" ? "text-brass" : "text-blue";
  const quiet = tone === "dark" ? "text-mist" : "text-muted";
  const heading = tone === "dark" ? "text-ivory" : "text-ink";

  return (
    <div className="lg:hidden">
      {index ? <p className={`text-sm font-medium tabular-nums ${accent}`}>{index}</p> : null}
      <p className={`mt-3 font-serif text-lg italic ${quiet}`}>{kicker}</p>
      <h2 className={`mt-2 font-serif text-[1.85rem] leading-[1.15] font-normal tracking-[-0.02em] ${heading}`}>{title}</h2>
    </div>
  );
}
