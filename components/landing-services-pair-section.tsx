import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ClubFrame } from "@/components/landing-club-frame"

const SERVICES = [
  {
    index: "01",
    title: "Trading",
    lead: "Le travail sur les marchés. Des traders qui prennent leur processus au sérieux et qui acceptent de le montrer.",
    points: [
      "Futures, actions et Forex.",
      "Lecture du marché, du risque et de l’exécution.",
      "Psychologie et discipline.",
      "Revue des trades entre membres.",
      "Rencontre hebdomadaire pour reparler de la semaine.",
    ],
    notes: [] as string[],
    href: "",
  },
  {
    index: "02",
    title: "Journal de trading",
    lead: "Le portail du club. Il sert à noter, mesurer et s’entraider, pas à diffuser des signaux.",
    points: [
      "Journal complet des trades.",
      "Statistiques, score et rapports de la semaine et du mois.",
      "Mentorat : ouvrir le journal d’un membre et le commenter.",
      "Suivi de l’exécution, du risque et de la stratégie.",
      "L’entraide se fait sur les chiffres du processus.",
    ],
    notes: ["Le portail est ouvert aux membres. Le journal d’un membre lié se lit, il ne se réécrit pas à sa place."],
    href: "/portail",
  },
] as const

export function LandingServicesPairSection() {
  return (
    <ClubFrame id="ce-que-nous-faisons" index="03">
      <p className="text-[11px] tracking-[0.32em] text-[#1c1916]/45 uppercase">Le métier</p>
      <h2 className="mt-5 max-w-4xl text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#1c1916]">
        Le trading, et le journal
        <span className="mt-2 block">qui le rend lisible.</span>
      </h2>
      <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-0">
        {SERVICES.map((service, index) => (
          <article
            key={service.index}
            className={index === 0 ? "lg:border-r lg:border-[#1c1916]/10 lg:pr-12 xl:pr-16" : "lg:pl-12 xl:pl-16"}
          >
            <p className="text-[11px] tracking-[0.2em] text-[#E0742D] tabular-nums">{service.index}</p>
            <h3 className="mt-5 text-[1.7rem] font-light tracking-[-0.03em] text-[#1c1916]">{service.title}</h3>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#1c1916]/68 sm:text-base">{service.lead}</p>
            <ul className="mt-8 max-w-xl space-y-3">
              {service.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-[#1c1916]/70">
                  <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-[#E0742D]" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {service.notes.length > 0 ? (
              <div className="mt-7 max-w-xl border-t border-[#1c1916]/10 pt-6">
                {service.notes.map((note) => (
                  <p key={note} className="text-[15px] leading-[1.7] text-[#1c1916]/80">
                    {note}
                  </p>
                ))}
              </div>
            ) : null}
            {service.href ? (
              <Link
                href={service.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-[#E0742D] transition hover:text-[#1c1916]"
              >
                Ouvrir le portail
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </ClubFrame>
  )
}
