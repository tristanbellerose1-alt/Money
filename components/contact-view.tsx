"use client";

import { useCopy } from "@/components/language";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame, socialLinks } from "@/lib/site";

export function ContactView() {
  const { t } = useCopy();

  return (
    <article className="bg-ivory pt-28 pb-24">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">{t.contact.kicker}</p>
        <h1 className="mt-5 max-w-3xl font-serif text-[2rem] leading-[1.15] font-normal tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          {t.contact.title}
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-muted">{t.contact.body}</p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink underline decoration-ink/30 underline-offset-4"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <WaitlistForm tone="light" />
        </div>
      </div>
    </article>
  );
}
