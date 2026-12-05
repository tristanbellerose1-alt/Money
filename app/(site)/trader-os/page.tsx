import type { Metadata } from "next";
import { TraderOsView } from "@/components/trader-os-view";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Trader OS",
  description: copy.fr.meta.osDescription,
};

export default function TraderOsPage() {
  return <TraderOsView />;
}
