import { Closing } from "@/components/home/closing";
import { Hero } from "@/components/home/hero";
import { Showroom } from "@/components/home/showroom";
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
      <Showroom />
      <Closing />
    </>
  );
}
