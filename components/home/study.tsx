"use client";

import { useEffect, useRef } from "react";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Study() {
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
    <section id="education" className="bg-paper py-16 text-ink sm:py-24">
      <div className={frame}>
        <p className="font-serif text-lg italic text-blue">{t.study.kicker}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-xl font-serif text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-normal">{t.study.title}</h2>
          <p className="text-sm text-muted">{t.study.hint}</p>
        </div>
      </div>
      <div ref={scroller} className="study-row mt-10 px-5 sm:px-10 lg:px-16">
        {t.study.items.map((item, index) => (
          <article key={item.title} className="study-card border border-ink/15 bg-ivory p-6">
            <p className="text-sm font-medium tabular-nums text-blue">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-6 font-serif text-3xl leading-tight">{item.title}</h3>
            <p className="mt-4 text-[15px] leading-7 text-muted">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
