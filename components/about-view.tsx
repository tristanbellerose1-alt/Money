"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { frame } from "@/lib/site";

export function AboutView() {
  const { t } = useCopy();

  return (
    <article className="bg-ivory pt-40 pb-28 sm:pt-48">
      <div className={`${frame} grid gap-10 lg:grid-cols-12`}>
        <p className="eyebrow hero-fade text-muted lg:col-span-3">{t.founders.eyebrow}</p>
        <div className="lg:col-span-8">
          <h1 className="headline hero-fade max-w-[18ch]">{t.founders.title}</h1>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {t.founders.paragraphs.map((paragraph) => (
              <p key={paragraph} className="border-t border-ink/15 pt-6 text-[15px] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <Link href="/#founders" className="btn btn-ghost mt-14">
            <span aria-hidden>←</span>
            {t.founders.back}
          </Link>
        </div>
      </div>
    </article>
  );
}
