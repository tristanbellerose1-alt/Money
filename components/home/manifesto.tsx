import { frame } from "@/lib/site";

export function Manifesto() {
  return (
    <section id="manifesto" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Manifesto
        </p>
        <h2 className="mt-6 max-w-4xl font-serif text-[2.15rem] font-normal leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.75rem] xl:text-[3.15rem]">
          Trading can be a lonely game.
          <span className="mt-2 block">It doesn&apos;t have to be.</span>
        </h2>
        <div className="mt-10 max-w-xl space-y-2 text-lg leading-snug text-ink">
          <p>Markets are competitive.</p>
          <p>The hours are long.</p>
          <p>The decisions are often made alone.</p>
        </div>
        <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
          <p>We believe the best traders shouldn&apos;t have to build their journey alone.</p>
          <p>
            MONEY brings together traders, market professionals, entrepreneurs
            and ambitious people who share a common obsession: getting better.
          </p>
        </div>
      </div>
    </section>
  );
}
