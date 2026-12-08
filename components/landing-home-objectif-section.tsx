import { ClubFrame } from "@/components/landing-club-frame"

const READINGS = [
  {
    title: "Pas un groupe de signaux.",
    body: "Personne ne vient ici pour recevoir une transaction à copier. On y partage un raisonnement, pas une alerte.",
  },
  {
    title: "Pas un Discord de trading.",
    body: "Le club n’est pas un fil de captures d’écran. La qualité des échanges passe avant le volume.",
  },
  {
    title: "Pas une formation à vendre.",
    body: "Ce n’est pas un cours, ni un groupe de motivation. C’est un club privé, sérieux et sélectif.",
  },
] as const

export function LandingHomeObjectifSection() {
  return (
    <ClubFrame id="notre-objectif" index="01">
      <p className="text-[11px] tracking-[0.32em] text-[#1c1916]/45 uppercase">Le propos</p>
      <h2 className="mt-5 max-w-4xl text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#1c1916]">
        Le trading nous réunit.
        <span className="mt-2 block text-[#E0742D]">Le journal nous fait avancer.</span>
      </h2>
      <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-[#1c1916]/68 sm:text-base">
        <p>
          Modelisys rassemble des traders qui veulent progresser ensemble. On y vient pour les marchés. On y reste pour
          les personnes qui relisent le travail avec exigence.
        </p>
        <p>
          Le club tient d’abord sur trois choses : le trading, le journal, et le cercle qui s’entraide. Un floor, puis
          des projets communs, n’ont de sens que si ce métier est solide.
        </p>
      </div>
      <div className="mt-14 grid gap-10 sm:mt-16 lg:grid-cols-3 lg:gap-12">
        {READINGS.map((item) => (
          <article key={item.title} className="border-t border-[#1c1916]/12 pt-6">
            <h3 className="text-xl font-light tracking-[-0.03em] text-[#1c1916]">{item.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#1c1916]/62">{item.body}</p>
          </article>
        ))}
      </div>
    </ClubFrame>
  )
}
