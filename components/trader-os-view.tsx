"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

export function TraderOsView() {
  const { t } = useCopy();

  return (
    <article className="bg-ivory">
      <section className="bg-ink pt-40 pb-24 text-ivory sm:pt-48 sm:pb-32">
        <div className={`${frame} grid gap-10 lg:grid-cols-12`}>
          <p className="eyebrow hero-fade text-ivory/55 lg:col-span-3">{t.osPage.eyebrow}</p>
          <div className="lg:col-span-8">
            <p className="hero-fade text-[14px] text-ivory/55">{t.osPage.subtitle}</p>
            <h1 className="headline hero-fade mt-6 max-w-[18ch]">{t.osPage.title}</h1>
            <p className="lede hero-fade mt-10 max-w-2xl text-ivory/65">{t.osPage.body}</p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 sm:py-32">
        <div className={frame}>
          <ul className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
            {t.osPage.modules.map((module) => (
              <li key={module.title} className="border-b border-ink/15 py-10 sm:pr-8 lg:pr-10">
                <p className="eyebrow text-copper">{module.num}</p>
                <h2 className="mt-4 text-[22px] font-normal tracking-[-0.02em]">{module.title}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{module.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20 max-w-2xl border-t border-ink/15 pt-12">
            <h2 className="text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.15] font-light tracking-[-0.025em]">
              {t.osPage.closingTitle}
            </h2>
            <p className="lede mt-6 text-muted">{t.osPage.closingBody}</p>
            <Link href={waitlistHref} className="btn btn-solid mt-10">
              {t.osPage.cta}
              <span className="arrow" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
