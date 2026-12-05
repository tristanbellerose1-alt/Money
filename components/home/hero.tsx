"use client";

import type { CSSProperties } from "react";
import { useCopy } from "@/components/language";
import { goToSection } from "@/components/site-header";
import { frame, waitlistHref } from "@/lib/site";

export function Hero() {
  const { t } = useCopy();

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/club/lp-hero.jpg"
          alt={t.hero.alt}
          className="hero-media h-full w-full object-cover object-[center_42%] opacity-90"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,13,0.55)_0%,rgba(13,13,13,0.05)_32%,rgba(13,13,13,0.2)_58%,rgba(13,13,13,0.88)_100%)]" />
      </div>

      <div className={`${frame} relative mt-auto pt-40 pb-14 sm:pb-16`}>
        <p className="eyebrow hero-fade text-ivory/70" style={{ "--delay": "200ms" } as CSSProperties}>
          {t.hero.eyebrow}
        </p>
        <h1 className="display mt-6 max-w-[22ch]">
          {t.hero.title.map((line, index) => (
            <span key={line} className="hero-line pb-[0.06em]">
              <span style={{ "--delay": `${350 + index * 140}ms` } as CSSProperties}>{line}</span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-10 border-t border-ivory/20 pt-8">
          <div className="max-w-xl">
            {t.hero.body ? (
              <p
                className="hero-fade text-[16px] leading-[1.7] text-ivory/75"
                style={{ "--delay": "800ms" } as CSSProperties}
              >
                {t.hero.body}
              </p>
            ) : null}
            <p
              className="hero-fade mt-5 text-[12px] tracking-[0.08em] text-ivory/50 uppercase"
              style={{ "--delay": "900ms" } as CSSProperties}
            >
              {t.hero.meta}
            </p>
          </div>
          <div
            className="hero-fade flex flex-wrap items-center gap-3"
            style={{ "--delay": "950ms" } as CSSProperties}
          >
            <a
              href={waitlistHref}
              onClick={(event) => goToSection(event, waitlistHref)}
              className="btn btn-light"
            >
              {t.hero.primary}
              <span className="arrow" aria-hidden>
                →
              </span>
            </a>
            <a href="#club" onClick={(event) => goToSection(event, "/#club")} className="btn btn-ghost-light">
              {t.hero.secondary}
            </a>
          </div>
        </div>
      </div>

      <div
        className="hero-fade absolute right-5 bottom-14 hidden flex-col items-center gap-4 sm:right-10 xl:right-16 2xl:flex"
        style={{ "--delay": "1300ms" } as CSSProperties}
        aria-hidden
      >
        <span className="eyebrow text-ivory/60 [writing-mode:vertical-rl]">{t.hero.scroll}</span>
        <span className="scroll-cue" />
      </div>
    </section>
  );
}
