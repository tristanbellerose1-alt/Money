"use client";

import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Founders() {
  const { t } = useCopy();

  return (
    <section id="founders" className="border-t border-ink/10 bg-[#f6f6f4] py-16 text-ink sm:py-24 lg:min-h-[70svh] lg:py-28">
      <div className={frame}>
        <ChapterHead kicker={t.founders.kicker} title={t.founders.title} />
        <div className="max-w-xl space-y-4 text-[15px] leading-7 text-muted">
          {t.founders.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
