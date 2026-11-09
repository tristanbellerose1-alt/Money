"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Room() {
  const { t } = useCopy();

  return (
    <section id="salle" className="bg-charcoal py-20 text-ivory sm:py-28">
      <div className={frame}>
        <p className="font-mono text-[13px] tabular-nums text-blue">{t.room.index}</p>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-mist">{t.room.kicker}</p>
        <h2 className="mt-4 max-w-3xl font-serif text-[2.3rem] leading-[1.08] tracking-[-0.03em] sm:text-[3rem]">
          {t.room.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-mist sm:text-base">{t.room.body}</p>
        <ol className="mt-12 border-t border-white/15">
          {t.room.gatherings.map((item, index) => (
            <li
              key={item.title}
              className="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[4rem_minmax(0,16rem)_1fr] sm:items-baseline sm:gap-8"
            >
              <span className="font-mono text-[13px] tabular-nums text-blue">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="text-[15px] leading-7 text-mist">{item.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory">{t.room.cities}</p>
        <p className="mt-3 text-sm text-mist">{t.room.later}</p>
      </div>
    </section>
  );
}
