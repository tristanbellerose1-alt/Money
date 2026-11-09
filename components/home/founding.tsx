"use client";

import { useEffect, useRef, useState } from "react";
import { ChapterHead } from "@/components/home/chapter";
import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

function Count() {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setValue(100);
        observer.disconnect();
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1100);
        const eased = 1 - (1 - progress) ** 3;
        setValue(Math.round(eased * 100));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={ref} className="block font-serif text-[clamp(4.25rem,12vw,7rem)] leading-none font-normal tracking-[-0.03em] text-brass tabular-nums">
      {String(value).padStart(3, "0")}
    </span>
  );
}

export function Founding() {
  const { t } = useCopy();

  return (
    <section id="founding" className="border-t border-white/10 bg-charcoal py-16 text-ivory sm:py-24 lg:py-28">
      <div className={frame}>
        <ChapterHead kicker={t.founding.kicker} title={t.founding.title} tone="dark" />
        <Count />
        <p className="mt-6 max-w-md text-[15px] leading-7 text-mist">{t.founding.body}</p>
        <ul className="mt-8 border-t border-white/15">
          {t.founding.benefits.map((item) => (
            <li key={item} className="line-row border-b border-white/15 py-3 text-[15px]">
              {item}
            </li>
          ))}
        </ul>
        <a href={waitlistHref} className="pill mt-8">
          {t.founding.cta}
        </a>
      </div>
    </section>
  );
}
