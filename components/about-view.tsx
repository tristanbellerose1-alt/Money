"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

export function AboutView() {
  const { t } = useCopy();

  return (
    <article className="bg-ivory pt-40 pb-28 sm:pt-48">
      <div className={`${frame} grid gap-10 lg:grid-cols-12`}>
        <p className="eyebrow hero-fade text-muted lg:col-span-3">{t.aboutPage.eyebrow}</p>
        <div className="lg:col-span-8">
          <h1 className="headline hero-fade max-w-[18ch]">{t.aboutPage.title}</h1>
          <div className="mt-14 space-y-6">
            {t.aboutPage.why.map((paragraph) => (
              <p key={paragraph} className="lede text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-20 border-t border-ink/15 pt-12">
            <p className="eyebrow text-muted">{t.aboutPage.foundersEyebrow}</p>
            <h2 className="mt-6 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.1] font-light tracking-[-0.025em]">
              {t.aboutPage.foundersTitle}
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {t.aboutPage.foundersBody.map((paragraph) => (
                <p key={paragraph} className="border-t border-ink/15 pt-6 text-[15px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-6">
            <Link href="/" className="btn btn-ghost">
              <span aria-hidden>←</span>
              {t.aboutPage.back}
            </Link>
            <Link href={waitlistHref} className="link-line text-[14px]">
              {t.founding.cta} →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
