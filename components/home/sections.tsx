"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { CountUp, Reveal, Unveil } from "@/components/home/motion";
import { goToSection } from "@/components/site-header";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame, waitlistHref } from "@/lib/site";

export function Intro() {
  const { t } = useCopy();
  return (
    <section id="club" className="bg-ivory py-28 sm:py-40">
      <div className={`${frame} grid gap-10 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-3">
          <p className="eyebrow text-muted">{t.intro.eyebrow}</p>
        </Reveal>
        <div className="lg:col-span-9">
          <Reveal>
            <p className="text-[clamp(2rem,4.2vw,4rem)] leading-[1.08] font-light tracking-[-0.03em]">
              {t.intro.statement}
            </p>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <Reveal delay={120}>
              <p className="lede text-muted">{t.intro.body}</p>
            </Reveal>
            <Reveal delay={220}>
              <ul className="border-t border-ink/15">
                {t.intro.not.map((item) => (
                  <li key={item} className="flex items-center gap-4 border-b border-ink/15 py-4 text-[15px]">
                    <span className="h-px w-4 bg-copper" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Figures() {
  const { t } = useCopy();
  return (
    <section className="bg-ivory py-24 sm:py-28" aria-label={t.figures.eyebrow}>
      <div className={frame}>
        <Reveal>
          <p className="eyebrow text-muted">{t.figures.eyebrow}</p>
        </Reveal>
        <dl className="mt-12 grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4">
          {t.figures.items.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 90}
              className={`border-b border-ink/15 py-8 pr-6 lg:border-b-0 lg:py-10 ${
                index > 0 ? "lg:border-l lg:pl-8" : ""
              } ${index % 2 === 1 ? "border-l pl-6 lg:pl-8" : ""}`}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <CountUp
                  value={item.value}
                  className="block text-[clamp(3.5rem,7vw,6.5rem)] leading-none font-light tracking-[-0.05em]"
                />
                <span className="mt-5 block max-w-[16ch] text-[14px] leading-snug text-muted">{item.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-8 text-[13px] text-mist">{t.figures.note}</p>
      </div>
    </section>
  );
}

export function Desk() {
  const { t } = useCopy();
  return (
    <section id="trading" className="bg-ink py-28 text-ivory sm:py-36">
      <div className={`${frame} grid gap-16 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-ivory/55">{t.desk.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[14ch]">{t.desk.title}</h2>
            <p className="lede mt-8 max-w-md text-ivory/65">{t.desk.body}</p>
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-7">
          <article className="border border-ivory/15 bg-graphite">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/15 px-6 py-4 sm:px-8">
              <p className="eyebrow text-ivory/55">{t.desk.noteLabel}</p>
              <p className="eyebrow border border-copper/60 px-2.5 py-1 text-copper">{t.desk.notRecommendation}</p>
            </header>
            <div className="flex items-end justify-between gap-6 px-6 pt-10 pb-8 sm:px-8">
              <div>
                <p className="text-[13px] text-ivory/55">{t.desk.market}</p>
                <p className="mt-2 text-[clamp(2.25rem,4vw,3.5rem)] leading-none font-light tracking-[-0.03em]">
                  {t.desk.symbol}
                </p>
              </div>
            </div>
            <dl className="border-t border-ivory/15">
              {t.desk.fields.map((field) => (
                <div
                  key={field.title}
                  className="grid gap-1 border-b border-ivory/10 px-6 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:px-8"
                >
                  <dt className="text-[14px]">{field.title}</dt>
                  <dd className="text-[14px] leading-relaxed text-ivory/60">{field.body}</dd>
                </div>
              ))}
            </dl>
            <p className="px-6 py-5 text-[12px] leading-relaxed text-ivory/45 sm:px-8">{t.desk.disclaimer}</p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export function Network() {
  const { t } = useCopy();
  return (
    <section id="reseau" className="bg-ivory">
      <div className="relative">
        <Unveil src="/club/lp-dinner.jpg" alt={t.network.alt} className="h-[78svh] min-h-[520px] bg-ink" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,13,0)_40%,rgba(13,13,13,0.85)_100%)]" />
        <div className={`${frame} absolute inset-x-0 bottom-0 pb-12 text-ivory sm:pb-16`}>
          <Reveal>
            <p className="eyebrow text-ivory/65">{t.network.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[16ch]">{t.network.title}</h2>
          </Reveal>
        </div>
      </div>

      <div className={`${frame} grid gap-12 py-24 sm:py-28 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-4">
          <p className="lede text-muted">{t.network.body}</p>
          <p className="mt-6 text-[13px] text-mist">{t.network.note}</p>
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="eyebrow text-muted">{t.network.profilesTitle}</p>
          </Reveal>
          <ul className="mt-6 grid border-t border-ink/15 sm:grid-cols-2">
            {t.network.profiles.map((profile, index) => (
              <Reveal
                key={profile.title}
                as="li"
                delay={index * 80}
                className={`border-b border-ink/15 py-7 ${index % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"}`}
              >
                <h3 className="text-[19px] font-normal tracking-[-0.01em]">{profile.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{profile.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Room() {
  const { t } = useCopy();
  return (
    <section id="salle" className="bg-paper py-24 sm:py-32">
      <div className={`${frame} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-muted">{t.room.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[14ch]">{t.room.title}</h2>
            <p className="lede mt-8 max-w-md text-muted">{t.room.body}</p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-14 flex items-baseline gap-4 border-t border-ink/15 pt-6">
              <span className="h-px w-6 translate-y-[-0.35em] bg-copper" aria-hidden />
              <span className="text-[clamp(2.25rem,3.6vw,3.25rem)] leading-none font-light tracking-[-0.03em]">
                {t.room.city}
              </span>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Unveil src="/club/lp-library.jpg" alt={t.room.alt} className="aspect-[16/10] bg-ink" />
          <ul className="mt-2 border-t border-ink/15">
            {t.room.gatherings.map((item, index) => (
              <Reveal
                key={item.title}
                as="li"
                delay={index * 70}
                className="grid gap-1 border-b border-ink/15 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6"
              >
                <h3 className="text-[16px] font-normal">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Membership() {
  const { t } = useCopy();
  return (
    <section id="adhesion" className="bg-ivory py-28 sm:py-36">
      <div className={frame}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-muted">{t.membership.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[16ch]">{t.membership.title}</h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lede text-muted">{t.membership.body}</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {t.membership.terms.map((term, index) => (
            <Reveal
              key={term.title}
              as="li"
              delay={index * 90}
              className={`border-b border-ink/15 py-8 lg:border-b-0 lg:pr-8 ${index > 0 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <h3 className="text-[19px] font-normal">{term.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{term.body}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-10 text-[13px] text-mist">{t.membership.note}</p>
      </div>
    </section>
  );
}

export function Founding() {
  const { t } = useCopy();
  return (
    <section id="founding" className="grid bg-ink text-ivory lg:grid-cols-2">
      <Unveil
        src="/club/lp-lounge.jpg"
        alt={t.founding.alt}
        className="min-h-[420px] lg:min-h-[760px]"
        imageClassName="object-[15%_50%]"
      />
      <div className="flex flex-col justify-center px-5 py-20 sm:px-10 lg:px-16 xl:px-24">
        <Reveal>
          <p className="eyebrow text-ivory/55">{t.founding.eyebrow}</p>
          <p className="mt-10 text-[clamp(5rem,11vw,9.5rem)] leading-[0.85] font-light tracking-[-0.06em]">
            <CountUp value={100} />
          </p>
          <h2 className="mt-8 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.1] font-light tracking-[-0.025em]">
            {t.founding.title}
          </h2>
          <p className="lede mt-5 max-w-md text-ivory/65">{t.founding.body}</p>
        </Reveal>
        <Reveal delay={150}>
          <ul className="mt-10 max-w-md border-t border-ivory/15">
            {t.founding.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-4 border-b border-ivory/15 py-3.5 text-[15px] text-ivory/85">
                <span className="h-px w-4 bg-copper" aria-hidden />
                {benefit}
              </li>
            ))}
          </ul>
          <a
            href={waitlistHref}
            onClick={(event) => goToSection(event, waitlistHref)}
            className="btn btn-light mt-10"
          >
            {t.founding.cta}
            <span className="arrow" aria-hidden>
              →
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Founders() {
  const { t } = useCopy();
  return (
    <section id="founders" className="bg-ivory py-28 sm:py-36">
      <div className={`${frame} grid gap-10 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-3">
          <p className="eyebrow text-muted">{t.founders.eyebrow}</p>
        </Reveal>
        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="headline max-w-[18ch]">{t.founders.title}</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {t.founders.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 100}>
                <p className="border-t border-ink/15 pt-6 text-[15px] leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <Link href="/about" className="link-line mt-12 text-[14px]">
              {t.footer.founders} →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  const { t } = useCopy();
  return (
    <section id="waitlist" className="bg-graphite py-28 text-ivory sm:py-36">
      <div className={`${frame} grid gap-14 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-ivory/55">{t.closing.eyebrow}</p>
          <h2 className="headline mt-6 max-w-[14ch]">{t.closing.title}</h2>
          <p className="lede mt-8 max-w-md text-ivory/65">{t.closing.body}</p>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <WaitlistForm />
        </Reveal>
      </div>
    </section>
  );
}
