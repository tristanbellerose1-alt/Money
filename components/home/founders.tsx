"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Founders() {
  const { t } = useCopy();

  return (
    <section id="founders" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.founders.kicker}</p>
        <h2 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          {t.founders.title}
        </h2>
        <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
          {t.founders.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
