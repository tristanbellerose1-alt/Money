"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { Logo } from "@/components/logo";
import { brand, frame, socialLinks } from "@/lib/site";

export function SiteFooter() {
  const { t } = useCopy();
  const clubLinks = [
    { label: t.nav.club, href: "/club" },
    { label: t.nav.os, href: "/trader-os" },
    { label: t.nav.experience, href: "/#experience" },
    { label: t.nav.membership, href: "/#adhesion" },
  ];
  const houseLinks = [
    { label: t.footer.founders, href: "/a-propos" },
    { label: t.footer.contact, href: "/contact" },
    { label: t.nav.waitlist, href: "/#waitlist" },
  ];

  return (
    <footer className="bg-ink text-ivory">
      <div className={`${frame} pt-20 pb-10`}>
        <div className="grid gap-12 border-b border-ivory/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ivory/55">{t.footer.line}</p>
          </div>
          <nav aria-label={t.footer.label} className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <FooterColumn title={brand} links={clubLinks} />
            <FooterColumn title={t.footer.club} links={houseLinks} />
            <div>
              <p className="eyebrow text-ivory/40">{t.footer.social}</p>
              <ul className="mt-5 space-y-3">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-line text-[14px] text-ivory/75 transition-colors hover:text-ivory"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
        <div className="flex flex-col gap-3 pt-8 text-[12px] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {brand}</p>
          <p className="max-w-2xl sm:text-right">{t.footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="eyebrow text-ivory/40">{title}</p>
      <ul className="mt-5 space-y-3">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="link-line text-[14px] text-ivory/75 transition-colors hover:text-ivory">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
