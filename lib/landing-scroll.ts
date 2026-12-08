/** Défile vers une ancre de l’accueil en laissant la place du menu. */
export function scrollToLandingId(id: string) {
  const target = document.getElementById(id)
  if (!target) {
    window.location.assign(`/#${id}`)
    return
  }
  const nav = document.querySelector("nav")
  const offset = nav ? Math.ceil(nav.getBoundingClientRect().height) + 28 : 96
  const top = target.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
}
