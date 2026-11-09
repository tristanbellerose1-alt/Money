"use client";

import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Trading() {
  const { t } = useCopy();

  return (
    <section id="trading" className="border-t border-ink/10 bg-[#f6f6f4] py-16 text-ink sm:py-24 lg:min-h-[88svh] lg:py-28">
      <div className={frame}>
        <ChapterHead index={t.trading.index} kicker={t.trading.kicker} title={t.trading.title} />
        <p className="max-w-xl text-[15px] leading-7 text-muted">{t.trading.body}</p>
        <ul className="mt-8 border-t border-ink/10">
          {t.trading.points.map((point) => (
            <li key={point} className="line-row border-b border-ink/10 py-3 text-[15px]">
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-12 border border-ink/15 bg-ivory">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{t.trading.noteLabel}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">{t.trading.notRecommendation}</p>
          </div>
          <div className="flex gap-2 overflow-x-auto border-b border-ink/10 px-4 py-3">
            {t.trading.rooms.map((room) => (
              <span
                key={room.id}
                className={`shrink-0 px-2 py-1 font-mono text-[11px] tracking-[0.08em] ${
                  room.id === t.trading.activeRoom ? "bg-ink text-ivory" : "text-muted"
                }`}
              >
                {room.label}
              </span>
            ))}
          </div>
          <div className="px-5 py-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{t.trading.desk}</p>
            <p className="mt-3 font-serif text-4xl leading-none font-normal tracking-[-0.02em]">{t.trading.symbol}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted">{t.trading.disclaimer}</p>
            <dl className="mt-6 border-t border-ink/10">
              {t.trading.fields.map((field) => (
                <div key={field.title} className="line-row grid gap-1 border-b border-ink/10 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{field.title}</dt>
                  <dd className="text-[15px] leading-6">{field.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
