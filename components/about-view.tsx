"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function AboutView() {
  const { t } = useCopy();

  return (
    <article className="bg-ivory pt-28 pb-24">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.founders.kicker}</p>
        <h1 className="mt-5 max-w-3xl font-serif text-[2rem] leading-[1.15] font-normal tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          {t.founders.title}
        </h1>
        <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
          {t.founders.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Link href="/#founders" className="pill pill-ink mt-10">
          {t.founders.back}
        </Link>
      </div>
    </article>
  );
}
