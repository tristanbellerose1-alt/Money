"use client";

import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Hero() {
  const { t } = useCopy();

  return (
    <section id="hero" className="relative bg-ink text-ivory">
      <div className={`${frame} flex min-h-[100svh] flex-col justify-end pb-10 pt-32 sm:pb-14 sm:pt-36`}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-blue">{t.hero.kicker}</p>
        <h1 className="mt-6 max-w-5xl font-serif text-[2.8rem] font-normal leading-[1.02] tracking-[-0.03em] sm:text-[4rem] lg:text-[5.2rem]">
          {t.hero.title}
        </h1>
        <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">{t.hero.body}</p>
        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <a href={waitlistHref} className="pill">
            <Arrow />
            {t.hero.waitlist}
          </a>
          <a href="#club" className="px-1 py-2 text-sm text-mist transition-colors hover:text-ivory">
            {t.hero.explore}
          </a>
        </div>
        <ol className="mt-16 grid border-t border-white/15 sm:mt-24 sm:grid-cols-4">
          {t.hero.index.map((item) => (
            <li key={item.href} className="border-b border-white/15 sm:border-b-0 sm:border-r sm:last:border-r-0">
              <a href={item.href} className="group flex items-baseline gap-4 px-0 py-4 sm:px-5 sm:first:pl-0">
                <span className="font-mono text-[12px] tabular-nums text-blue">{item.index}</span>
                <span className="text-sm text-ivory transition-colors group-hover:text-blue">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
