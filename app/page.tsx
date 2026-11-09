import { Door } from "@/components/door";
import { Closing } from "@/components/home/closing";
import { Education } from "@/components/home/education";
import { Founders } from "@/components/home/founders";
import { Founding } from "@/components/home/founding";
import { Hero } from "@/components/home/hero";
import { Members } from "@/components/home/members";
import { Membership } from "@/components/home/membership";
import { Network } from "@/components/home/network";
import { Position } from "@/components/home/position";
import { Room } from "@/components/home/room";
import { Stage } from "@/components/home/stage";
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
      <div className="lg:grid lg:grid-cols-[minmax(20rem,0.82fr)_minmax(0,1.18fr)]">
        <Stage />
        <div>
          <Position />
          <Trading />
          <Education />
          <Network />
          <Room />
          <Members />
          <Membership />
          <Founding />
          <Founders />
        </div>
      </div>
      <Closing />
    </>
  );
}
