import type { ReactNode } from "react"
import { Footer } from "@/components/footer"
import { GlassmorphismNav } from "@/components/glassmorphism-nav"

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="ms-landing min-h-screen bg-[#e6e2db]">
      <GlassmorphismNav />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
