import type { Metadata } from "next"

export const instant = false
import { LandingHashScroll } from "@/components/landing-hash-scroll"
import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { HeroSection } from "@/components/hero-section"
import { LandingPortalStage } from "@/components/landing-portal-stage"
import { LandingProposSection } from "@/components/landing-propos-section"
import { DemoBookingSection } from "@/components/demo-booking-section"
import { Footer } from "@/components/footer"
import {
  LandingEmbedBreakout,
  LandingMobileDesktopFrame,
} from "@/components/landing-mobile-desktop-frame"
const landingTitle = "Modelisys — Club de trading privé"
const landingDescription =
  "Modelisys est un club de trading privé, tenu par un CPA, CBV. On s’entraide à réussir sur les marchés."

type LandingSearchParams = Promise<{ embed?: string | string[] }>

function isDesktopEmbed(embed: string | string[] | undefined) {
  return embed === "desktop" || (Array.isArray(embed) && embed.includes("desktop"))
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: LandingSearchParams
}): Promise<Metadata> {
  const { embed } = await searchParams
  return {
    title: { absolute: landingTitle },
    description: landingDescription,
    applicationName: "Modelisys",
    keywords: [
      "club de trading",
      "Modelisys",
      "journal de trading",
      "mentorat",
      "Québec",
    ],
    openGraph: {
      title: landingTitle,
      description: landingDescription,
      type: "website",
      locale: "fr_CA",
      siteName: "Modelisys",
    },
    twitter: {
      card: "summary_large_image",
      title: landingTitle,
      description: landingDescription,
    },
    robots: isDesktopEmbed(embed)
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}

function LandingPageBody() {
  return (
    <div className="ms-landing min-h-screen bg-[#e6e2db]">
      <main className="min-h-screen relative">
        <div className="relative z-10">
          <LandingEmbedBreakout />
          <LandingHashScroll />
          <GlassmorphismNav />
          <HeroSection variant="services" />
          <LandingProposSection />
          <LandingPortalStage />
          <DemoBookingSection />
          <Footer />
        </div>
      </main>
    </div>
  )
}

export default async function LandingPage({
  searchParams,
}: {
  searchParams: LandingSearchParams
}) {
  const { embed } = await searchParams
  if (isDesktopEmbed(embed)) return <LandingPageBody />

  return (
    <>
      <div className="landing-frame">
        <iframe id="landing-desktop-frame" title="Modelisys" />
      </div>
      <LandingMobileDesktopFrame />
      <div className="landing-direct">
        <LandingPageBody />
      </div>
    </>
  )
}
