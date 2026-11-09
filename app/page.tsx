import { Closing } from "@/components/home/closing";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Philosophy } from "@/components/home/philosophy";
import { Physical } from "@/components/home/physical";
import { Product } from "@/components/home/product";
import { Statement } from "@/components/home/statement";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Brand",
  name: "MONEY",
  slogan: "Money is more than money.",
  description:
    "A thoughtfully curated physical experience for couples who want to understand each other better, have meaningful conversations about money and build a future together.",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Statement />
      <Philosophy />
      <Experience />
      <Physical />
      <HowItWorks />
      <Product />
      <Closing />
    </>
  );
}
