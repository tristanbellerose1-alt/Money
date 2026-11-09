"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CtaLink } from "@/components/cta-link";
import { experienceHref, navLinks } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-ink text-ivory transition-colors duration-300 ${
        scrolled ? "border-b border-ivory/15" : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-serif text-[1.05rem] tracking-[0.32em] text-ivory"
        >
          MONEY
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-line py-3 text-[0.78rem] tracking-[0.08em] text-mist transition-colors duration-300 hover:text-ivory"
            >
              {link.label}
            </a>
          ))}
          <CtaLink href={experienceHref}>Discover the experience</CtaLink>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <div className="hidden sm:contents">
            <CtaLink href={experienceHref}>Discover the experience</CtaLink>
          </div>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-6 bg-ivory transition duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-6 bg-ivory transition duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        ref={panelRef}
        id="mobile-nav"
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] z-40 bg-ink transition duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="shell flex flex-col gap-2 pt-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-serif text-[2.6rem] leading-tight text-ivory"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <CtaLink
            href={experienceHref}
            className="mt-8 w-fit"
            onClick={() => setOpen(false)}
          >
            Discover the experience
          </CtaLink>
        </nav>
      </div>
    </header>
  );
}
