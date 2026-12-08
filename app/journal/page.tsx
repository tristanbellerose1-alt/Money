import type { Metadata } from "next"
import { JournalStory } from "@/components/journal-story"
import { MarketingShell } from "@/components/marketing-shell"

export const metadata: Metadata = {
  title: { absolute: "Le portail — Modelisys" },
  description:
    "Le portail Modelisys : tableau, exécution, journal, stratégie, risque, rapports et mentorat. Pour comprendre le métier avant de demander une place.",
}

export default function JournalPage() {
  return (
    <MarketingShell>
      <JournalStory />
    </MarketingShell>
  )
}
