export function ChapterHead({
  index,
  kicker,
  title,
}: {
  index?: string;
  kicker: string;
  title: string;
}) {
  return (
    <div className="lg:hidden">
      {index ? <p className="font-mono text-[12px] tracking-[0.2em] text-blue">{index}</p> : null}
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{kicker}</p>
      <h2 className="mt-3 font-serif text-[1.85rem] leading-[1.15] font-normal tracking-[-0.02em] text-ink">{title}</h2>
    </div>
  );
}
