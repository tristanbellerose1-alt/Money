"use client";

import { useEffect, useState } from "react";
import { useCopy } from "@/components/language";
import { frame, waitlistHref } from "@/lib/site";

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "America/Toronto",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const pick = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "00";
      return `${pick("hour")}:${pick("minute")}:${pick("second")}`;
    };
    const kick = window.setTimeout(() => setTime(format()), 0);
    const timer = window.setInterval(() => setTime(format()), 1000);
    return () => {
      window.clearTimeout(kick);
      window.clearInterval(timer);
    };
  }, []);

  return <span className="font-mono tabular-nums tracking-[0.14em]">{time || "——:——:——"}</span>;
}

export function Hero() {
  const { t, lang } = useCopy();
  const city = lang === "fr" ? "Montréal" : "Montreal";

  return (
    <section id="hero" className="relative overflow-hidden bg-ink text-ivory">
      <div className="hero-scan" aria-hidden="true" />
      <p className="pointer-events-none absolute -right-6 top-16 hidden select-none font-serif text-[18vh] leading-none font-medium tracking-[-0.08em] text-white/[0.045] [writing-mode:vertical-rl] lg:block">
        MONEY
      </p>
      <div className={`${frame} relative flex min-h-[100svh] flex-col justify-between pb-8 pt-28`}>
        <div className="hero-rise flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.28em] text-blue">{t.hero.kicker}</p>
          <p className="font-mono text-[11px] tracking-[0.18em] text-mist">
            {city}
            <span className="mx-3 text-white/25">/</span>
            <Clock />
          </p>
        </div>
        <div className="hero-rise hero-rise-late max-w-6xl">
          <h1 className="font-serif text-[clamp(2.7rem,7.4vw,6.4rem)] leading-[0.92] font-medium tracking-[-0.05em]">
            {t.hero.title}
          </h1>
        </div>
        <div className="hero-rise hero-rise-later grid gap-10 lg:grid-cols-[minmax(0,28rem)_1fr] lg:items-end">
          <div>
            <p className="max-w-md text-[15px] leading-7 text-mist">{t.hero.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href={waitlistHref} className="pill">
                {t.hero.waitlist}
              </a>
              <a href="#club" className="link-quiet">
                {t.hero.explore}
              </a>
            </div>
          </div>
          <ol className="grid border-t border-white/15 sm:grid-cols-4">
            {t.hero.index.map((item) => (
              <li key={item.href} className="border-b border-white/15 sm:border-b-0 sm:border-r sm:last:border-r-0">
                <a href={item.href} className="group flex items-baseline justify-between gap-4 py-4 sm:px-4 sm:first:pl-0">
                  <span className="font-mono text-[11px] text-blue">{item.index}</span>
                  <span className="text-sm tracking-wide text-ivory transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-blue">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
