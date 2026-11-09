"use client";

import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Room() {
  const { t } = useCopy();

  return (
    <section id="salle" className="border-t border-white/10 bg-ink py-16 text-ivory sm:py-24 lg:min-h-[88svh] lg:py-28">
      <div className={frame}>
        <ChapterHead index={t.room.index} kicker={t.room.kicker} title={t.room.title} tone="dark" />
        <img src="/floor/floor-table.jpg" alt={t.photos.table} className="mb-10 h-72 w-full object-cover sm:h-96" />
        <p className="max-w-xl text-[15px] leading-7 text-mist">{t.room.body}</p>
        <ol className="mt-10 border-t border-white/15">
          {t.room.gatherings.map((item, index) => (
            <li key={item.title} className="line-row grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[3rem_minmax(0,1fr)]">
              <span className="text-sm font-medium tabular-nums text-brass">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-serif text-[1.65rem] leading-snug font-normal tracking-[-0.015em]">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-mist">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 font-serif text-lg italic text-brass">{t.room.cities}</p>
        <p className="mt-3 text-sm text-mist">{t.room.later}</p>
      </div>
    </section>
  );
}
