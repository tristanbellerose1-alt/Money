"use client";

import { useCopy } from "@/components/language";

export function HeroMarquee() {
  const { t } = useCopy();
  const items = t.marquee.items;

  return (
    <section
      aria-label={t.marquee.label}
      className="relative overflow-hidden border-y border-white/15 bg-ink"
    >
      <div className="hero-marquee-mask">
        <div className="hero-marquee-track">
          <div className="hero-marquee-row">
            {items.map((text) => (
              <span key={text} className="hero-marquee-item">
                <span className="hero-marquee-dot" />
                {text}
              </span>
            ))}
          </div>
          <div className="hero-marquee-row" aria-hidden>
            {items.map((text) => (
              <span key={`dup-${text}`} className="hero-marquee-item">
                <span className="hero-marquee-dot" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
