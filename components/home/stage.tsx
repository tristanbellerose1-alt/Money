"use client";

import { useEffect, useState } from "react";
import { useCopy } from "@/components/language";

export function Stage() {
  const { t } = useCopy();
  const chapters = [
    { id: "club", index: "00", label: t.position.kicker, title: t.position.title },
    { id: "trading", index: "01", label: t.trading.kicker, title: t.trading.title },
    { id: "education", index: "02", label: t.education.kicker, title: t.education.title },
    { id: "reseau", index: "03", label: t.network.kicker, title: t.network.title },
    { id: "salle", index: "04", label: t.room.kicker, title: t.room.title },
    { id: "membres", index: "05", label: t.members.kicker, title: t.members.title },
    { id: "membership", index: "06", label: t.membership.kicker, title: t.membership.title },
    { id: "founding", index: "07", label: t.founding.kicker, title: t.founding.title },
    { id: "founders", index: "08", label: t.founders.kicker, title: t.founders.title },
  ];
  const [active, setActive] = useState(chapters[0].id);
  const current = chapters.find((item) => item.id === active) ?? chapters[0];

  useEffect(() => {
    const nodes = ["club", "trading", "education", "reseau", "salle", "membres", "membership", "founding", "founders"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="relative hidden bg-ink text-ivory lg:block">
      <div className="sticky top-0 flex h-svh flex-col justify-between px-10 py-28 xl:px-14">
        <p className="font-mono text-[11px] tracking-[0.28em] text-blue">
          {current.index}
          <span className="mx-3 text-white/30">/</span>
          <span className="text-mist">{current.label}</span>
        </p>
        <h2 key={current.id} className="chapter-title max-w-lg font-serif text-[2.35rem] leading-[1.12] font-normal tracking-[-0.02em] xl:text-[2.85rem]">
          {current.title}
        </h2>
        <ol className="flex gap-2">
          {chapters.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === current.id ? "location" : undefined}
                className={`block h-1 w-7 transition-colors duration-500 ${
                  item.id === current.id ? "bg-blue" : "bg-white/20 hover:bg-white/50"
                }`}
              >
                <span className="sr-only">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
