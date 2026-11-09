"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Trading() {
  const { t } = useCopy();

  return (
    <section id="trading" className="bg-paper py-20 sm:py-28">
      <div className={frame}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <p className="font-mono text-[13px] tabular-nums text-blue">{t.trading.index}</p>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.trading.kicker}</p>
            <h2 className="mt-4 max-w-md font-serif text-[2.3rem] leading-[1.08] tracking-[-0.03em] sm:text-[3rem]">
              {t.trading.title}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-muted sm:text-base">{t.trading.body}</p>
            <ul className="mt-8 max-w-md border-t border-ink/10">
              {t.trading.points.map((point) => (
                <li key={point} className="border-b border-ink/10 py-3 text-[15px] text-ink">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-ink/15 bg-ivory">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{t.trading.noteLabel}</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">{t.trading.notRecommendation}</p>
            </div>
            <div className="grid sm:grid-cols-[11rem_minmax(0,1fr)]">
              <ul className="border-b border-ink/10 sm:border-b-0 sm:border-r">
                {t.trading.rooms.map((room) => (
                  <li
                    key={room.id}
                    className={`border-b border-ink/10 px-4 py-3 text-sm last:border-b-0 ${
                      room.id === t.trading.activeRoom ? "bg-blue text-ivory" : "text-ink"
                    }`}
                  >
                    {room.label}
                  </li>
                ))}
              </ul>
              <div className="px-5 py-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{t.trading.desk}</p>
                <p className="mt-3 font-serif text-4xl tracking-[-0.03em]">{t.trading.symbol}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{t.trading.disclaimer}</p>
                <dl className="mt-6 border-t border-ink/10">
                  {t.trading.fields.map((field) => (
                    <div key={field.title} className="grid gap-1 border-b border-ink/10 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{field.title}</dt>
                      <dd className="text-[15px] leading-6 text-ink">{field.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
