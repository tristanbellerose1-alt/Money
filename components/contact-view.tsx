"use client";

import { useCopy } from "@/components/language";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame, socialLinks } from "@/lib/site";

export function ContactView() {
  const { t } = useCopy();

  return (
    <article className="bg-ivory pt-40 pb-28 sm:pt-48">
      <div className={`${frame} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <p className="eyebrow hero-fade text-muted">{t.contact.eyebrow}</p>
          <h1 className="headline hero-fade mt-6 max-w-[14ch]">{t.contact.title}</h1>
          <p className="lede mt-8 max-w-md text-muted">{t.contact.body}</p>
          <ul className="mt-10 border-t border-ink/15">
            {socialLinks.map((item) => (
              <li key={item.label} className="border-b border-ink/15">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-4 text-[15px] transition-colors hover:text-muted"
                >
                  {item.label}
                  <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <WaitlistForm tone="light" />
        </div>
      </div>
    </article>
  );
}
