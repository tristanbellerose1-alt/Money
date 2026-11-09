"use client";

import { useEffect, useRef, useState } from "react";
import { ChapterHead } from "@/components/home/chapter";
import { Parallax } from "@/components/home/parallax";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function Position() {
  const { t } = useCopy();
  const listRef = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setSeen(true);
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="club" className="bg-ivory py-16 text-ink sm:py-24 lg:min-h-[88svh] lg:py-28">
      <div className={frame}>
        <ChapterHead kicker={t.position.kicker} title={t.position.title} />
        <p className="max-w-xl font-serif text-[1.65rem] leading-[1.25] font-normal tracking-[-0.015em] lg:text-[1.9rem]">{t.position.lead}</p>
        <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-7 text-muted">
          {t.position.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-14 font-serif text-lg italic text-muted">{t.position.notTitle}</p>
        <ul ref={listRef} className={`mt-4 border-t border-ink/10 ${seen ? "is-in" : ""}`}>
          {t.position.not.map((item, index) => (
            <li key={item} className="line-row border-b border-ink/10 py-4 text-[15px]">
              <span className="strike" style={{ transitionDelay: `${index * 90}ms` }}>
                {item}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-md border-l-2 border-blue pl-5 text-[15px] leading-7">{t.position.is}</p>
      </div>
      <div className="mt-16">
        <Parallax src="/floor/floor-city.jpg" alt={t.photos.city} />
      </div>
    </section>
  );
}
