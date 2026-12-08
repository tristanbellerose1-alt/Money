"use client"

import { useState, useEffect, useRef, type MouseEvent } from "react"
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react"
import Link from "next/link"
import { handleApprocheLandingLink } from "@/lib/approche-navigation"

type NavChild = { name: string; href: string; note: string }

type NavPanel = { text: string; cta: string; href: string }

type NavItem =
  | { name: string; href: string }
  | { name: string; href?: string; children: NavChild[]; panel: NavPanel }

const desktopNavItems: readonly NavItem[] = [
  {
    name: "Le club",
    href: "/#propos",
    children: [
      { name: "Le propos", href: "/#propos", note: "Ce que le club est, et ce qu’il n’est pas." },
      { name: "Le cercle", href: "/#cercle", note: "Revue chaque semaine, mentorat, rencontres au Québec." },
      { name: "Les tarifs", href: "/tarifs", note: "Le journal seul, ou l’adhésion. Le montant se confirme à la sélection." },
    ],
    panel: {
      text: "Un club privé, tenu par un CPA, CBV. On vient pour les marchés. On reste pour les personnes qui relisent le travail.",
      cta: "Lire le propos",
      href: "/#propos",
    },
  },
  {
    name: "Le métier",
    href: "/journal",
    children: [
      { name: "Aperçu", href: "/#portail", note: "Tableau, exécution, journal et risque, sur la page d’accueil." },
      { name: "Le portail", href: "/journal", note: "Tableau, exécution, journal, stratégie, risque, rapports, mentor." },
    ],
    panel: {
      text: "Le portail tient le métier : préparer la séance, noter le trade, mesurer, se faire relire.",
      cta: "Lire le portail",
      href: "/journal",
    },
  },
  {
    name: "Tarifs",
    href: "/tarifs",
  },
]

const mobileNavItems = desktopNavItems.flatMap((item) =>
  "children" in item
    ? [
        { name: item.name, href: item.href, indent: false },
        ...item.children.map((child) => ({ name: child.name, href: child.href, indent: true })),
      ]
    : [{ name: item.name, href: item.href, indent: false }],
)

/** Sur /, évite une navigation Next inutile et assure le scroll vers l’ancre. */
function goToLandingSection(e: MouseEvent<HTMLAnchorElement>, href: string) {
  if (typeof window === "undefined") return
  if (!href.startsWith("/#")) return
  if (window.location.pathname !== "/") return
  if (handleApprocheLandingLink(e, href)) return
  e.preventDefault()
  const hash = href.slice(1)
  const id = decodeURIComponent(hash.slice(1))
  const el = document.getElementById(id)
  if (window.location.hash === hash && el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
    return
  }
  window.location.hash = hash
}

function DesktopMenuPanel({
  item,
  onNavigate,
}: {
  item: Extract<NavItem, { children: NavChild[] }>
  onNavigate: () => void
}) {
  return (
    <div className="relative overflow-hidden rounded-b-2xl border border-white/10 border-t-0 bg-[#10141c]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1920px] md:grid-cols-[minmax(0,1fr)_minmax(22rem,32rem)]">
        <div className="flex flex-col justify-center px-5 py-7 sm:px-10 lg:px-16 lg:py-9 xl:px-20">
          {item.children.map((sub, index) => (
            <Link
              key={sub.name}
              href={sub.href}
              onClick={(e) => {
                goToLandingSection(e, sub.href)
                onNavigate()
              }}
              className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-[#E6D6C3]/12 py-5 first:pt-1 last:border-b-0 last:pb-1"
            >
              <span aria-hidden className="text-[11px] font-medium tabular-nums tracking-[0.18em] text-[#E0742D]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-medium leading-snug tracking-[-0.02em] text-[#E6D6C3] transition-colors duration-200 group-hover:text-white">
                  {sub.name}
                </span>
                <span aria-hidden className="mt-1 block max-w-xl text-sm leading-relaxed text-[#C9B8A5]/72">
                  {sub.note}
                </span>
              </span>
              <span
                aria-hidden
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6D6C3]/40 text-[#E6D6C3] transition duration-200 group-hover:border-[#E0742D] group-hover:bg-[#E0742D] group-hover:text-[#161A22]"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="relative flex flex-col justify-between overflow-hidden border-t border-[#E6D6C3]/12 px-5 py-7 sm:px-10 md:border-t-0 md:border-l md:px-12 md:py-9 lg:px-14 xl:pr-20">
          <div
            className="pointer-events-none absolute -right-[20%] -top-[30%] h-[160%] w-[80%] rounded-full"
            aria-hidden
            style={{
              background: "radial-gradient(circle, rgba(230,214,195,0.14) 0%, rgba(230,214,195,0) 68%)",
              filter: "blur(28px)",
            }}
          />
          <div className="relative">
            <span className="block h-px w-10 bg-[#E0742D]" aria-hidden />
            <p className="mt-5 text-[1.65rem] font-medium leading-[1.28] tracking-[-0.02em] text-balance text-[#E6D6C3]">
              {item.panel.text}
            </p>
          </div>
          <Link
            href={item.panel.href}
            onClick={(e) => {
              goToLandingSection(e, item.panel.href)
              onNavigate()
            }}
            className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-[#E6D6C3]/75 px-4 py-2 text-sm text-[#E6D6C3] transition hover:border-[#E6D6C3] hover:bg-[#E6D6C3] hover:text-[#222732]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden />
            {item.panel.cta}
          </Link>
        </div>
      </div>
    </div>
  )
}

export function GlassmorphismNav() {
  const [isOpen, setIsOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(true)
  const [hasLoaded, setHasLoaded] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasLoaded(true)
    }, 100)

    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        const currentScrollY = window.scrollY
        setScrolled(currentScrollY > 20)

        if (currentScrollY > 50) {
          if (currentScrollY > lastScrollY.current && currentScrollY - lastScrollY.current > 5) {
            setIsVisible(false)
          } else if (lastScrollY.current - currentScrollY > 5) {
            setIsVisible(true)
          }
        } else {
          setIsVisible(true)
        }

        lastScrollY.current = currentScrollY
      }
    }

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", controlNavbar, { passive: true })

      return () => {
        window.removeEventListener("scroll", controlNavbar)
        clearTimeout(timer)
      }
    }

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  return (
    <>
      <nav
        className={`fixed top-3 right-3 left-3 z-50 transition-all duration-500 sm:top-4 sm:right-4 sm:left-4 ${
          isVisible || isOpen || openMenu ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"
        } ${hasLoaded ? "" : "opacity-0 translate-y-4"}`}
        style={{
          transition: hasLoaded ? "all 0.5s ease-out" : "opacity 0.8s ease-out, transform 0.8s ease-out",
        }}
      >
        <div
          className="relative z-[60] w-full"
          onMouseLeave={() => setOpenMenu(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null)
          }}
        >
          <div
            className={`px-4 py-3 transition-all duration-300 sm:px-6 lg:px-8 ${
              scrolled || openMenu
                ? `border border-white/10 bg-[#10141c]/95 shadow-[0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-md ${
                    openMenu ? "rounded-t-2xl border-b-0" : "rounded-2xl"
                  }`
                : ""
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-5 lg:gap-7">
                <Link
                  href="/"
                  className="shrink-0 text-[15px] font-medium tracking-[-0.04em] text-white"
                  onClick={(e) => {
                    if (typeof window === "undefined") return
                    if (window.location.pathname !== "/") return
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: "smooth" })
                    setIsOpen(false)
                    setOpenMenu(null)
                  }}
                >
                  modelisys<span className="text-[#E0742D]">.</span>
                </Link>

                <div className="hidden items-center lg:flex">
                  {desktopNavItems.map((item) => {
                    const itemClass =
                      "px-2.5 py-2 text-[13px] whitespace-nowrap text-white/58 transition-colors duration-200 hover:text-white"
                    const triggerClass = `inline-flex items-center gap-1.5 ${itemClass} ${
                      openMenu === item.name ? "text-[#E6D6C3] underline decoration-[#E6D6C3] underline-offset-8" : ""
                    }`
                    if ("children" in item) {
                      return item.href ? (
                        <Link
                          key={item.name}
                          href={item.href}
                          aria-expanded={openMenu === item.name}
                          aria-haspopup="true"
                          onMouseEnter={() => setOpenMenu(item.name)}
                          onFocus={() => setOpenMenu(item.name)}
                          onClick={(e) => goToLandingSection(e, item.href!)}
                          className={triggerClass}
                        >
                          {item.name}
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 opacity-70 transition-transform ${openMenu === item.name ? "rotate-180" : ""}`}
                            aria-hidden
                          />
                        </Link>
                      ) : (
                        <button
                          key={item.name}
                          type="button"
                          aria-expanded={openMenu === item.name}
                          aria-haspopup="true"
                          onMouseEnter={() => setOpenMenu(item.name)}
                          onFocus={() => setOpenMenu(item.name)}
                          className={triggerClass}
                        >
                          {item.name}
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 opacity-70 transition-transform ${openMenu === item.name ? "rotate-180" : ""}`}
                            aria-hidden
                          />
                        </button>
                      )
                    }
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onMouseEnter={() => setOpenMenu(null)}
                        onClick={(e) => goToLandingSection(e, item.href)}
                        className={itemClass}
                      >
                        {item.name}
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="hidden items-center gap-2 lg:flex">
                <Link
                  href="/login"
                  onMouseEnter={() => setOpenMenu(null)}
                  className="px-2.5 py-2 text-[13px] text-white/58 transition-colors duration-200 hover:text-white"
                >
                  Connexion
                </Link>
                <Link
                  href="/#demo"
                  onMouseEnter={() => setOpenMenu(null)}
                  onClick={(e) => goToLandingSection(e, "/#demo")}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E0742D] py-2 pr-2 pl-4 text-[13px] font-medium text-[#1a120c] transition hover:bg-[#f0a06a]"
                >
                  Candidater
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1a120c]/10">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                className="flex h-11 w-11 items-center justify-center text-white lg:hidden"
              >
                <div className="relative w-6 h-6">
                  <Menu
                    size={24}
                    className={`absolute inset-0 transition-all duration-300 ${
                      isOpen ? "opacity-0 rotate-180 scale-75" : "opacity-100 rotate-0 scale-100"
                    }`}
                  />
                  <X
                    size={24}
                    className={`absolute inset-0 transition-all duration-300 ${
                      isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-75"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
          {desktopNavItems.map((item) =>
            "children" in item && openMenu === item.name ? (
              <div
                key={item.name}
                className="absolute inset-x-0 top-full z-50 hidden animate-in fade-in-0 slide-in-from-top-1 shadow-[0_28px_48px_-24px_rgba(0,0,0,0.55)] duration-200 lg:block"
              >
                <DesktopMenuPanel item={item} onNavigate={() => setOpenMenu(null)} />
              </div>
            ) : null,
          )}
        </div>

        <div className="lg:hidden">
          <div className={`mt-2 ${isOpen ? "block" : "hidden"}`} aria-hidden={!isOpen}>
            <div className="max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#10141c] px-6 py-6 shadow-[0_28px_60px_rgba(0,0,0,0.45)]">
              <div className="flex flex-col">
                {mobileNavItems.map((item, index) =>
                  item.href ? (
                    <Link
                      key={`${item.href}-${item.name}-${index}`}
                      href={item.href}
                      className={`club-rise border-b border-white/10 py-3.5 text-left text-[#E6D6C3] transition-colors duration-200 hover:text-white ${
                        item.indent ? "pl-4 text-[15px] text-[#C9B8A5]/80" : "text-[1.65rem] font-light tracking-[-0.03em]"
                      }`}
                      style={{ animationDelay: `${index * 45}ms` }}
                      onClick={(e) => {
                        goToLandingSection(e, item.href!)
                        setIsOpen(false)
                      }}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <p
                      key={item.name}
                      className="club-rise border-b border-white/10 py-3.5 text-[1.65rem] font-light tracking-[-0.03em] text-[#E6D6C3]"
                      style={{ animationDelay: `${index * 45}ms` }}
                    >
                      {item.name}
                    </p>
                  ),
                )}
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/login"
                    className="py-2 text-sm text-[#C9B8A5] transition-colors duration-200 hover:text-[#E6D6C3]"
                    onClick={() => setIsOpen(false)}
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/#demo"
                    className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#E0742D] py-2.5 pr-2 pl-5 text-sm font-medium text-[#1a120c] transition hover:bg-[#f0a06a]"
                    onClick={(e) => {
                      goToLandingSection(e, "/#demo")
                      setIsOpen(false)
                    }}
                  >
                    Candidater
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a120c]/10">
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
