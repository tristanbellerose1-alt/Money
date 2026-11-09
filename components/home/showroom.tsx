"use client";

import { useEffect, useRef } from "react";
import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

function Floors() {
  const { t } = useCopy();
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const max = node.scrollWidth - node.clientWidth;
      const atStart = node.scrollLeft <= 0 && event.deltaY < 0;
      const atEnd = node.scrollLeft >= max - 2 && event.deltaY > 0;
      if (atStart || atEnd) return;
      event.preventDefault();
      node.scrollLeft += event.deltaY;
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section id="monter" className="bg-white text-ink">
      <div className={`${frame} flex flex-wrap items-end justify-between gap-6 pt-20`}>
        <h2 className="max-w-xl text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] font-light">{t.ascent.title}</h2>
        <p className="max-w-xs text-sm leading-6 text-muted">{t.ascent.note}</p>
      </div>
      <div ref={scroller} className="mt-12 flex snap-x snap-mandatory overflow-x-auto">
        {t.ascent.floors.map((floor) => (
          <article
            key={floor.title}
            className="flex min-h-[62vh] w-[86vw] shrink-0 snap-start flex-col justify-end border-t border-l border-black/10 p-8 sm:w-[48vw] lg:w-[32vw] lg:p-12"
          >
            <h3 className="text-[clamp(2rem,3vw,3rem)] leading-none font-light">{floor.title}</h3>
            <p className="mt-5 max-w-sm text-[15px] leading-7 text-muted">{floor.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Showroom() {
  const { t } = useCopy();

  return (
    <>
      <section id="club" className="bg-white text-ink">
        <div className={`${frame} py-24 sm:py-32`}>
          <p className="text-[12px] tracking-[0.22em] text-muted uppercase">{t.position.kicker}</p>
          <h2 className="mt-6 max-w-4xl text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] font-light">{t.position.title}</h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">{t.position.paragraphs[0]}</p>
        </div>
      </section>
      <Floors />
      <section id="trading" className="grid min-h-svh bg-white lg:grid-cols-2">
        <img src="/floor/floor-desk.jpg" alt={t.photos.desk} className="h-[48vh] w-full object-cover lg:h-full" />
        <div className="flex flex-col justify-end px-6 py-16 sm:px-12 lg:px-16">
          <p className="text-[12px] tracking-[0.22em] text-muted uppercase">{t.trading.kicker}</p>
          <h2 className="mt-4 max-w-md text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] font-light">{t.trading.title}</h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-muted">{t.trading.body}</p>
          <p className="mt-10 text-sm">
            {t.trading.symbol}
            <span className="mx-3 text-black/30">/</span>
            {t.trading.notRecommendation}
          </p>
        </div>
      </section>
      <section id="education" className="bg-paper py-24 text-ink sm:py-32">
        <div className={frame}>
          <p className="text-[12px] tracking-[0.22em] text-muted uppercase">{t.study.kicker}</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] font-light">{t.study.title}</h2>
        </div>
        <div className="study-row mt-14 px-5 sm:px-10 lg:px-16">
          {t.study.items.map((item) => (
            <article key={item.title} className="study-card border-t border-black/15 pt-6">
              <h3 className="text-3xl font-light">{item.title}</h3>
              <p className="mt-4 text-[15px] leading-7 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="reseau" className="grid min-h-[80vh] bg-ink text-white lg:grid-cols-2">
        <div className="flex flex-col justify-end px-6 py-16 sm:px-12 lg:px-16">
          <p className="text-[12px] tracking-[0.22em] text-white/60 uppercase">{t.network.kicker}</p>
          <h2 className="mt-4 max-w-md text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] font-light">{t.network.title}</h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-white/70">{t.network.body}</p>
          <p className="mt-8 text-sm text-white/50">{t.network.peopleNote}</p>
          <ul className="mt-8">
            {t.network.people.map((person) => (
              <li key={person.name} className="flex items-baseline justify-between gap-6 border-t border-white/15 py-4">
                <span className="text-2xl font-light">{person.name}</span>
                <span className="text-sm text-white/60">
                  {person.role}
                  <span aria-hidden> · </span>
                  {person.city}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <img src="/floor/floor-city.jpg" alt={t.photos.city} className="h-[48vh] w-full object-cover lg:h-full" />
      </section>
      <section id="salle" className="relative min-h-svh bg-ink text-white">
        <img src="/floor/floor-table.jpg" alt={t.photos.table} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20" />
        <div className={`${frame} relative flex min-h-svh flex-col justify-end pb-16`}>
          <p className="text-[12px] tracking-[0.22em] text-white/75 uppercase">{t.room.kicker}</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.05] font-light">{t.room.title}</h2>
          <p className="mt-6 max-w-lg text-[15px] leading-7 text-white/80">{t.room.body}</p>
        </div>
      </section>
      <section id="membres" className="bg-white py-24 text-ink sm:py-32">
        <div className={frame}>
          <h2 className="max-w-3xl text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] font-light">{t.members.title}</h2>
          <ul className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.members.profiles.map((item) => (
              <li key={item.title}>
                <h3 className="text-2xl font-light">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="membership" className="bg-paper py-24 text-ink sm:py-32">
        <div className={frame}>
          <p className="text-[12px] tracking-[0.22em] text-muted uppercase">{t.membership.kicker}</p>
          <h2 className="mt-6 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] font-light">{t.membership.title}</h2>
          <ul className="mt-14 max-w-3xl border-t border-black/10">
            {t.membership.terms.map((item) => (
              <li key={item.title} className="grid gap-2 border-b border-black/10 py-6 sm:grid-cols-[14rem_1fr]">
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="text-[15px] leading-7 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px]">{t.membership.note}</p>
        </div>
      </section>
      <section id="founding" className="bg-ink py-24 text-white sm:py-32">
        <div className={frame}>
          <p className="text-[8rem] leading-none font-light tracking-[-0.05em] sm:text-[11rem]">100</p>
          <h2 className="mt-4 max-w-xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] font-light">{t.founding.title}</h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-white/70">{t.founding.body}</p>
          <a href={waitlistHref} className="pill mt-10">
            {t.founding.cta}
          </a>
        </div>
      </section>
      <section id="founders" className="bg-white py-24 text-ink sm:py-32">
        <div className={frame}>
          <p className="text-[12px] tracking-[0.22em] text-muted uppercase">{t.founders.kicker}</p>
          <h2 className="mt-6 max-w-3xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] font-light">{t.founders.title}</h2>
          <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-7 text-muted">
            {t.founders.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
