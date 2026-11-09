"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Events() {
  const { t } = useCopy();

  return (
    <section id="events" className="bg-paper">
      <div className={`${frame} py-16 sm:py-20 lg:py-24 xl:py-28`}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.events.kicker}</p>
        <h2 className="mt-6 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          {t.events.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">{t.events.body}</p>
        <ol className="mt-12 border-t border-ink/10">
          {t.events.gatherings.map((item, index) => (
            <li
              key={item.title}
              className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ink/10 py-7 sm:grid-cols-[5.5rem_minmax(0,16rem)_1fr] sm:gap-x-8 sm:py-8"
            >
              <span className="font-mono text-[13px] tabular-nums text-blue">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{item.title}</h3>
              <p className="col-start-2 mt-2 text-[15px] leading-[1.7] text-muted sm:col-start-3 sm:mt-0">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.events.cities}</p>
      </div>
    </section>
  );
}
