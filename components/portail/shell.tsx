"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/lib/auth-actions";
import { memberHref } from "@/lib/mentor";
import { PortalProvider, usePortal } from "@/components/portail/portal-context";
import { ReadingBar } from "@/components/portail/reading-bar";
import "@/app/portail-cockpit.css";

const links = [
  { href: "/portail", label: "Tableau" },
  { href: "/portail/execution", label: "Exécution" },
  { href: "/portail/journal", label: "Journal" },
  { href: "/portail/strategie", label: "Stratégie" },
  { href: "/portail/risque", label: "Risque" },
  { href: "/portail/rapports", label: "Rapports" },
  { href: "/portail/mentor", label: "Mentor" },
];

export function PortailShell({ email, children }: { email: string; children: React.ReactNode }) {
  return (
    <PortalProvider email={email}>
      <ShellFrame>{children}</ShellFrame>
    </PortalProvider>
  );
}

function ShellFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { email, subject } = usePortal();

  return (
    <div className="cockpit">
      <header className="canopy sticky top-0 z-40">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4 sm:px-10 lg:px-14 xl:px-20">
          <Link href="/" className="text-lg font-semibold tracking-tight text-[#E6D6C3] md:text-xl">
            modelisys<span className="text-[#E0742D]">.</span>
          </Link>
          <span className="hidden h-5 w-px shrink-0 bg-[#E6D6C3]/25 sm:block" aria-hidden />
          <nav className="rail order-last flex w-full items-center gap-1 overflow-x-auto sm:order-none sm:w-auto sm:flex-1" aria-label="Portail membre">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={memberHref(link.href, subject)}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 px-2.5 py-2 text-[15px] transition-colors duration-200 xl:px-3 ${
                    active
                      ? "text-[#E6D6C3] underline decoration-[#E0742D] decoration-1 underline-offset-[10px]"
                      : "text-[#C9B8A5]/90 hover:text-[#E6D6C3]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-5 text-[13px]">
            <p className="hidden max-w-52 truncate text-[#C9B8A5]/80 lg:block">{email}</p>
            <Link href="/" className="text-[#C9B8A5]/90 transition-colors duration-200 hover:text-[#E6D6C3]">
              Accueil
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="text-[#E0742D] transition-colors duration-200 hover:text-[#E6D6C3]">
                Sortir
              </button>
            </form>
          </div>
        </div>
      </header>
      <ReadingBar />
      <main className="min-h-[calc(100vh-4.5rem)] overflow-x-clip px-6 py-8 sm:px-10 lg:px-14 lg:py-12 xl:px-20">{children}</main>
    </div>
  );
}
