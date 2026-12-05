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
              <div className="space-y-5">
                {t.intro.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="lede text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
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
              <p className="mt-8 text-[15px] leading-relaxed text-ink">{t.intro.positioning}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Ambition() {
  const { t } = useCopy();
  return (
    <section id="ambition" className="bg-paper py-24 sm:py-32">
      <div className={frame}>
        <Reveal>
          <p className="eyebrow text-muted">{t.ambition.eyebrow}</p>
          <h2 className="headline mt-6 max-w-[22ch]">{t.ambition.title}</h2>
        </Reveal>
        <ul className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {t.ambition.steps.map((step, index) => (
            <Reveal
              key={step.title}
              as="li"
              delay={index * 90}
              className={`border-b border-ink/15 py-8 lg:border-b-0 lg:pr-8 ${index > 0 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <p className="eyebrow text-copper">{step.num}</p>
              <h3 className="mt-4 text-[19px] font-normal tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{step.body}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={200}>
          <p className="mt-12 max-w-2xl text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.35] font-light tracking-[-0.02em]">
            {t.ambition.signature}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  const { t } = useCopy();
  return (
    <section id="experience" className="bg-ivory py-28 sm:py-36">
      <div className={frame}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-muted">{t.experience.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[18ch]">{t.experience.title}</h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lede text-muted">{t.experience.body}</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {t.experience.items.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * 90}
              className={`border-b border-ink/15 py-8 lg:border-b-0 lg:pr-8 ${index > 0 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <h3 className="text-[19px] font-normal tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{item.body}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={200}>
          <p className="lede mt-12 max-w-3xl text-muted">{t.experience.closing}</p>
          <Link href="/club" className="link-line mt-8 inline-flex text-[14px]">
            {t.experience.cta} →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function OsTeaser() {
  const { t } = useCopy();
  return (
    <section id="trader-os" className="bg-ink py-28 text-ivory sm:py-36">
      <div className={frame}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-ivory/55">{t.osTeaser.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[16ch]">{t.osTeaser.title}</h2>
            <p className="lede mt-8 max-w-xl text-ivory/65">{t.osTeaser.body}</p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lede text-ivory/65">{t.osTeaser.system}</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid border-t border-ivory/20 sm:grid-cols-2 lg:grid-cols-3">
          {t.osTeaser.modules.map((module, index) => (
            <Reveal
              key={module.title}
              as="li"
              delay={index * 70}
              className="border-b border-ivory/10 py-7 lg:pr-8"
            >
              <h3 className="text-[17px] font-normal tracking-[-0.01em]">{module.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory/55">{module.body}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={180}>
          <Link href="/trader-os" className="btn btn-light mt-12">
            {t.osTeaser.cta}
            <span className="arrow" aria-hidden>
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function ProcessNote() {
  const { t } = useCopy();
  return (
    <section id="format" className="bg-paper py-20 sm:py-24">
      <div className={`${frame} grid gap-10 lg:grid-cols-12 lg:items-end`}>
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-muted">{t.process.eyebrow}</p>
          <h2 className="headline mt-6 max-w-[14ch]">{t.process.title}</h2>
          <p className="mt-6 text-[13px] text-mist">{t.process.disclaimer}</p>
          <Link href="/club" className="link-line mt-8 inline-flex text-[14px]">
            {t.process.cta} →
          </Link>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          <article className="border border-ink/15 bg-ivory">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 px-6 py-4">
              <p className="text-[13px] text-muted">{t.process.market}</p>
              <p className="text-[18px] font-normal tracking-[-0.02em]">{t.process.symbol}</p>
            </header>
            <dl>
              {t.process.fields.map((field) => (
                <div
                  key={field.title}
                  className="grid gap-1 border-b border-ink/10 px-6 py-4 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
                >
                  <dt className="text-[14px]">{field.title}</dt>
                  <dd className="text-[14px] leading-relaxed text-muted">{field.body}</dd>
                </div>
              ))}
            </dl>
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
        <Unveil src="/club/lp-dinner.jpg" alt={t.network.alt} className="h-[68svh] min-h-[440px] bg-ink" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,13,0)_40%,rgba(13,13,13,0.85)_100%)]" />
        <div className={`${frame} absolute inset-x-0 bottom-0 pb-12 text-ivory sm:pb-16`}>
          <Reveal>
            <p className="eyebrow text-ivory/65">{t.network.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[16ch]">{t.network.title}</h2>
          </Reveal>
        </div>
      </div>

      <div className={`${frame} grid gap-12 py-20 sm:py-24 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-5">
          <ul className="space-y-3">
            {t.network.lines.map((line) => (
              <li key={line} className="text-[15px] leading-relaxed text-muted">
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] font-normal text-ink">{t.network.principle}</p>
          <p className="mt-6 text-[13px] text-mist">{t.network.note}</p>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow text-muted">{t.network.profilesTitle}</p>
          </Reveal>
          <ul className="mt-6 grid border-t border-ink/15 sm:grid-cols-2">
            {t.network.profiles.map((profile, index) => (
              <Reveal
                key={profile.title}
                as="li"
                delay={index * 80}
                className={`border-b border-ink/15 py-6 ${index % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"}`}
              >
                <h3 className="text-[17px] font-normal tracking-[-0.01em]">{profile.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{profile.body}</p>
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
    <section id="salle" className="bg-paper py-20 sm:py-28">
      <div className={`${frame} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-muted">{t.room.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[14ch]">{t.room.title}</h2>
            <p className="lede mt-8 max-w-md text-muted">{t.room.body}</p>
            <p className="mt-10 text-[14px] text-mist">{t.room.cities}</p>
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Unveil src="/club/lp-gathering.jpg" alt={t.room.alt} className="aspect-[16/10] bg-ink" />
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

export function Beyond() {
  const { t } = useCopy();
  return (
    <section id="beyond" className="bg-ink py-24 text-ivory sm:py-32">
      <div className={frame}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-ivory/55">{t.beyond.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[16ch]">{t.beyond.title}</h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lede text-ivory/65">{t.beyond.body}</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid border-t border-ivory/20 sm:grid-cols-3">
          {t.beyond.universes.map((universe, index) => (
            <Reveal
              key={universe.title}
              as="li"
              delay={index * 90}
              className={`border-b border-ivory/10 py-8 sm:border-b-0 sm:pr-8 ${index > 0 ? "sm:border-l sm:border-ivory/15 sm:pl-8" : ""}`}
            >
              <h3 className="text-[19px] font-normal">{universe.title}</h3>
              <p className="mt-5 text-[14px] leading-relaxed text-ivory/55">{universe.items.join(" · ")}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={200}>
          <p className="lede mt-12 max-w-3xl text-ivory/65">{t.beyond.closing}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Culture() {
  const { t } = useCopy();
  return (
    <section id="culture" className="bg-ivory py-28 sm:py-36">
      <div className={frame}>
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-muted">{t.culture.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[16ch]">{t.culture.title}</h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="lede text-muted">{t.culture.body}</p>
          </Reveal>
        </div>
        <ul className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {t.culture.principles.map((principle, index) => (
            <Reveal
              key={principle.title}
              as="li"
              delay={index * 90}
              className={`border-b border-ink/15 py-8 lg:border-b-0 lg:pr-8 ${index > 0 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <h3 className="text-[19px] font-normal">{principle.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{principle.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Membership() {
  const { t } = useCopy();
  return (
    <section id="adhesion" className="bg-ink py-28 text-ivory sm:py-36">
      <div className={`${frame} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-ivory/55">{t.membership.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[14ch]">{t.membership.title}</h2>
            <p className="lede mt-8 max-w-md text-ivory/65">{t.membership.body}</p>
          </Reveal>
          <Reveal delay={150}>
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
            <p className="mt-8 max-w-md text-[13px] text-ivory/45">{t.membership.note}</p>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-ivory/55">{t.membership.includes}</p>
          <ul className="mt-6 border border-ivory/15 bg-graphite">
            {t.membership.terms.map((term) => (
              <li
                key={term.title}
                className="grid gap-2 border-b border-ivory/10 px-6 py-6 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:px-8"
              >
                <div className="flex items-center gap-3">
                  <span className="h-px w-4 shrink-0 bg-copper" aria-hidden />
                  <h3 className="text-[15px] font-normal">{term.title}</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-ivory/60">{term.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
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
            <CountUp value={10} />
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

export function Faq() {
  const { t } = useCopy();
  return (
    <section id="faq" className="bg-paper py-24 sm:py-32">
      <div className={`${frame} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow text-muted">{t.faq.eyebrow}</p>
            <h2 className="headline mt-6 max-w-[14ch]">{t.faq.title}</h2>
          </Reveal>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6">
          {t.faq.items.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * 60}
              className="grid gap-2 border-t border-ink/15 py-6 last:border-b sm:grid-cols-[1fr] sm:gap-3"
            >
              <h3 className="text-[17px] font-normal tracking-[-0.01em]">{item.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{item.body}</p>
            </Reveal>
          ))}
        </ul>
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
