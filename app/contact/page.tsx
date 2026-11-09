import type { Metadata } from "next";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame, socialLinks } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Join the MONEY founding list. Applications are not open in this preview.",
};

export default function ContactPage() {
  return (
    <article className="bg-ivory pt-28 pb-24">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Contact
        </p>
        <h1 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.55rem]">
          Join the founding list.
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-muted">
          Instagram, X, YouTube and Discord are named here as the club&apos;s
          future channels. The links go to those platforms. They are not active
          MONEY profiles yet.
        </p>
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
