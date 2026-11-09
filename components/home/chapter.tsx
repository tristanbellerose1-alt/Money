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
      <h2 className="mt-3 font-serif text-[2rem] leading-[1.02] font-medium tracking-[-0.04em] text-ink">{title}</h2>
    </div>
  );
}
