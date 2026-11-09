"use client";

import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Network() {
  const { t } = useCopy();

  return (
    <section id="reseau" className="border-t border-ink/10 bg-[#f6f6f4] py-16 text-ink sm:py-24 lg:min-h-[88svh] lg:py-28">
      <div className={frame}>
        <ChapterHead index={t.network.index} kicker={t.network.kicker} title={t.network.title} />
        <p className="max-w-xl text-[15px] leading-7 text-muted">{t.network.body}</p>
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{t.network.peopleNote}</p>
        <ul className="mt-4 border-t border-ink/10">
          {t.network.people.map((person, index) => (
            <li key={person.name} className="line-row border-b border-ink/10 py-5 transition-colors duration-300 hover:bg-ivory">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-[1.7rem] leading-tight font-normal tracking-[-0.02em] sm:text-[2rem]">{person.name}</h3>
                <span className="font-mono text-[11px] text-blue">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-2 text-[15px] text-muted">
                {person.role}
                <span aria-hidden> · </span>
                {person.city}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {person.tags.map((tag) => (
                  <li key={tag} className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 font-serif text-[1.65rem] leading-snug font-normal tracking-[-0.015em]">{t.network.businessTitle}</h3>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">{t.network.business}</p>
      </div>
    </section>
  );
}
