"use client";

import { useEffect, useState } from "react";
import { useCopy } from "@/components/language";
import { Tape } from "@/components/home/tape";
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

  return <span className="tabular-nums">{time || "——:——:——"}</span>;
}

export function Hero() {
  const { t, lang } = useCopy();
  const city = lang === "fr" ? "Montréal" : "Montreal";

  return (
    <section id="hero" className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-ivory">
      <img
        src="/floor/floor-desk.jpg"
        alt={t.photos.desk}
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25" />
      <div className="hero-scan" aria-hidden="true" />
      <div className={`${frame} relative flex flex-1 flex-col justify-between pb-8 pt-28`}>
        <div className="hero-rise flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-lg italic text-brass">{t.hero.kicker}</p>
          <p className="text-sm text-mist">
            {city}
            <span className="mx-3 text-white/25">/</span>
            <Clock />
          </p>
        </div>
        <div className="hero-rise hero-rise-late max-w-6xl">
          <h1 className="font-serif text-[clamp(2.45rem,5.5vw,4.7rem)] leading-[1.08] font-normal tracking-[-0.02em]">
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
              <a href="#monter" className="link-quiet">
                {t.hero.explore}
              </a>
            </div>
          </div>
          <ol className="grid border-t border-white/15 sm:grid-cols-4">
            {t.hero.index.map((item) => (
              <li key={item.href} className="border-b border-white/15 sm:border-b-0 sm:border-r sm:last:border-r-0">
                <a href={item.href} className="group flex items-baseline justify-between gap-4 py-4 sm:px-4 sm:first:pl-0">
                  <span className="text-sm font-medium tabular-nums text-brass">{item.index}</span>
                  <span className="text-[15px] text-ivory transition-colors duration-300 group-hover:text-brass">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Tape />
    </section>
  );
}
