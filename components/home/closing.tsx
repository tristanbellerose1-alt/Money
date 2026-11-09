"use client";

import { useCopy } from "@/components/language";
import { Logo } from "@/components/logo";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame } from "@/lib/site";

export function Closing() {
  const { t } = useCopy();

  return (
    <section id="waitlist" className="bg-ink py-20 text-ivory sm:py-28">
      <div className={frame}>
        <Logo />
        <h2 className="mt-10 max-w-3xl font-serif text-[2.4rem] font-normal leading-[1.08] tracking-[-0.03em] sm:text-[3.1rem]">
          {t.closing.title}
        </h2>
        <p className="mt-6 text-[15px] text-mist sm:text-base">{t.closing.body}</p>
        <div className="mt-10">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
