"use client"

import { ArrowRight } from "lucide-react"
import { ClubFrame } from "@/components/landing-club-frame"
import { scrollToLandingId } from "@/lib/landing-scroll"

const QUOTE =
  "Nous voulions un endroit où des traders sérieux peuvent noter leur travail, le mesurer et se le faire relire. Le trading d’abord. Le reste, avec les mêmes personnes, quand ce métier tiendra."

export function PostFeaturesSection() {
  return (
    <ClubFrame id="features" tone="ink">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-[4%] hidden -translate-y-1/2 text-[clamp(8rem,14vw,14rem)] leading-none font-light tracking-[-0.06em] text-[#E6D6C3]/10 select-none xl:block"
      >
        m<span className="text-[#E0742D]/55">.</span>
      </span>
      <div className="relative max-w-3xl">
        <p className="text-[11px] tracking-[0.32em] text-[#E6D6C3]/50 uppercase">Les fondateurs</p>
        <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#F4EFE6]">
          Bâti par des traders.
          <span className="mt-2 block text-[#E0742D]">Pensé comme un club.</span>
        </h2>
        <blockquote className="mt-10 border-t border-white/10 pt-8 text-base leading-[1.7] text-[#E6D6C3]/88 sm:text-lg">
          {QUOTE}
        </blockquote>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#F4EFE6]">Tristan Bellerose, CPA, CBV</p>
            <p className="mt-1 text-sm text-[#E6D6C3]/55">Président et fondateur</p>
          </div>
          <button
            type="button"
            onClick={() => scrollToLandingId("demo")}
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#E0742D] py-2.5 pr-2 pl-5 text-sm font-medium text-[#1a120c] transition hover:bg-[#f0a06a]"
          >
            Échanger sur votre candidature
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a120c]/10">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </button>
        </div>
      </div>
    </ClubFrame>
  )
}
