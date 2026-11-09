"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Business() {
  const { t } = useCopy();

  return (
    <section id="business" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.business.kicker}</p>
        <h2 className="mt-5 max-w-4xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          {t.business.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">{t.business.body}</p>
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {t.business.topics.map((item) => (
            <li key={item.title} className="border-t border-ink/15 pt-6">
              <h3 className="text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
