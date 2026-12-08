"use client"

import { useEffect, useRef } from "react"
import { LANDING_CHAPTERS, type LandingChapter } from "@/lib/landing-services-content"
import { scrollToLandingId } from "@/lib/landing-scroll"

function ChapterLink({ item, tabIndex }: { item: LandingChapter; tabIndex?: number }) {
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={() => scrollToLandingId(item.id)}
      className="group/chapter inline-flex items-baseline gap-3 py-1 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0742D]"
    >
      <span className="text-[11px] tracking-[0.2em] text-[#E0742D] tabular-nums">{item.index}</span>
      <span className="text-[15px] font-light tracking-[-0.02em] text-[#F4EFE6] transition-colors group-hover/chapter:text-white">
        {item.label}
      </span>
      <span className="text-[13px] font-light text-[#E6D6C3]/40 transition-colors group-hover/chapter:text-[#E6D6C3]/70">
        {item.note}
      </span>
    </button>
  )
}

export function HeroMarquee({ items = LANDING_CHAPTERS }: { items?: readonly LandingChapter[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const paused = useRef(false)

  useEffect(() => {
    const track = trackRef.current
    const row = rowRef.current
    if (!track || !row) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let x = 0
    let last = performance.now()
    let lastY = window.scrollY
    let visible = true
    let raf = 0

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(track)

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY
      lastY = y
      if (visible && !paused.current) x += delta * 0.45
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    const tick = (now: number) => {
      const dt = Math.min(40, now - last)
      last = now
      if (visible && !paused.current) x += dt * 0.03
      const width = row.offsetWidth
      if (width > 0) {
        x = ((x % width) + width) % width
        track.style.transform = `translate3d(${-x}px,0,0)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  const hold = (value: boolean) => {
    paused.current = value
  }

  return (
    <nav
      aria-label="Parcours du club"
      className="relative border-t border-white/10"
      onMouseEnter={() => hold(true)}
      onMouseLeave={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) hold(false)
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0c0e12] to-transparent sm:w-36" aria-hidden />
      <p className="pointer-events-none absolute top-1/2 left-5 z-20 hidden -translate-y-1/2 text-[10px] tracking-[0.32em] text-[#E6D6C3]/40 uppercase sm:left-8 sm:block">
        Parcours
      </p>
      <div className="hero-marquee-mask motion-reduce:overflow-x-auto">
        <div ref={trackRef} className="hero-marquee-track is-manual">
          <div ref={rowRef} className="hero-marquee-row">
            {items.map((item) => (
              <ChapterLink key={item.index} item={item} />
            ))}
          </div>
          <div className="hero-marquee-row" aria-hidden>
            {items.map((item) => (
              <ChapterLink key={`dup-${item.index}`} item={item} tabIndex={-1} />
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
