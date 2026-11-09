"use client";

import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Room() {
  const { t } = useCopy();

  return (
    <section id="salle" className="border-t border-ink/10 bg-ivory py-16 text-ink sm:py-24 lg:min-h-[88svh] lg:py-28">
      <div className={frame}>
        <ChapterHead index={t.room.index} kicker={t.room.kicker} title={t.room.title} />
        <p className="max-w-xl text-[15px] leading-7 text-muted">{t.room.body}</p>
        <ol className="mt-10 border-t border-ink/10">
          {t.room.gatherings.map((item, index) => (
            <li key={item.title} className="line-row grid gap-2 border-b border-ink/10 py-6 sm:grid-cols-[3rem_minmax(0,1fr)]">
              <span className="font-mono text-[12px] text-blue">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-serif text-[1.65rem] leading-snug font-normal tracking-[-0.015em]">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 font-mono text-[12px] uppercase tracking-[0.22em]">{t.room.cities}</p>
        <p className="mt-3 text-sm text-muted">{t.room.later}</p>
      </div>
    </section>
  );
}
