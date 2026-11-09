"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Manifesto() {
  const { t } = useCopy();

  return (
    <section id="manifesto" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          {t.manifesto.kicker}
        </p>
        <h2 className="mt-6 max-w-4xl font-serif text-[2.15rem] font-normal leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.75rem] xl:text-[3.15rem]">
          {t.manifesto.title}
          <span className="mt-2 block">{t.manifesto.titleLine2}</span>
        </h2>
        <div className="mt-10 max-w-xl space-y-2 text-lg leading-snug text-ink">
          {t.manifesto.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
          {t.manifesto.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
