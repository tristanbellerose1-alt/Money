"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Network() {
  const { t } = useCopy();

  return (
    <section id="reseau" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="font-mono text-[13px] tabular-nums text-blue">{t.network.index}</p>
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.network.kicker}</p>
        <h2 className="mt-4 max-w-3xl font-serif text-[2.3rem] leading-[1.08] tracking-[-0.03em] sm:text-[3rem]">
          {t.network.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">{t.network.body}</p>
        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{t.network.peopleNote}</p>
        <ul className="mt-4 border-t border-ink/10">
          {t.network.people.map((person, index) => (
            <li
              key={person.name}
              className="grid gap-3 border-b border-ink/10 py-6 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-center sm:gap-8"
            >
              <span className="font-mono text-[13px] tabular-nums text-blue">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{person.name}</h3>
                <p className="mt-1 text-[15px] text-muted">
                  {person.role}
                  <span aria-hidden> · </span>
                  {person.city}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {person.tags.map((tag) => (
                  <li key={tag} className="border border-ink/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-14 max-w-2xl">
          <h3 className="text-lg font-semibold tracking-tight">{t.network.businessTitle}</h3>
          <p className="mt-4 text-[15px] leading-[1.75] text-muted sm:text-base">{t.network.business}</p>
        </div>
      </div>
    </section>
  );
}
