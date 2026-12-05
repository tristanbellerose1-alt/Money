import type { Metadata } from "next"
import { MarketingShell } from "@/components/marketing-shell"
import { PricingStory } from "@/components/pricing-story"

export const metadata: Metadata = {
  title: { absolute: "Tarifs — Modelisys" },
  description:
    "Deux accès Modelisys : le journal, et l’adhésion au club. Le montant se confirme à la sélection. Aucun prix n’est prélevé sur le site.",
}

export default function TarifsPage() {
  return (
    <MarketingShell>
      <PricingStory />
    </MarketingShell>
  )
}
