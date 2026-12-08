const FACTS = [
  {
    id: "metier",
    label: "Le métier",
    title: "Une séance, un plan.",
    body: "MNQ et MES, de 9 h 30 à 11 h 30, heure de New York. Le plan actuel demande trois confirmations : SMT, IFVG et RSI. S’il en manque une, le trade n’a pas lieu.",
  },
  {
    id: "journal-fait",
    label: "Le journal",
    title: "Chaque trade est écrit.",
    body: "Résultat, risque, émotion, erreur, discipline, photo. Le tableau recalcule le score sur cinq piliers. Ce qui est saisi reste dans le navigateur du membre.",
  },
  {
    id: "cercle",
    label: "Le cercle",
    title: "Les mêmes personnes.",
    body: "Revue chaque semaine. Entre les rencontres, un mentor lit le journal sans le réécrire. Au Québec, on se voit quand le groupe le permet.",
  },
] as const

export function LandingProposSection() {
  return (
    <section id="propos" className="scroll-mt-28 bg-[#e6e2db] px-6 py-24 sm:px-12 lg:px-20 lg:py-32">
      <p className="text-[11px] tracking-[0.32em] text-[#E0742D] uppercase">Le propos</p>
      <h2 className="mt-5 max-w-4xl text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.94] font-light tracking-[-0.05em] text-[#1c1916]">
        Un club pour s’entraider à trader.
      </h2>
      <p className="mt-8 max-w-2xl text-[17px] leading-[1.75] text-[#1c1916]/72">
        Modelisys est privé. Tristan Bellerose, CPA, CBV, le tient. On vient pour progresser sur les marchés : préparer
        la séance, noter le trade, se relire. Personne n’envoie de signal. Ce n’est pas un cours, et ce n’est pas un
        mandat pour investir.
      </p>

      <ol className="mt-16 grid border-t border-[#1c1916]/10 lg:grid-cols-3">
        {FACTS.map((fact, index) => (
          <li
            key={fact.id}
            id={fact.id === "cercle" ? "cercle" : undefined}
            className="scroll-mt-28 border-[#1c1916]/10 py-8 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0"
          >
            <p className="text-[11px] tracking-[0.22em] text-[#E0742D] tabular-nums uppercase">
              {String(index + 1).padStart(2, "0")} · {fact.label}
            </p>
            <h3 className="mt-4 text-[1.7rem] leading-none font-light tracking-[-0.04em] text-[#1c1916]">{fact.title}</h3>
            <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-[#1c1916]/65">{fact.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
