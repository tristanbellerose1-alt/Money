"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Club() {
  const { t } = useCopy();

  return (
    <section id="club" className="bg-paper py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          {t.club.kicker}
        </p>
        <h2 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          {t.club.title}
        </h2>
        <div className="mt-14 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {t.club.blocks.map((item) => (
            <article key={item.title} className="border-t border-ink/15 pt-6">
              <h3 className="text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-14 max-w-2xl border-l-2 border-blue pl-5 text-[15px] leading-[1.75] text-ink sm:text-base">
          {t.club.line}
        </p>
      </div>
    </section>
  );
}
