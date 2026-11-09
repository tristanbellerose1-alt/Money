"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Trading() {
  const { t } = useCopy();

  return (
    <section id="trading" className="bg-paper py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          {t.trading.kicker}
        </p>
        <h2 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          {t.trading.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">
          {t.trading.body}
        </p>

        <div className="mt-14 border border-ink/15 bg-ivory">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              {t.trading.noteLabel}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
              {t.trading.notRecommendation}
            </p>
          </div>
          <div className="grid lg:grid-cols-[16rem_minmax(0,1fr)]">
            <ul className="border-b border-ink/10 lg:border-b-0 lg:border-r">
              {t.trading.rooms.map((room) => (
                <li
                  key={room.id}
                  className={`border-b border-ink/10 px-5 py-3 text-sm last:border-b-0 ${
                    room.id === t.trading.activeRoom ? "bg-blue text-ivory" : "text-ink"
                  }`}
                >
                  {room.label}
                </li>
              ))}
            </ul>
            <div className="px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                {t.trading.desk}
              </p>
              <p className="mt-3 font-serif text-4xl tracking-[-0.03em] text-ink">{t.trading.symbol}</p>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted">{t.trading.disclaimer}</p>
              <dl className="mt-8 border-t border-ink/10">
                {t.trading.fields.map((field) => (
                  <div
                    key={field.title}
                    className="grid gap-1 border-b border-ink/10 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
                  >
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                      {field.title}
                    </dt>
                    <dd className="text-[15px] leading-7 text-ink">{field.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
