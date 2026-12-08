/** Parcours cliquable, dans l’ordre de la page. */
export const LANDING_CHAPTERS = [
  { index: "01", label: "Le propos", note: "Ce que le club est", id: "propos" },
  { index: "02", label: "Le portail", note: "L’outil, en vrai", id: "portail" },
  { index: "03", label: "Candidater", note: "Demander une place", id: "demo" },
] as const

export type LandingChapter = (typeof LANDING_CHAPTERS)[number]
