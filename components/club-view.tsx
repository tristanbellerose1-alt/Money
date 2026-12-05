"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

export function ClubView() {
  const { t } = useCopy();

  return (
    <article className="bg-ivory">
      <section className="bg-ink pt-40 pb-24 text-ivory sm:pt-48 sm:pb-32">
        <div className={`${frame} grid gap-10 lg:grid-cols-12`}>
          <p className="eyebrow hero-fade text-ivory/55 lg:col-span-3">{t.clubPage.eyebrow}</p>
          <div className="lg:col-span-8">
            <h1 className="headline hero-fade max-w-[16ch]">{t.clubPage.title}</h1>
            <p className="lede hero-fade mt-10 max-w-2xl text-ivory/65">{t.clubPage.body}</p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 sm:py-32">
        <div className={frame}>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow text-muted">{t.clubPage.weekEyebrow}</p>
              <h2 className="headline mt-6 max-w-[14ch]">{t.clubPage.weekTitle}</h2>
            </div>
            <ul className="lg:col-span-7 lg:col-start-6">
              {t.clubPage.week.map((item) => (
                <li key={item.title} className="grid gap-2 border-t border-ink/15 py-7 last:border-b">
                  <h3 className="text-[18px] font-normal tracking-[-0.01em]">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <Link href={waitlistHref} className="btn btn-solid mt-16">
            {t.clubPage.cta}
            <span className="arrow" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
}
