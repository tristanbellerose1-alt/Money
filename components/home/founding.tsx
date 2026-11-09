"use client";

import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

export function Founding() {
  const { t } = useCopy();

  return (
    <section id="founding" className="bg-charcoal py-20 text-ivory sm:py-28">
      <div className={`${frame} grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end`}>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-blue">{t.founding.kicker}</p>
          <p className="mt-6 font-sans text-[5.5rem] font-semibold leading-none tracking-[-0.06em] text-ivory tabular-nums sm:text-[7.5rem]">
            100
          </p>
          <h2 className="mt-4 max-w-md text-[1.85rem] font-semibold leading-[1.15] tracking-tight sm:text-[2.15rem]">
            {t.founding.title}
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-mist">{t.founding.body}</p>
        </div>
        <div>
          <ul className="border-t border-white/15">
            {t.founding.benefits.map((item) => (
              <li key={item} className="border-b border-white/15 py-4 text-[15px] text-ivory">
                {item}
              </li>
            ))}
          </ul>
          <a href={waitlistHref} className="pill mt-8">
            {t.founding.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
