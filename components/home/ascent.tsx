"use client";

import { useEffect, useRef, useState } from "react";
import { useCopy } from "@/components/language";

export function Ascent() {
  const { t } = useCopy();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const floors = t.ascent.floors;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const total = node.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      const next = Math.min(floors.length - 1, Math.floor((passed / Math.max(total, 1)) * floors.length));
      setActive(next);
    };
    const kick = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(kick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [floors.length]);

  return (
    <section id="monter" ref={ref} className="relative h-[280vh] bg-ink text-ivory">
      <div className="sticky top-0 flex h-svh flex-col justify-center px-5 sm:px-10 lg:px-16">
        <p className="font-serif text-lg italic text-brass">{t.ascent.kicker}</p>
        <h2 className="mt-3 max-w-xl font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.1] font-normal">{t.ascent.title}</h2>
        <ol className="mt-10 border-t border-white/15">
          {floors.map((floor, index) => {
            const on = index === active;
            const passed = index < active;
            return (
              <li
                key={floor.index}
                className={`floor-row grid border-b border-white/15 py-3 sm:grid-cols-[4rem_minmax(0,16rem)_1fr] sm:items-baseline sm:gap-8 ${
                  on ? "translate-x-2 text-ivory" : passed ? "text-ivory/80" : "text-white/35"
                }`}
              >
                <span className={`text-sm font-medium tabular-nums ${on ? "text-blue" : ""}`}>{floor.index}</span>
                <h3 className={`font-serif text-2xl ${on ? "text-brass" : ""}`}>{floor.title}</h3>
                <p className={`text-[15px] leading-6 ${on ? "text-ivory" : "hidden sm:block"}`}>{floor.body}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-sm text-mist">{t.ascent.note}</p>
      </div>
    </section>
  );
}
