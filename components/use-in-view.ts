"use client"

import { useEffect, useRef, useState } from "react"

/** Révèle dès qu’une bande du bloc entre dans l’écran. */
export function useInView<T extends HTMLElement>(_threshold = 0.2) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    let frame = 0
    const measure = () => {
      const rect = node.getBoundingClientRect()
      const visiblePx = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
      if (visiblePx > 72) setVisible(true)
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return [ref, visible] as const
}
