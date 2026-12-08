import { ClubFrame } from "@/components/landing-club-frame"

const HORIZON = [
  {
    num: "01",
    title: "Marchés",
    when: "Maintenant",
    body: "Travailler son processus, avec un risque défini avant l’entrée. C’est le métier du club, et le premier endroit où l’on s’entraide.",
  },
  {
    num: "02",
    title: "Cercle",
    when: "Maintenant",
    body: "Journal, mentorat, revue de la semaine. Les mêmes personnes, pas un fil de signaux. On progresse en se faisant relire.",
  },
  {
    num: "03",
    title: "Floor",
    when: "Ensuite",
    body: "Une salle de marché, le jour où le club saura la tenir ensemble. Il n’y a pas de lieu permanent aujourd’hui.",
  },
  {
    num: "04",
    title: "Capital",
    when: "Plus tard",
    body: "Entreprises, projets, immobilier, avec les membres. Ce n’est pas un service d’investissement. C’est l’étape d’après, quand le trading aura fait ses preuves.",
  },
] as const

export function LandingHomeAmbitionSection() {
  return (
    <ClubFrame id="ambition" tone="ink" index="02">
      <p className="text-[11px] tracking-[0.32em] text-[#E6D6C3]/50 uppercase">L’horizon</p>
      <h2 className="mt-5 max-w-4xl text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#F4EFE6]">
        D’abord les marchés.
        <span className="mt-2 block text-[#E0742D]">Ensuite, le reste.</span>
      </h2>
      <p className="mt-8 max-w-2xl text-[15px] leading-[1.75] text-[#E6D6C3]/68 sm:text-base">
        On s’entraide à réussir au trading, avec un journal et une revue. Le floor, puis des entreprises, des projets
        et de l’immobilier, se construisent avec les mêmes personnes — quand ce premier métier tient.
      </p>
      <ol className="mt-14 grid gap-x-10 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {HORIZON.map((step) => (
          <li key={step.num} className="border-t border-white/10 pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[11px] tracking-[0.2em] text-[#E0742D] tabular-nums">{step.num}</p>
              <p className="text-[10px] tracking-[0.22em] text-[#E6D6C3]/40 uppercase">{step.when}</p>
            </div>
            <h3 className="mt-5 text-[1.65rem] font-light tracking-[-0.03em] text-[#F4EFE6]">{step.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#E6D6C3]/62">{step.body}</p>
          </li>
        ))}
      </ol>
    </ClubFrame>
  )
}
