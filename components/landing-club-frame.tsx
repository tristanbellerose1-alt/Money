import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function ClubFrame({
  id,
  tone = "paper",
  index,
  children,
  className,
}: {
  id?: string
  tone?: "paper" | "ink"
  index?: string
  children: ReactNode
  className?: string
}) {
  const ink = tone === "ink"

  return (
    <section id={id} className="scroll-mt-28 bg-[#e6e2db] px-3 pb-3 sm:px-4 sm:pb-4">
      <div
        className={cn(
          "relative overflow-hidden rounded-[28px] border px-5 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24 xl:px-16",
          ink
            ? "border-white/10 bg-[#0c0e12] text-[#F4EFE6] shadow-[0_24px_60px_rgba(28,24,20,0.16)]"
            : "border-black/[0.05] bg-[#f7f4ee] text-[#1c1916] shadow-[0_16px_40px_rgba(28,24,20,0.05)]",
          className,
        )}
      >
        {ink ? (
          <>
            <div className="club-grain pointer-events-none absolute inset-0" aria-hidden />
            <div
              className="pointer-events-none absolute -top-[20%] -right-[6%] h-[55%] w-[42%] rounded-full"
              aria-hidden
              style={{
                background: "radial-gradient(circle, rgba(224,116,45,0.14) 0%, rgba(224,116,45,0) 68%)",
                filter: "blur(28px)",
              }}
            />
          </>
        ) : null}
        {index ? (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-6 right-5 select-none text-[clamp(4.5rem,9vw,7.5rem)] leading-none font-light tracking-[-0.06em] sm:right-10",
              ink ? "text-white/[0.045]" : "text-[#1c1916]/[0.06]",
            )}
          >
            {index}
          </span>
        ) : null}
        <div className="relative">{children}</div>
      </div>
    </section>
  )
}
