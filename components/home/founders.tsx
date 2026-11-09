import { frame } from "@/lib/site";

export function Founders() {
  return (
    <section id="founders" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Founders
        </p>
        <h2 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          Built by traders. Built for traders.
        </h2>
        <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
          <p>
            Founded by two traders with different paths but the same obsession: the markets.
          </p>
          <p>
            One is building toward becoming a consistently profitable trader. The
            other is already trading with a funded account.
          </p>
          <p>
            We built MONEY because we wanted something we couldn&apos;t find: a
            serious place where traders could exchange ideas, build relationships
            and create opportunities beyond the chart.
          </p>
        </div>
      </div>
    </section>
  );
}
