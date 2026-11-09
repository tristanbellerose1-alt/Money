"use client";

import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

export function Hero() {
  const { t } = useCopy();

  return (
    <section id="hero" className="relative mt-16 min-h-[calc(100svh-4rem)] bg-ink text-white">
      <img
        src="/floor/floor-desk.jpg"
        alt={t.photos.desk}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/25" />
      <div className={`${frame} relative flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-40 pt-12 sm:pb-28`}>
        <p className="text-[12px] tracking-[0.22em] text-white/80 uppercase">{t.hero.kicker}</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.95] font-light tracking-[-0.03em]">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-md text-[15px] leading-7 text-white/80">{t.hero.body}</p>
        <a href={waitlistHref} className="pill mt-8 w-fit">
          {t.hero.waitlist}
        </a>
      </div>
      <nav aria-label={t.nav.primary} className="absolute inset-x-0 bottom-0 grid grid-cols-2 border-t border-white/30 sm:grid-cols-4">
        {t.hero.index.map((item) => (
          <a key={item.href} href={item.href} className="showroom-link">
            {item.label}
          </a>
        ))}
      </nav>
    </section>
  );
}
