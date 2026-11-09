"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Position() {
  const { t } = useCopy();

  return (
    <section id="club" className="bg-ivory py-20 sm:py-28">
      <div className={`${frame} grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.8fr)] lg:gap-24`}>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.position.kicker}</p>
          <h2 className="mt-5 max-w-xl font-serif text-[2.3rem] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[3.1rem]">
            {t.position.title}
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-snug text-ink">{t.position.lead}</p>
          <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
            {t.position.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="lg:pt-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.position.notTitle}</p>
          <ul className="mt-6 border-t border-ink/10">
            {t.position.not.map((item) => (
              <li key={item} className="border-b border-ink/10 py-4 text-[15px] text-ink">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-2 border-blue pl-5 text-[15px] leading-7 text-ink">{t.position.is}</p>
        </div>
      </div>
    </section>
  );
}
