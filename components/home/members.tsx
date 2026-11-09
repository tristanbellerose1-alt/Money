"use client";

import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Members() {
  const { t } = useCopy();

  return (
    <section id="membres" className="bg-paper py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.members.kicker}</p>
        <h2 className="mt-5 max-w-3xl font-serif text-[2.3rem] leading-[1.08] tracking-[-0.03em] sm:text-[3rem]">
          {t.members.title}
        </h2>
        <ol className="mt-12 border-t border-ink/10">
          {t.members.profiles.map((item, index) => (
            <li
              key={item.title}
              className="grid gap-2 border-b border-ink/10 py-7 sm:grid-cols-[4rem_minmax(0,18rem)_1fr] sm:gap-8"
            >
              <span className="font-mono text-[13px] tabular-nums text-blue">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{item.title}</h3>
              <p className="text-[15px] leading-7 text-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
