import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { TableauGlance } from "@/components/portal-glance"

const NEXT = [
  { name: "Exécution", id: "execution" },
  { name: "Journal", id: "journal-livre" },
  { name: "Stratégie", id: "strategie" },
  { name: "Risque", id: "risque" },
  { name: "Rapports", id: "rapports" },
  { name: "Mentor", id: "mentor" },
]

export function LandingPortalStage() {
  return (
    <section id="portail" className="scroll-mt-28 bg-[#e6e2db] px-6 py-20 sm:px-12 lg:px-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="text-[11px] tracking-[0.32em] text-[#E0742D] uppercase">01 · Tableau</p>
          <h2 className="mt-4 text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#1c1916]">
            Le livre, lu d’un coup.
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-[1.75] text-[#1c1916]/72">
            Le tableau ouvre sur le score, le R cumulé et les chiffres qui disent si le plan tient. C’est le premier
            écran. Les six autres pièces se lisent une par une.
          </p>
          <ul className="mt-8 space-y-3 text-[15px] text-[#1c1916]/75">
            <li>Score sur les piliers documentés.</li>
            <li>R, profit factor, win rate, espérance.</li>
            <li>Livre de démonstration, pas celui d’un membre.</li>
          </ul>
          <Link href="/journal" className="group mt-8 inline-flex items-center gap-2 text-sm text-[#E0742D]">
            Voir les sept pièces
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <TableauGlance />
      </div>
      <ol className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#1c1916]/10 pt-6 text-sm text-[#1c1916]/45">
        {NEXT.map((item, index) => (
          <li key={item.id}>
            <Link href={`/journal#${item.id}`} className="transition hover:text-[#1c1916]">
              {String(index + 2).padStart(2, "0")} {item.name}
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
