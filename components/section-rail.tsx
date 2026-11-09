"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useCopy } from "@/components/language";

function SectionLinks({
  sections,
  active,
  onSelect,
  className,
  linkClassName,
}: {
  sections: { id: string; label: string }[];
  active: string;
  onSelect: (id: string) => void;
  className: string;
  linkClassName: string;
}) {
  return (
    <ul className={className}>
      {sections.map((item) => {
        const isActive = item.id === active;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`${linkClassName} ${
                isActive
                  ? "border-blue font-semibold text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
              onClick={() => onSelect(item.id)}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function SectionRail({ children }: { children: ReactNode }) {
  const { t } = useCopy();
  const railSections = t.rail.items;
  const [active, setActive] = useState<string>(railSections[0].id);

  useEffect(() => {
    const nodes = railSections
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [railSections]);

  useEffect(() => {
    const nav = document.querySelector("[data-rail='mobile']");
    if (!nav || getComputedStyle(nav).display === "none") return;
    nav
      .querySelector("a[aria-current='location']")
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [active]);

  return (
    <>
      <nav
        aria-label={t.rail.label}
        data-rail="mobile"
        className="sticky top-16 z-30 border-b border-ink/10 bg-ivory/95 backdrop-blur lg:hidden"
      >
        <SectionLinks
          sections={railSections}
          active={active}
          onSelect={setActive}
          className="flex gap-1 overflow-x-auto px-3 py-2"
          linkClassName="block whitespace-nowrap border-b-2 px-3 py-2 text-sm transition-colors"
        />
      </nav>
      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="hidden bg-ivory lg:block">
          <nav aria-label={t.rail.label} className="sticky top-24 h-fit px-6 py-16 xl:px-8">
            <SectionLinks
              sections={railSections}
              active={active}
              onSelect={setActive}
              className="space-y-0.5"
              linkClassName="block border-l-2 py-1.5 pl-3 text-sm transition-colors"
            />
          </nav>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </>
  );
}
