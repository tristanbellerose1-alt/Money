"use client";

import { useCopy } from "@/components/language";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame } from "@/lib/site";

export function Closing() {
  const { t } = useCopy();

  return (
    <section id="waitlist" className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <div className={`${frame} relative`}>
        <h2 className="max-w-3xl text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.08] font-light">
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
