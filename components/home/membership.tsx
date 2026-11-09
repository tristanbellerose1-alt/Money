"use client";

import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Membership() {
  const { t } = useCopy();

  return (
    <section id="membership" className="border-t border-ink/10 bg-paper py-16 text-ink sm:py-24 lg:min-h-[80svh] lg:py-28">
      <div className={frame}>
        <ChapterHead kicker={t.membership.kicker} title={t.membership.title} />
        <ul className="border-t border-ink/10">
          {t.membership.terms.map((item, index) => (
            <li key={item.title} className="line-row grid gap-2 border-b border-ink/10 py-6 sm:grid-cols-[3rem_minmax(0,1fr)]">
              <span className="text-sm font-medium tabular-nums text-blue">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-serif text-[1.65rem] leading-snug font-normal tracking-[-0.015em]">{item.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-7 text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15px]">{t.membership.note}</p>
      </div>
    </section>
  );
}
