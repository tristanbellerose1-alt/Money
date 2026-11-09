"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { LanguageSwitch, useCopy } from "@/components/language";
import { Logo } from "@/components/logo";
import { waitlistHref } from "@/lib/site";

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="none">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function goToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (typeof window === "undefined" || !href.startsWith("/#")) return;
  if (window.location.pathname !== "/") return;
  const id = decodeURIComponent(href.slice(2));
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", href);
}

export function SiteHeader() {
  const { t } = useCopy();
  const [open, setOpen] = useState(false);
  const links = [
    { label: t.nav.club, href: "/#club" },
    { label: t.nav.trading, href: "/#trading" },
    { label: t.nav.education, href: "/#education" },
    { label: t.nav.network, href: "/#reseau" },
    { label: t.nav.room, href: "/#salle" },
    { label: t.nav.membership, href: "/#membership" },
  ];

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/10 bg-ink/95 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-5 sm:px-10 lg:px-16 xl:px-20">
          <div className="flex items-center gap-6 md:gap-8">
            <Link
              href="/"
              className="flex items-center"
              onClick={(event) => {
                if (window.location.pathname !== "/") return;
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                window.history.pushState(null, "", "/");
                setOpen(false);
              }}
            >
              <Logo />
            </Link>
            <span className="hidden h-5 w-px bg-ivory/25 md:block" aria-hidden />
            <nav className="hidden items-center xl:flex" aria-label={t.nav.primary}>
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => goToSection(event, item.href)}
                  className="px-2.5 py-2 text-[15px] text-mist transition-colors hover:text-ivory xl:px-3"
                >
                  {item.label}
                </a>
              ))}
              <LanguageSwitch />
            </nav>
          </div>

          <a
            href={waitlistHref}
            onClick={(event) => goToSection(event, waitlistHref)}
            className="pill group hidden xl:inline-flex"
          >
            <Arrow />
            {t.nav.waitlist}
          </a>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-ivory xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className="xl:hidden">
        {open ? (
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/50"
            aria-label={t.nav.closeMenu}
            onClick={() => setOpen(false)}
          />
        ) : null}
        <div
          id="mobile-nav"
          hidden={!open}
          className="relative z-50 px-5 sm:px-10"
        >
          <nav
            aria-label={t.nav.mobile}
            className="border border-white/10 bg-charcoal/95 p-4 shadow-xl backdrop-blur-md"
          >
            <ul className="flex flex-col">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block px-3 py-3 text-mist hover:text-ivory"
                    onClick={(event) => {
                      goToSection(event, item.href);
                      setOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <LanguageSwitch />
            <div className="my-2 h-px bg-white/10" />
            <a
              href={waitlistHref}
              className="flex items-center gap-2 px-3 py-3 text-sm font-medium tracking-wide text-ivory"
              onClick={(event) => {
                goToSection(event, waitlistHref);
                setOpen(false);
              }}
            >
              {t.nav.waitlistShort}
              <Arrow />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
