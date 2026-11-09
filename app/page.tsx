import { Club } from "@/components/home/club";
import { Closing } from "@/components/home/closing";
import { Events } from "@/components/home/events";
import { Founders } from "@/components/home/founders";
import { Founding } from "@/components/home/founding";
import { Hero } from "@/components/home/hero";
import { Business } from "@/components/home/business";
import { HeroMarquee } from "@/components/home/marquee";
import { Manifesto } from "@/components/home/manifesto";
import { Membership } from "@/components/home/membership";
import { Network } from "@/components/home/network";
import { Trader } from "@/components/home/trader";
import { Trading } from "@/components/home/trading";
import { SectionRail } from "@/components/section-rail";
import { copy } from "@/lib/copy";
import { brand } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand,
  description: copy.fr.meta.description,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <HeroMarquee />
      <SectionRail>
        <Manifesto />
        <Club />
        <Trader />
        <Trading />
        <Network />
        <Business />
        <Events />
        <Membership />
        <Founding />
        <Founders />
      </SectionRail>
      <Closing />
    </>
  );
}
