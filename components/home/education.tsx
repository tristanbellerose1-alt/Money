"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Education() {
  const { t } = useCopy();

  return (
    <section id="education" className="bg-ink py-20 text-ivory sm:py-28">
      <div className={frame}>
        <p className="font-mono text-[13px] tabular-nums text-blue">{t.education.index}</p>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-mist">{t.education.kicker}</p>
        <h2 className="mt-4 max-w-3xl font-serif text-[2.3rem] leading-[1.08] tracking-[-0.03em] sm:text-[3rem]">
          {t.education.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-mist sm:text-base">{t.education.body}</p>
        <div className="mt-14 grid gap-12 border-t border-white/15 pt-10 md:grid-cols-2 md:gap-20">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">{t.education.personalTitle}</h3>
            <ul className="mt-5 border-t border-white/15">
              {t.education.personal.map((item) => (
                <li key={item} className="border-b border-white/15 py-3 text-[15px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight">{t.education.buildTitle}</h3>
            <ul className="mt-5 border-t border-white/15">
              {t.education.build.map((item) => (
                <li key={item} className="border-b border-white/15 py-3 text-[15px]">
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
