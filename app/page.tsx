import { Disciplines } from "@/components/home/disciplines";
import { Hero } from "@/components/home/hero";
import {
  Closing,
  Desk,
  Figures,
  Founders,
  Founding,
  Intro,
  Membership,
  Network,
  Room,
} from "@/components/home/sections";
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
      <Hero />
      <Intro />
      <Disciplines />
      <Figures />
      <Desk />
      <Network />
      <Room />
      <Membership />
      <Founding />
      <Founders />
      <Closing />
    </>
  );
}
