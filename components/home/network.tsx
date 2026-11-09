"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Network() {
  const { t } = useCopy();

  return (
    <section id="network" className="bg-charcoal py-20 text-ivory sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mist">{t.network.kicker}</p>
        <h2 className="mt-5 max-w-4xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight sm:text-[2.35rem] xl:text-[2.55rem]">
          {t.network.title}
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-mist sm:text-base">{t.network.body}</p>
        <ul className="mt-14 border-t border-white/15">
          {t.network.people.map((person, index) => (
            <li
              key={person.name}
              className="grid gap-4 border-b border-white/15 py-7 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-8"
            >
              <span className="font-mono text-[13px] tabular-nums text-blue">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{person.name}</h3>
                <p className="mt-1 text-[15px] text-mist">
                  {person.role}
                  <span aria-hidden> · </span>
                  {person.city}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {person.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-mist"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
