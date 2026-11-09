"use client";

import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Education() {
  const { t } = useCopy();

  return (
    <section id="education" className="border-t border-ink/10 bg-ivory py-16 text-ink sm:py-24 lg:min-h-[88svh] lg:py-28">
      <div className={frame}>
        <ChapterHead index={t.education.index} kicker={t.education.kicker} title={t.education.title} />
        <p className="max-w-xl text-[15px] leading-7 text-muted">{t.education.body}</p>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-[1.65rem] leading-snug font-normal tracking-[-0.015em]">{t.education.personalTitle}</h3>
            <ul className="mt-5 border-t border-ink/10">
              {t.education.personal.map((item) => (
                <li key={item} className="line-row border-b border-ink/10 py-3 text-[15px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-[1.65rem] leading-snug font-normal tracking-[-0.015em]">{t.education.buildTitle}</h3>
            <ul className="mt-5 border-t border-ink/10">
              {t.education.build.map((item) => (
                <li key={item} className="line-row border-b border-ink/10 py-3 text-[15px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 max-w-xl border-l-2 border-blue pl-5 text-[15px] leading-7">{t.education.line}</p>
      </div>
    </section>
  );
}
