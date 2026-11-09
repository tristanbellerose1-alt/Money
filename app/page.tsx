import { Door } from "@/components/door";
import { Ascent } from "@/components/home/ascent";
import { Closing } from "@/components/home/closing";
import { Founders } from "@/components/home/founders";
import { Founding } from "@/components/home/founding";
import { Hero } from "@/components/home/hero";
import { Members } from "@/components/home/members";
import { Membership } from "@/components/home/membership";
import { Network } from "@/components/home/network";
import { Position } from "@/components/home/position";
import { Room } from "@/components/home/room";
import { Study } from "@/components/home/study";
import { Trading } from "@/components/home/trading";
import { ScrollLine } from "@/components/scroll-line";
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Door />
      <ScrollLine />
      <Hero />
      <Position />
      <Ascent />
      <Trading />
      <Study />
      <Network />
      <Room />
      <Members />
      <Membership />
      <Founding />
      <Founders />
      <Closing />
    </>
  );
}
