import { ClubFrame } from "@/components/landing-club-frame"
import { LandingNetworkProfiles } from "@/components/landing-club-sections"

export function LandingBlogTeaserSection() {
  return (
    <ClubFrame id="reseau" index="04">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] tracking-[0.32em] text-[#1c1916]/45 uppercase">Le réseau</p>
          <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#1c1916]">
            Un réseau qui relit le travail.
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#1c1916]/68 sm:text-base">
            <p>
              Le réseau, ce sont des traders qui acceptent de montrer leur journal. On s’entraide sur le processus, le
              risque et les statistiques.
            </p>
            <p>
              Un mentor peut suivre un membre. La rencontre hebdomadaire remet la semaine à plat. Personne n’est là
              pour copier le trade d’un autre.
            </p>
          </div>
          <img
            src="/club/lp-dinner.jpg"
            alt="Ambiance d’un souper privé. Image illustrative, pas un événement déjà tenu par le club."
            className="mt-8 aspect-[16/10] w-full rounded-[20px] object-cover"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[11px] tracking-[0.28em] text-[#1c1916]/45 uppercase">Profils recherchés</p>
          <LandingNetworkProfiles />
          <p className="mt-8 text-sm leading-relaxed text-[#1c1916]/55">
            Ces profils sont des exemples de membres recherchés. Ils ne représentent pas des membres déjà inscrits.
          </p>
        </div>
      </div>
    </ClubFrame>
  )
}
