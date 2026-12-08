import { ClubFrame } from "@/components/landing-club-frame"

const PROFILES = [
  { title: "Trader indépendant", body: "Quelqu’un qui tient son processus et veut le confronter à d’autres regards." },
  { title: "Trader financé", body: "Quelqu’un qui travaille avec des règles de compte et veut un suivi sérieux." },
  { title: "Membre du journal", body: "Quelqu’un qui note ses trades et accepte que les statistiques parlent." },
  { title: "Mentor", body: "Quelqu’un qui relit le journal d’un autre et laisse des commentaires utiles." },
] as const

const GATHERINGS = [
  { title: "Rencontre hebdomadaire", body: "Chaque semaine, on revoit les trades, les statistiques et ce qui doit changer." },
  { title: "Revue de journal", body: "Le rapport de la période est le support. On commente le processus, pas un signal." },
  { title: "Mentorat", body: "Un membre peut suivre le journal d’un autre et l’aider à lire ses chiffres." },
  { title: "Rencontres au Québec", body: "On se voit en personne quand le groupe le permet. La salle permanente reste l’horizon, pas un lieu déjà ouvert." },
] as const

const PRINCIPLES = [
  { title: "Le processus avant le résultat.", body: "Nous valorisons la réflexion, la discipline et l’exécution." },
  { title: "Le journal avant l’impression.", body: "On regarde les trades notés et les statistiques avant de conclure." },
  { title: "L’entraide avant le signal.", body: "On s’aide à mieux trader. Personne ne distribue une transaction à copier." },
  { title: "La qualité avant la quantité.", body: "Nous privilégions la qualité des échanges et des membres." },
] as const

const ACCESS = [
  "Une communauté de traders.",
  "Le journal de trading : trades, statistiques et rapports.",
  "Le mentorat et les commentaires sur le travail d’un membre.",
  "Le suivi de l’exécution, du risque et de la stratégie.",
  "Une rencontre hebdomadaire.",
  "Des rencontres en personne, selon le groupe, au Québec.",
] as const

export function LandingGatheringsSection() {
  return (
    <ClubFrame id="rencontres" tone="ink" index="05">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] tracking-[0.32em] text-[#E6D6C3]/50 uppercase">Le cercle</p>
          <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#F4EFE6]">
            Chaque semaine, on se revoit.
          </h2>
          <p className="mt-6 text-[15px] leading-[1.75] text-[#E6D6C3]/68 sm:text-base">
            La rencontre remet les trades, les statistiques et ce qui bloque sur la table. Le mentorat continue entre
            les rencontres, dans le journal.
          </p>
        </div>
        <ul className="border-t border-white/10 lg:col-span-6 lg:col-start-7">
          {GATHERINGS.map((item) => (
            <li key={item.title} className="border-b border-white/10 py-5">
              <h3 className="text-lg font-light tracking-[-0.02em] text-[#F4EFE6]">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#E6D6C3]/62">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </ClubFrame>
  )
}

export function LandingCultureSection() {
  return (
    <ClubFrame id="culture" index="06">
      <p className="text-[11px] tracking-[0.32em] text-[#1c1916]/45 uppercase">La culture</p>
      <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#1c1916]">
        Une ambition commune. Des principes clairs.
      </h2>
      <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((principle) => (
          <li key={principle.title} className="border-t border-[#1c1916]/12 pt-6">
            <h3 className="text-lg font-light leading-snug tracking-[-0.02em] text-[#1c1916]">{principle.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#1c1916]/62">{principle.body}</p>
          </li>
        ))}
      </ul>
    </ClubFrame>
  )
}

export function LandingMembershipSection() {
  return (
    <ClubFrame id="adhesion" index="07">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] tracking-[0.32em] text-[#1c1916]/45 uppercase">L’adhésion</p>
          <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#1c1916]">
            Une adhésion, pas un abonnement.
          </h2>
          <p className="mt-6 text-[15px] leading-[1.75] text-[#1c1916]/68 sm:text-base">
            L’adhésion ouvre le club, le journal et les rencontres. On y entre pour trader avec d’autres et se faire
            relire, pas pour recevoir du contenu.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#1c1916]/55">
            L’adhésion repose sur une candidature et une sélection. Aucun prix ni aucune modalité de paiement n’est
            annoncé.
          </p>
        </div>
        <ul className="border-t border-[#1c1916]/12 lg:col-span-6 lg:col-start-7">
          {ACCESS.map((item) => (
            <li key={item} className="flex gap-3 border-b border-[#1c1916]/12 py-4 text-[15px] leading-relaxed text-[#1c1916]/70">
              <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-[#E0742D]" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </ClubFrame>
  )
}

export function LandingNetworkProfiles() {
  return (
    <ul className="mt-8 grid gap-8 sm:grid-cols-2">
      {PROFILES.map((profile) => (
        <li key={profile.title} className="border-t border-[#1c1916]/12 pt-5">
          <h3 className="text-lg font-light tracking-[-0.02em] text-[#1c1916]">{profile.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#1c1916]/62">{profile.body}</p>
        </li>
      ))}
    </ul>
  )
}
