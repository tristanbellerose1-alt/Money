"use client";

import { useCopy } from "@/components/language";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame } from "@/lib/site";

export function Closing() {
  const { t } = useCopy();

  return (
    <section id="waitlist" className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <p aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-0 select-none font-serif text-[28vw] leading-[0.75] font-medium tracking-[-0.07em] text-white/[0.05]">
        MONEY
      </p>
      <div className={`${frame} relative`}>
        <h2 className="max-w-4xl font-serif text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
          {t.closing.title}
        </h2>
        <p className="mt-6 text-[15px] text-mist">{t.closing.body}</p>
        <div className="mt-12">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
