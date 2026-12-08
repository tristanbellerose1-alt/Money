const TOPICS = [
  "Revenus et croissance.",
  "Marges et rentabilité.",
  "Bilan et structure financière.",
  "Flux de trésorerie.",
  "Acquisitions et stratégie.",
  "Valorisation et création de valeur.",
] as const

export function LandingHomeCloseSection() {
  return (
    <section id="expertise" className="relative z-10 scroll-mt-24 bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1920px] px-5 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Company breakdown</p>
        <h2 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-[#2A2F3A] sm:text-[2.35rem] sm:leading-[1.12]">
          Comprendre les entreprises. Identifier leur potentiel.
        </h2>
        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-[#5C5F66] sm:text-base">
          <p>Les marchés financiers ne sont qu’une partie de l’univers du capital.</p>
          <p>
            Le club souhaite aussi permettre aux membres de mieux comprendre les entreprises, leurs modèles d’affaires et les facteurs qui déterminent leur valeur.
          </p>
          <p>
            Couche-Tard sert ici d’exemple illustratif : une entreprise réelle qui pourrait faire l’objet d’une analyse collective. Ce n’est pas une recommandation d’investissement.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <li key={topic} className="border-t border-[#2A2F3A]/15 pt-5 text-[15px] font-medium text-[#2A2F3A]">
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
