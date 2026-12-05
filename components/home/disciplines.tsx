"use client";

import { useState } from "react";
import { useCopy } from "@/components/language";
import { Reveal } from "@/components/home/motion";
import { frame } from "@/lib/site";

const focus: Record<string, string> = {
  markets: "50% 50%",
  corporate: "50% 50%",
};

export function Disciplines() {
  const { t } = useCopy();
  const items = t.disciplines.items;
  const [active, setActive] = useState(0);
  const current = items[active];

  function step(direction: number) {
    setActive((index) => (index + direction + items.length) % items.length);
  }

  return (
    <section id="disciplines" className="bg-paper py-24 sm:py-32">
      <div className={frame}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-muted">{t.disciplines.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[18ch]">{t.disciplines.title}</h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lede text-muted">{t.disciplines.body}</p>
          </Reveal>
        </div>

        <div
          role="tablist"
          aria-label={t.disciplines.choose}
          className="mt-16 -mx-5 flex overflow-x-auto border-b border-ink/15 px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
        >
          {items.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="discipline-panel"
                onClick={() => setActive(index)}
                className={`relative shrink-0 pr-8 pb-5 text-left text-[15px] transition-colors duration-500 lg:flex-1 lg:pr-4 ${
                  selected ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.name}
                <span
                  aria-hidden
                  className={`tab-bar absolute bottom-[-1px] left-0 h-[2px] w-full origin-left bg-ink ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div
          id="discipline-panel"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:col-span-7 lg:aspect-auto lg:min-h-[620px]">
            {items.map((item, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={item.id}
                src={item.image}
                alt={index === active ? item.alt : ""}
                aria-hidden={index !== active}
                loading={index === 0 ? "eager" : "lazy"}
                style={{ objectPosition: focus[item.id] ?? "50% 50%" }}
                className={`crossfade absolute inset-0 h-full w-full object-cover ${
                  index === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div key={current.id} className="hero-fade">
              <p className="eyebrow text-copper">{current.name}</p>
              <h3 className="mt-5 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.1] font-light tracking-[-0.025em]">
                {current.line}
              </h3>
              <p className="lede mt-6 text-muted">{current.body}</p>

              <ul className="mt-10 border-t border-ink/15">
                {current.tags.map((tag) => (
                  <li key={tag} className="flex items-center gap-4 border-b border-ink/15 py-3.5 text-[14px]">
                    <span className="h-px w-4 shrink-0 bg-copper" aria-hidden />
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="lede mt-8 text-muted">{t.disciplines.closing}</p>
            </div>

            <div className="mt-10 flex items-center gap-3 lg:mt-auto lg:pt-10">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="←"
                className="btn btn-ghost h-12 w-12 px-0"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="→"
                className="btn btn-ghost h-12 w-12 px-0"
              >
                →
              </button>
              <span className="ml-3 text-[13px] text-muted">
                {items[(active + 1) % items.length].name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
