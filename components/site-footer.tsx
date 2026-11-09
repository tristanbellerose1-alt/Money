import { footerLinks, instagramUrl } from "@/lib/site";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="shell flex flex-col gap-12 py-14 sm:py-16 lg:flex-row lg:items-end lg:justify-between">
        <Link
          href="/"
          className="font-serif text-xl tracking-[0.32em] text-ivory"
        >
          MONEY
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-4">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-line text-sm text-mist transition-colors duration-300 hover:text-ivory"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram (opens in a new tab)"
            className="link-line text-sm text-mist transition-colors duration-300 hover:text-ivory"
          >
            Instagram
          </a>
        </nav>
      </div>
      <div className="shell border-t border-ivory/10 py-6">
        <p className="text-xs tracking-[0.08em] text-mist">© 2026 MONEY</p>
      </div>
    </footer>
  );
}
