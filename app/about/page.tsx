import type { Metadata } from "next";
import { AboutView } from "@/components/about-view";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Fondateurs",
  description: copy.fr.meta.aboutDescription,
};

export default function AboutPage() {
  return <AboutView />;
}
