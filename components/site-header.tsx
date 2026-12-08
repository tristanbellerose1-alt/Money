"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitch, useCopy } from "@/components/language";
import { Logo } from "@/components/logo";
import { brand, waitlistHref } from "@/lib/site";

export function goToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (typeof window === "undefined" || !href.startsWith("/#")) return;
  if (window.location.pathname !== "/") return;
  const target = document.getElementById(decodeURIComponent(href.slice(2)));
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.pushState(null, "", href);
}

export function SiteHeader() {
  const { t } = useCopy();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/" && !scrolled && !open;

  const links = [
    { label: t.nav.club, href: "/club" },
    { label: t.nav.experience, href: "/#experience" },
    { label: t.nav.os, href: "/trader-os" },
    { label: t.nav.about, href: "/a-propos" },
    { label: t.nav.membership, href: "/#adhesion" },
    { label: "Journal", href: "/portail" },
  ];

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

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
      <div
        className={`header-shell border-b ${
          overHero
            ? "border-transparent bg-transparent text-ivory"
            : "border-ink/10 bg-ivory/90 text-ink backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto grid h-[72px] max-w-[1920px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-10 lg:px-12 xl:px-16">
          <nav className="hidden items-center gap-9 lg:flex" aria-label={t.nav.primary}>
            {links.map((item) =>
              item.href.startsWith("/#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => goToSection(event, item.href)}
                  className="link-line text-[13px] font-normal tracking-[0.01em]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="link-line text-[13px] font-normal tracking-[0.01em]"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <button
            type="button"
            className="-ml-2 flex h-11 items-center gap-3 px-2 text-[13px] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform duration-500 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
            <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
          </button>

          <Link
            href="/"
            aria-label={brand}
            className="justify-self-center"
            onClick={(event) => {
              setOpen(false);
              if (window.location.pathname !== "/") return;
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              window.history.pushState(null, "", "/");
            }}
          >
            <Logo className="pl-[0.18em]" />
          </Link>

          <div className="flex items-center justify-end gap-6">
            <div>
              <LanguageSwitch />
            </div>
            <Link
              href="/login"
              className={`btn hidden h-10 px-5 text-[13px] sm:inline-flex ${
                overHero ? "btn-ghost-light" : "btn-ghost"
              }`}
            >
              Connexion
            </Link>
            <a
              href={waitlistHref}
              onClick={(event) => goToSection(event, waitlistHref)}
              className={`btn hidden h-10 px-5 text-[13px] lg:inline-flex ${
                overHero ? "btn-ghost-light" : "btn-solid"
              }`}
            >
              {t.nav.waitlist}
            </a>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`menu-panel fixed inset-x-0 top-[72px] bottom-0 bg-ivory text-ink lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label={t.nav.mobile} className="flex h-full flex-col px-5 pt-8 pb-10 sm:px-10">
          <ul className="border-t border-ink/10">
            {links.map((item) => (
              <li key={item.href} className="border-b border-ink/10">
                {item.href.startsWith("/#") ? (
                  <a
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    className="flex items-center justify-between py-5 text-[26px] font-light tracking-[-0.02em]"
                    onClick={(event) => {
                      goToSection(event, item.href);
                      setOpen(false);
                    }}
                  >
                    {item.label}
                    <span aria-hidden className="text-base text-mist">
                      →
                    </span>
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    className="flex items-center justify-between py-5 text-[26px] font-light tracking-[-0.02em]"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    <span aria-hidden className="text-base text-mist">
                      →
                    </span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between gap-4">
            <LanguageSwitch />
            <Link href="/login" tabIndex={open ? 0 : -1} className="btn btn-ghost" onClick={() => setOpen(false)}>
              Connexion
            </Link>
            <a
              href={waitlistHref}
              tabIndex={open ? 0 : -1}
              className="btn btn-solid"
              onClick={(event) => {
                goToSection(event, waitlistHref);
                setOpen(false);
              }}
            >
              {t.nav.waitlist}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
