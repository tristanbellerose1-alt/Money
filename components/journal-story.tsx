import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ReportsGlance, ScoreGlance, TableauGlance } from "@/components/portal-glance"

const SECTIONS = [
  {
    id: "tableau",
    index: "01",
    title: "Tableau",
    headline: "Le livre, lu d’un coup.",
    body: "Le tableau est le premier écran. Il calcule le trading score à partir des piliers qui ont des données, puis pose à côté le R cumulé, le coussin et le drawdown. Profit factor, win rate, RR moyen et espérance viennent du même livre. La courbe, le calendrier et les derniers trades servent à lire une période. Rien ici n’est un signal.",
    points: [
      "Cinq piliers. Un pilier sans donnée reste non documenté.",
      "Deux livres : backtest pour l’exercice, réel pour ce qui compte.",
      "Les chiffres de démonstration montrent l’outil. Ils ne sont pas le livre d’un membre.",
    ],
  },
  {
    id: "execution",
    index: "02",
    title: "Exécution",
    headline: "La journée décide avant le graphique.",
    body: "Avant d’ouvrir un trade, la séance répond. L’état du jour — sommeil, stress, humeur — dit si on est prêt. Le risque du jour est lu dans les réglages et dans le journal réel. Les nouvelles sont cochées. La routine d’avant séance, puis la checklist d’entrée : SMT, IFVG, RSI, et un RR suffisant. Une case manquante et le trade n’a pas lieu. Après la séance, la revue reste sur la même date.",
    points: [
      "La date se choisit. Une journée déjà faite reste consultable.",
      "Le réel seul ouvre la séance. Le backtest ne la débloque pas.",
      "Objectif atteint, pertes au maximum, ou règle brisée : la plateforme se ferme.",
    ],
  },
  {
    id: "journal-livre",
    index: "03",
    title: "Journal",
    headline: "Une ligne par trade.",
    body: "Chaque trade reprend les mêmes colonnes. Date, heure, ticker, direction, résultat, R, stop, cible, nouvelles. Puis la checklist SMT, IFVG et RSI. Ensuite le risque en dollars, l’émotion, l’erreur, la discipline sur cinq, et une note. Une photo du setup reste dans ce navigateur et réapparaît dans le sommaire. Retirer le trade retire la photo.",
    points: [
      "On choisit le livre : réel ou backtest.",
      "Ce qui est saisi reste dans ce navigateur.",
      "Un mentor lié lit le réel. Il ne le réécrit pas.",
    ],
  },
  {
    id: "strategie",
    index: "04",
    title: "Stratégie",
    headline: "Le plan est écrit. Il ne s’envoie pas.",
    body: "La stratégie décrit le métier tel qu’il se pratique aujourd’hui. Un retournement sur MNQ ou MES, séance de New York de 9 h 30 à 11 h 30, seulement lorsque trois confirmations sont là : une divergence SMT, un IFVG, un croisement du RSI. Le texte se modifie et reste dans ce navigateur. On peut revenir au plan d’origine. Ce n’est pas un fil que le club publie.",
    points: [
      "Trois confirmations, sinon pas de trade.",
      "Le stop est structurel. La cible est la liquidité laissée par le SMT.",
      "Les ajustements se font hors de la séance, sur les données.",
    ],
  },
  {
    id: "risque",
    index: "05",
    title: "Risque",
    headline: "Les noms restent. Les montants bougent.",
    body: "Les règles ont des noms fixes. Les chiffres se règlent : risque par trade, RR minimum, nombre de trades, pertes du jour, objectif du jour, perte de la semaine, drawdown, objectif du mois. Une règle brisée ferme la séance, quel que soit le résultat. Deux journées cassées dans la semaine réduisent le risque ensuite. Trois journées, ou le drawdown déclencheur, et la semaine passe en simulation.",
    points: [
      "1 R est décidé avant l’entrée. Il ne change pas en cours de journée.",
      "Sous le RR minimum, la checklist refuse le trade.",
      "L’objectif du mois est une cible. Ce n’est pas une obligation de trader.",
    ],
  },
  {
    id: "rapports",
    index: "06",
    title: "Rapports",
    headline: "La semaine, puis le mois.",
    body: "Les rapports reprennent les cinq piliers, recalculés sur la période affichée. On voit d’abord le score, puis le détail chiffré, puis la liste des trades de cette semaine ou de ce mois. Un commentaire se pose sur la période, pas sur une ligne isolée. C’est l’endroit où le cercle relit le travail.",
    points: [
      "Même score que le tableau, sur une fenêtre plus courte.",
      "Le commentaire reste attaché à la période affichée.",
      "Changer de semaine ou de mois recalcule tout.",
    ],
  },
  {
    id: "mentor",
    index: "07",
    title: "Mentor",
    headline: "Lire le journal d’un autre, sans le réécrire.",
    body: "Lier un membre par son courriel ouvre son livre réel, sans les trades de démonstration. La lecture est seule. Les commentaires vivent dans ses rapports. Retirer le lien ferme cette lecture. Cela ne détruit pas son journal, ses photos, ni ses notes.",
    points: [
      "Un lien, un membre, un livre.",
      "Pas d’écriture dans ses trades.",
      "Le livre de démonstration ne se mélange pas au sien.",
    ],
  },
] as const

export function JournalStory() {
  return (
    <>
      <section className="bg-[#0c0e12] px-6 pt-32 pb-20 text-[#F4EFE6] sm:px-12 lg:px-20 lg:pt-40">
        <p className="text-[11px] tracking-[0.32em] text-[#E0742D] uppercase">Le portail</p>
        <h1 className="mt-6 max-w-4xl text-[clamp(3rem,6.5vw,6.2rem)] leading-[0.9] font-light tracking-[-0.055em]">
          Sept pièces. Un métier.
        </h1>
        <p className="mt-8 max-w-2xl text-[16px] leading-[1.75] text-[#E6D6C3]/72">
          On prépare la séance, on note le trade, on mesure, on se fait relire. Chaque pièce ci-dessous dit ce qu’elle
          fait. Il n’y a pas de signal à copier.
        </p>
      </section>

      {SECTIONS.map((section, index) => {
        const ink = index % 2 === 1
        return (
          <article
            key={section.id}
            id={section.id}
            className={`scroll-mt-28 px-6 py-20 sm:px-12 lg:px-20 lg:py-28 ${ink ? "bg-[#0c0e12] text-[#F4EFE6]" : "bg-[#e6e2db] text-[#1c1916]"}`}
          >
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <p className="text-[11px] tracking-[0.32em] text-[#E0742D] uppercase">
                  {section.index} · {section.title}
                </p>
                <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.98] font-light tracking-[-0.045em]">
                  {section.headline}
                </h2>
                <p className={`mt-6 text-[16px] leading-[1.75] ${ink ? "text-[#E6D6C3]/75" : "text-[#1c1916]/70"}`}>
                  {section.body}
                </p>
                <ul className="mt-8 space-y-3">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-relaxed">
                      <span className="mt-[0.65rem] h-px w-4 shrink-0 bg-[#E0742D]" aria-hidden />
                      <span className={ink ? "text-[#E6D6C3]/80" : "text-[#1c1916]/75"}>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                <SectionVisual id={section.id} />
              </div>
            </div>
          </article>
        )
      })}

      <section className="flex flex-col items-start gap-8 bg-[#e6e2db] px-6 py-20 sm:px-12 lg:flex-row lg:items-end lg:justify-between lg:px-20">
        <div>
          <h2 className="max-w-xl text-[clamp(2rem,4vw,3.2rem)] leading-[0.96] font-light tracking-[-0.045em] text-[#1c1916]">
            Le portail s’ouvre avec une place.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#1c1916]/60">
            Le journal seul, ou l’adhésion au club. Les deux passent par une candidature. Aucun montant n’est prélevé
            sur le site.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/tarifs" className="inline-flex items-center gap-2 rounded-full bg-[#E0742D] py-2.5 pr-2 pl-5 text-sm font-medium text-[#1a120c]">
            Voir les accès
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a120c]/10">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link href="/#demo" className="px-2 py-2 text-sm text-[#1c1916]/70">
            Candidater
          </Link>
        </div>
      </section>
    </>
  )
}

function SectionVisual({ id }: { id: (typeof SECTIONS)[number]["id"] }) {
  if (id === "tableau") {
    return (
      <div className="space-y-4">
        <TableauGlance />
        <div className="cockpit rounded-[24px] px-6 py-5" style={{ minHeight: "auto" }}>
          <p className="text-[11px] tracking-[0.2em] text-[#E0742D] uppercase">Piliers</p>
          <ScoreGlance />
        </div>
      </div>
    )
  }
  if (id === "execution") return <ExecutionCard />
  if (id === "journal-livre") return <JournalCard />
  if (id === "strategie") return <StrategyCard />
  if (id === "risque") return <RiskCard />
  if (id === "rapports") return <ReportsGlance />
  return <MentorCard />
}

function Frame({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <div className="rounded-[24px] bg-[#0c0e12] px-6 py-6 text-[#E6D6C3] sm:px-8">
      <p className="text-[11px] tracking-[0.2em] text-[#E0742D] uppercase">{kicker}</p>
      <div className="mt-5">{children}</div>
    </div>
  )
}

function ExecutionCard() {
  const rows = [
    ["État", "Sommeil 4/5 · Prêt"],
    ["Risque du jour", "Plein · 100 $"],
    ["Nouvelles", "Aucune à fort impact"],
    ["Checklist", "SMT · IFVG · RSI"],
  ]
  return (
    <Frame kicker="Séance du jour">
      <ul className="divide-y divide-white/10">
        {rows.map(([label, value]) => (
          <li key={label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
            <span className="text-[#C9B8A5]">{label}</span>
            <span>{value}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function JournalCard() {
  const fields = [
    ["Date", "11 mai"],
    ["Ticker", "MNQ"],
    ["Sens", "Short"],
    ["R", "+2,0"],
    ["Émotion", "Calme"],
    ["Erreur", "Aucune"],
  ]
  return (
    <Frame kicker="Une ligne">
      <dl className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
        {fields.map(([label, value]) => (
          <div key={label} className="bg-[#0c0e12] py-3 pr-3">
            <dt className="text-[10px] tracking-[0.16em] text-[#C9B8A5] uppercase">{label}</dt>
            <dd className="mt-1 text-sm">{value}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  )
}

function StrategyCard() {
  return (
    <Frame kicker="Le plan">
      <p className="text-[clamp(1.6rem,3vw,2.2rem)] leading-tight font-light tracking-[-0.04em]">
        SMT <span className="text-[#E0742D]">·</span> IFVG <span className="text-[#E0742D]">·</span> RSI
      </p>
      <p className="mt-4 text-sm leading-relaxed text-[#C9B8A5]">MNQ / MES · 9 h 30 – 11 h 30 · trois confirmations, sinon rien.</p>
    </Frame>
  )
}

function RiskCard() {
  const rows = [
    ["Risque par trade", "100 $"],
    ["RR minimum", "1,3"],
    ["Trades / jour", "3"],
    ["Pertes / jour", "2"],
    ["Drawdown", "6 R"],
  ]
  return (
    <Frame kicker="Règles">
      <ul className="divide-y divide-white/10">
        {rows.map(([label, value]) => (
          <li key={label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
            <span className="text-[#C9B8A5]">{label}</span>
            <span className="tabular-nums text-[#E0742D]">{value}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function MentorCard() {
  return (
    <Frame kicker="Lecture seule">
      <p className="text-2xl font-light tracking-[-0.04em]">Le journal du membre.</p>
      <p className="mt-4 text-sm leading-relaxed text-[#C9B8A5]">
        Ouvert par le courriel. Sans le livre de démonstration. Les commentaires restent dans ses rapports.
      </p>
    </Frame>
  )
}
