"use client"

import { FacebookIcon, InstagramIcon, LinkedinIcon } from "lucide-react"
import Link from "next/link"
import type React from "react"

const columns = [
  {
    label: "Le club",
    links: [
      { title: "Le propos", href: "/#propos" },
      { title: "Le cercle", href: "/#cercle" },
      { title: "Tarifs", href: "/tarifs" },
      { title: "Candidature", href: "/#demo" },
    ],
  },
  {
    label: "Le métier",
    links: [
      { title: "Aperçu du portail", href: "/#portail" },
      { title: "Le portail, en détail", href: "/journal" },
      { title: "Connexion", href: "/login" },
      { title: "Espace membre", href: "/portail" },
    ],
  },
  {
    label: "Modelisys",
    links: [
      { title: "À propos", href: "/a-propos" },
      { title: "Contact", href: "/contact" },
    ],
  },
] as const

const facts = [
  ["Instruments", "MNQ / MES"],
  ["Séance", "NY, 9 h 30 – 11 h 30"],
  ["Plan", "SMT · IFVG · RSI"],
  ["Lieu", "Québec"],
] as const

const socials: Array<{ title: string; href: string; icon: React.ComponentType<{ className?: string }> }> = [
  { title: "Facebook", href: "#", icon: FacebookIcon },
  { title: "Instagram", href: "#", icon: InstagramIcon },
  { title: "LinkedIn", href: "#", icon: LinkedinIcon },
]

export function Footer() {
  return (
    <footer className="bg-[#e6e2db]">
      <div className="grid gap-14 px-6 py-20 sm:px-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:px-20 lg:py-24">
        <div>
          <p className="text-[11px] tracking-[0.32em] text-[#E0742D] uppercase">Modelisys</p>
          <p className="mt-5 max-w-xl text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.05] font-light tracking-[-0.045em] text-[#1c1916]">
            Club de trading privé, tenu par Tristan Bellerose, CPA, CBV.
          </p>
          <p className="mt-6 max-w-lg text-[15px] leading-[1.75] text-[#1c1916]/68">
            On s’entraide à réussir sur les marchés. Le portail tient le journal, le risque et la revue. Une
            candidature ne confirme pas une place, et aucun montant n’est demandé sur le formulaire.
          </p>
          <Link
            href="/#demo"
            className="mt-8 inline-flex items-center rounded-full bg-[#1c1916] px-5 py-2.5 text-sm text-[#F4EFE6] transition hover:bg-[#E0742D]"
          >
            Candidater
          </Link>
        </div>

        <dl className="grid content-end grid-cols-2 gap-x-8 gap-y-8 self-end border-t border-[#1c1916]/10 pt-8 lg:border-t-0 lg:pt-0">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[11px] tracking-[0.22em] text-[#E0742D] uppercase">{label}</dt>
              <dd className="mt-2 text-[15px] text-[#1c1916]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="border-t border-[#1c1916]/10 px-6 py-12 sm:px-12 lg:px-20">
        <div className="grid gap-10 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.label}>
              <h2 className="text-[11px] tracking-[0.28em] text-[#E0742D] uppercase">{column.label}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.title}>
                    <Link href={link.href} className="text-sm text-[#1c1916]/75 transition hover:text-[#1c1916]">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0c0e12] px-6 py-5 text-[#E6D6C3] sm:px-12 lg:px-20">
        <p className="text-sm font-light tracking-tight">
          modelisys<span className="text-[#E0742D]">.</span>
          <span className="ml-4 text-xs text-[#E6D6C3]/45">© 2026</span>
        </p>
        <ul className="flex gap-4">
          {socials.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.title}>
                <Link href={item.href} aria-label={item.title} className="text-[#E6D6C3]/55 transition hover:text-[#E0742D]">
                  <Icon className="h-4 w-4" />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
