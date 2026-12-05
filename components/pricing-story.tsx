"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useInView } from "@/components/use-in-view"

const JOURNAL = [
  "Tableau, exécution, journal, stratégie, risque, rapports.",
  "Deux livres : backtest et réel.",
  "Le plan, les montants, la photo du trade.",
  "Les données saisies restent dans ce navigateur.",
]

const CLUB = [
  "Tout le journal.",
  "La revue de la semaine, avec les mêmes personnes.",
  "Le mentorat : lire un journal, commenter une période.",
  "Les rencontres au Québec, quand le groupe le permet.",
  "La première génération, cent places prévues, pas cent membres déjà là.",
]

export function PricingStory() {
  const [ref, visible] = useInView<HTMLElement>(0.2)

  return (
    <section ref={ref} className={`px-3 pt-28 pb-4 sm:px-4 sm:pt-32 ${visible ? "is-in" : ""}`}>
      <div className="px-4 sm:px-8 lg:px-12">
        <p className="text-[11px] tracking-[0.32em] text-[#1c1916]/45 uppercase">Tarifs</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(3rem,6vw,5.6rem)] leading-[0.9] font-light tracking-[-0.055em] text-[#1c1916]">
          Deux accès. Aucun prix affiché.
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-[#1c1916]/65">
          Le montant se confirme à la sélection. Le formulaire ne prélève rien, et une candidature ne confirme pas une
          place.
        </p>
      </div>

      <div className="mt-14 grid items-start gap-3 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="club-from-left rounded-[28px] bg-[#f7f4ee] px-6 py-12 sm:px-10 lg:px-12">
          <p className="text-[11px] tracking-[0.28em] text-[#1c1916]/40 uppercase">01 · L’outil</p>
          <h2 className="mt-4 text-[clamp(2.4rem,4vw,3.6rem)] font-light tracking-[-0.045em] text-[#1c1916]">Journal</h2>
          <p className="mt-6 text-[clamp(2rem,3vw,2.8rem)] leading-none font-light tracking-[-0.04em] text-[#E0742D]">
            Sur sélection
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1c1916]/60">
            Pour tenir son processus seul : noter, mesurer, préparer la séance. Sans le cercle, sans le mentorat.
          </p>
          <ul className="mt-8 space-y-3 border-t border-[#1c1916]/10 pt-6">
            {JOURNAL.map((item) => (
              <li key={item} className="text-[15px] leading-relaxed text-[#1c1916]/75">
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="club-from-right rounded-[28px] bg-[#0c0e12] px-6 py-12 text-[#F4EFE6] sm:px-10 lg:mt-16 lg:px-12 lg:py-14">
          <p className="text-[11px] tracking-[0.28em] text-[#E0742D] uppercase">02 · Le club</p>
          <h2 className="mt-4 text-[clamp(2.4rem,4vw,3.6rem)] font-light tracking-[-0.045em]">Adhésion</h2>
          <p className="mt-6 text-[clamp(2rem,3vw,2.8rem)] leading-none font-light tracking-[-0.04em] text-[#E0742D]">
            Sur sélection
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E6D6C3]/68">
            Le journal, plus les personnes. On se revoit, on se relit, chaque semaine.
          </p>
          <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
            {CLUB.map((item) => (
              <li key={item} className="text-[15px] leading-relaxed text-[#E6D6C3]/78">
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/#demo"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#E0742D] py-2.5 pr-2 pl-5 text-sm font-medium text-[#1a120c]"
          >
            Candidater
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a120c]/10">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </article>
      </div>

      <p className="mt-8 max-w-2xl px-4 text-sm leading-relaxed text-[#1c1916]/55 sm:px-8 lg:px-12">
        Ni l’un ni l’autre n’est un fil de signaux, ni un cours.
      </p>
      <div className="h-8" />
    </section>
  )
}
