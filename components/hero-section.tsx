"use client"

import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { HeroMarquee } from "@/components/hero-marquee"
import { HeroValueSystem } from "@/components/hero-value-system"
import { scrollToApprocheSection } from "@/lib/approche-navigation"
import { scrollToLandingId } from "@/lib/landing-scroll"

const HORIZONS = [
  {
    index: "01",
    title: "Marchés",
    body: "Le métier d’abord. Journal, risque, exécution, stratégie. On se corrige sur le processus.",
    id: "portail",
  },
  {
    index: "02",
    title: "Cercle",
    body: "Mentorat et revue chaque semaine. Les mêmes personnes, pas un fil de signaux.",
    id: "cercle",
  },
] as const

function ClubHero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = HORIZONS[index]

  useEffect(() => {
    if (paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % HORIZONS.length)
    }, 4600)
    return () => window.clearInterval(timer)
  }, [paused, index])

  return (
    <div className="flex min-h-[calc(100svh-6.75rem)] flex-col justify-between px-5 pt-24 pb-6 sm:px-8 sm:pt-28 lg:px-12 lg:pt-28 lg:pb-7 xl:px-16">
      <div className="grid items-end gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,24rem)] lg:gap-16 xl:gap-24">
        <div className="max-w-[44rem]">
          <p className="club-rise text-[11px] tracking-[0.32em] text-[#E6D6C3]/55 uppercase">Club privé</p>
          <p className="club-rise mt-3 text-[13px] text-[#E0742D]" style={{ animationDelay: "90ms" }}>
            Québec · Tenu par un CPA, CBV
          </p>
          <h1 className="mt-8 text-[clamp(3.4rem,7.2vw,7.1rem)] leading-[0.9] font-light tracking-[-0.055em] text-[#F4EFE6]">
            <span className="club-rise block" style={{ animationDelay: "160ms" }}>
              S’entraider
            </span>
            <span className="club-rise block" style={{ animationDelay: "260ms" }}>
              pour réussir.
            </span>
          </h1>
          <p
            className="club-rise mt-6 text-[clamp(1.35rem,2vw,1.75rem)] font-light tracking-[-0.03em] text-[#E0742D]"
            style={{ animationDelay: "380ms" }}
          >
            D’abord sur les marchés.
          </p>
          <p
            className="club-rise mt-6 max-w-xl text-[15px] leading-[1.7] text-[#E6D6C3]/68 sm:text-base"
            style={{ animationDelay: "480ms" }}
          >
            Modelisys réunit des traders qui veulent progresser ensemble. On tient un journal, un risque et une revue,
            et on se corrige. Les mêmes personnes, pas un fil de signaux.
          </p>
          <div className="club-rise mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center" style={{ animationDelay: "580ms" }}>
            <button
              type="button"
              onClick={() => scrollToLandingId("demo")}
              className="group inline-flex items-center gap-3 rounded-full bg-[#E0742D] py-2.5 pr-2 pl-5 text-sm font-medium text-[#1a120c] transition hover:bg-[#f0a06a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0742D]"
            >
              Demander une place
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a120c]/10">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollToLandingId("propos")}
              className="px-1 py-2 text-sm text-[#E6D6C3]/75 transition hover:text-[#F4EFE6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0742D]/60"
            >
              Découvrir le club
            </button>
          </div>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
          }}
        >
          <p className="text-[11px] tracking-[0.28em] text-[#E6D6C3]/40 uppercase">L’horizon</p>
          <p
            key={active.index}
            aria-hidden
            className="club-rise pointer-events-none absolute -top-6 right-0 text-[7.5rem] leading-none font-light tracking-[-0.06em] text-white/[0.045] tabular-nums"
          >
            {active.index}
          </p>
          <div className="relative mt-8">
            <span className="absolute top-3 bottom-3 left-[5px] w-px bg-white/10" aria-hidden />
            <span
              className="absolute top-3 left-[5px] w-px origin-top bg-[#E0742D] transition-[height] duration-700 ease-out"
              style={{ height: `calc(${index / (HORIZONS.length - 1)} * (100% - 1.5rem))` }}
              aria-hidden
            />
            <ol>
              {HORIZONS.map((item, itemIndex) => {
                const selected = itemIndex === index
                return (
                  <li key={item.index} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-4 py-3.5">
                    <span
                      className={`relative z-10 mt-1.5 h-[11px] w-[11px] rounded-full border transition-colors duration-500 ${
                        selected ? "border-[#E0742D] bg-[#E0742D]" : "border-white/25 bg-[#0c0e12]"
                      }`}
                      aria-hidden
                    />
                    <div>
                      <button
                        type="button"
                        aria-current={selected ? "step" : undefined}
                        onClick={() => setIndex(itemIndex)}
                        className="group flex w-full items-baseline justify-between gap-4 text-left"
                      >
                        <span
                          className={`text-[1.35rem] font-light tracking-[-0.03em] transition-colors duration-500 ${
                            selected ? "text-[#F4EFE6]" : "text-white/38 group-hover:text-white/70"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className={`text-[11px] tabular-nums tracking-[0.18em] ${selected ? "text-[#E0742D]" : "text-white/25"}`}>
                          {item.index}
                        </span>
                      </button>
                      <div className={`club-fold ${selected ? "is-open" : ""}`} aria-hidden={selected ? undefined : true}>
                        <div>
                          <p className="pt-2 pr-6 text-sm leading-relaxed text-[#E6D6C3]/62">{item.body}</p>
                          <button
                            type="button"
                            tabIndex={selected ? 0 : -1}
                            onClick={() => scrollToLandingId(item.id)}
                            className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-[#E0742D] transition hover:text-[#f0a06a]"
                          >
                            Voir
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[11px] tracking-[0.22em] text-[#E6D6C3]/40 uppercase">
        <p>Première génération</p>
        <p>Aucun signal</p>
        <p>Sélection</p>
      </div>
    </div>
  )
}

export function HeroSection({ variant = "accompagnement" }: { variant?: "accompagnement" | "services" }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (variant === "services") return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [variant])

  if (variant === "services") {
    return (
      <section id="hero" className="scroll-mt-24 bg-[#e6e2db] px-3 pt-3 pb-3 sm:px-4 sm:pt-4 sm:pb-4">
        <div className="relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#0c0e12] shadow-[0_28px_70px_rgba(28,24,20,0.18)]">
          <div className="club-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="club-foil pointer-events-none absolute inset-0" aria-hidden />
          <div
            className="pointer-events-none absolute -top-[20%] -right-[8%] h-[70%] w-[55%] rounded-full"
            aria-hidden
            style={{
              background: "radial-gradient(circle, rgba(224,116,45,0.16) 0%, rgba(224,116,45,0) 68%)",
              filter: "blur(28px)",
            }}
          />
          <div
            className="pointer-events-none absolute bottom-[-18%] -left-[10%] h-[46%] w-[70%] rounded-full"
            aria-hidden
            style={{
              background: "radial-gradient(circle, rgba(230,214,195,0.08) 0%, rgba(230,214,195,0) 70%)",
              filter: "blur(24px)",
            }}
          />
          <div className="relative">
            <ClubHero />
            <HeroMarquee />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="hero" ref={sectionRef} className="relative overflow-hidden scroll-mt-24">
      <div className="pointer-events-none absolute inset-0" style={{ background: "#222732" }}>
        <div
          className="absolute -right-[6%] -top-[22%] h-[70%] w-[55%] rounded-full"
          aria-hidden
          style={{
            background: "radial-gradient(circle, rgba(230,214,195,0.16) 0%, rgba(230,214,195,0) 68%)",
            filter: "blur(36px)",
          }}
        />
        <div
          className="absolute -left-[18%] top-[46%] h-[34%] w-[140%] -rotate-[14deg]"
          aria-hidden
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(230,214,195,0.16) 28%, rgba(224,116,45,0.38) 62%, transparent 88%)",
            filter: "blur(22px)",
          }}
        />
        <div
          className="absolute -left-[10%] bottom-[-6%] h-[16%] w-[120%] -rotate-[12deg]"
          aria-hidden
          style={{
            background:
              "linear-gradient(90deg, transparent 8%, rgba(224,116,45,0.42) 46%, rgba(230,214,195,0.22) 68%, transparent 88%)",
            filter: "blur(18px)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1920px] px-5 sm:px-10 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-1 items-center gap-14 py-16 sm:gap-16 sm:py-24 lg:min-h-[min(88vh,52rem)] lg:grid-cols-2 lg:gap-16 lg:py-28 xl:gap-20 xl:py-32">
          <div
            className={`max-w-xl transition-all duration-1000 lg:max-w-[34rem] xl:max-w-[38rem] ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
          >
            <p className="text-sm text-[#C9B8A5]/75">Accompagnement financier fractionnaire</p>
            <h1 className="mt-6 max-w-[20rem] text-[1.85rem] font-medium leading-[1.22] tracking-[-0.02em] text-balance text-[#E6D6C3] sm:max-w-[36rem] sm:text-[2.15rem] lg:max-w-none lg:text-[2.35rem] xl:text-[2.5rem]">
              Gestion de la performance et création de valeur pour les PME
            </h1>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-[#C9B8A5]/82 sm:text-base">
              Modelisys accompagne les PME qui veulent aller au-delà des états financiers :
              comprendre leur performance financière, anticiper leur trésorerie, mesurer leurs
              décisions et augmenter la valeur de leur entreprise.
            </p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToLandingId("demo")}
                className="group inline-flex items-center gap-2 rounded-full border border-[#E6D6C3]/75 px-5 py-2.5 text-sm text-[#E6D6C3] transition hover:border-[#E6D6C3] hover:bg-[#E6D6C3] hover:text-[#222732] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6D6C3]/60"
              >
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                Prendre rendez-vous
              </button>
              <button
                type="button"
                onClick={() => scrollToApprocheSection()}
                className="px-1 py-2 text-sm text-[#C9B8A5]/90 transition hover:text-[#E6D6C3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0742D]/50"
              >
                En savoir plus
              </button>
            </div>
          </div>
          <div
            className={`min-w-0 transition-all duration-1000 delay-150 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <HeroValueSystem />
          </div>
        </div>
      </div>
    </section>
  )
}
