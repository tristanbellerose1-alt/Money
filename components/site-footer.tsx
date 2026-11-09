"use client";

import Link from "next/link";
import { useCopy } from "@/components/language";
import { Logo } from "@/components/logo";
import { socialLinks } from "@/lib/site";

export function SiteFooter() {
  const { t } = useCopy();
  const links = [...socialLinks, { label: t.footer.contact, href: "/contact" }];

  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto flex max-w-[1920px] flex-col gap-10 px-5 py-14 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo />
            <p className="mt-6 max-w-md text-[15px] leading-7 text-mist">{t.footer.line}</p>
          </div>
          <nav aria-label={t.footer.label} className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((item) =>
              item.href.startsWith("/") ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-mist transition-colors hover:text-ivory"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-mist transition-colors hover:text-ivory"
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MONEY CLUB</p>
          <p>{t.footer.club}</p>
        </div>
      </div>
    </footer>
  );
}
