import type { Metadata } from "next";
import { AboutView } from "@/components/about-view";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "À propos",
  description: copy.fr.meta.aboutDescription,
};

export default function AProposPage() {
  return <AboutView />;
}
