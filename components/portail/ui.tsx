export const fieldClass =
  "mt-2 w-full rounded-xl border border-[#E6D6C3]/15 bg-[#10141c]/70 px-3 py-2 text-sm text-[#E6D6C3] outline-none focus:border-[#E0742D]";

export function Card({
  title,
  action,
  children,
  className = "",
  accent = "#E0742D",
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  accent?: string;
}) {
  return (
    <section className={className}>
      {title ? (
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="flex items-center gap-3 text-[11px] tracking-[0.24em] text-[#C9B8A5] uppercase">
            <span className="h-px w-7" style={{ background: accent }} aria-hidden />
            {title}
          </h2>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function Kpi({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "positive" | "negative";
}) {
  const color = tone === "negative" ? "text-[#e07a5f]" : "text-[#E6D6C3]";
  return (
    <article>
      <p className="text-[10px] tracking-[0.2em] text-[#C9B8A5] uppercase">{label}</p>
      <p className={`readout mt-3 text-3xl ${color}`}>{value}</p>
      {hint ? <p className="mt-2 text-xs text-[#C9B8A5]">{hint}</p> : null}
    </article>
  );
}

export function Field({
  label,
  children,
  wide,
}: {
  label: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <label className={wide ? "sm:col-span-2 lg:col-span-3" : ""}>
      <span className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">{label}</span>
      {children}
    </label>
  );
}
