"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const FORMSPREE_DEMO = "https://formspree.io/f/xzdapzyv"

const STEPS = [
  {
    n: "01",
    title: "Déposez votre candidature",
    body: "Indiquez vos coordonnées et, si vous le souhaitez, ce que vous faites.",
  },
  {
    n: "02",
    title: "Sélection",
    body: "Les places sont lues une à une. Une candidature ne confirme pas une adhésion.",
  },
  {
    n: "03",
    title: "Première génération",
    body: "Les 100 places de membres fondateurs sont prévues pour le lancement. Elles ne représentent pas 100 membres déjà inscrits.",
  },
] as const

const NOTES = [
  { title: "Statut à vie", sub: "Membre fondateur" },
  { title: "Accès prioritaire", sub: "Au club" },
  { title: "Tarif préférentiel", sub: "Sans prix annoncé" },
  { title: "Espace fondateurs", sub: "Réservé aux premiers membres" },
  { title: "Culture du club", sub: "Contribuer à son évolution" },
] as const

const fieldClass =
  "h-12 border-[#1c1916]/12 bg-[#f7f4ee] text-[#1c1916] shadow-none placeholder:text-[#1c1916]/35 focus-visible:border-[#E0742D]/80 focus-visible:ring-[#E0742D]/25"

export function DemoBookingSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch(FORMSPREE_DEMO, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _subject: "Candidature membre fondateur — Modelisys",
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setTimeout(() => {
          setIsSubmitted(false)
          setFormData({
            name: "",
            email: "",
            company: "",
            phone: "",
            message: "",
          })
        }, 4000)
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="demo" className="scroll-mt-28 grid bg-[#0c0e12] text-[#F4EFE6] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <div className="px-6 py-20 sm:px-12 lg:px-16 lg:py-28">
        <p className="text-[11px] tracking-[0.32em] text-[#E0742D] uppercase">Candidature</p>
        <h2 className="mt-5 max-w-xl text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.94] font-light tracking-[-0.05em]">
          La première génération.
        </h2>
        <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-[#E6D6C3]/70">
          Cent places sont prévues pour le lancement. Elles ne représentent pas cent membres déjà inscrits. Le
          journal et l’adhésion se distinguent sur la page des tarifs. Le montant se confirme à la sélection.
        </p>
        <Link href="/tarifs" className="mt-8 inline-flex items-center gap-2 text-sm text-[#E0742D]">
          Voir les deux accès
          <ArrowRight className="h-4 w-4" />
        </Link>

        <ol className="mt-14 border-t border-white/10">
              {STEPS.map((step) => (
                <li key={step.n} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-white/10 py-5">
                  <span className="pt-1 text-[11px] tracking-[0.18em] text-[#E0742D]">{step.n}</span>
                  <div>
                    <h3 className="text-base font-light tracking-[-0.02em] text-[#F4EFE6]">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#E6D6C3]/65">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-8 space-y-3">
              {NOTES.map((note) => (
                <li key={note.title} className="text-sm text-[#E6D6C3]/65">
                  <span className="text-[#F4EFE6]">{note.title}</span>
                  <span className="mx-2 text-[#E0742D]">·</span>
                  {note.sub}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#f7f4ee] px-6 py-16 text-[#1c1916] sm:px-10 lg:px-14 lg:py-28">
            <h3 className="text-xl font-light tracking-[-0.03em] text-[#1c1916]">Candidature</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1c1916]/62 sm:text-[15px]">
              Aucun montant n’est demandé ici. Une candidature ne confirme pas une place.
            </p>

            {isSubmitted ? (
              <div className="mt-10 flex items-start gap-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E0742D]" />
                <div>
                  <p className="text-[#1c1916]">Candidature bien reçue</p>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-[#1c1916]/62">
                    Merci. Ceci ne confirme pas une place de membre fondateur.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="demo-name" className="text-[#1c1916]/80">
                      Nom complet <span className="text-[#E0742D]">*</span>
                    </Label>
                    <Input
                      id="demo-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={fieldClass}
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="demo-email" className="text-[#1c1916]/80">
                      Courriel <span className="text-[#E0742D]">*</span>
                    </Label>
                    <Input
                      id="demo-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={fieldClass}
                      placeholder="vous@entreprise.com"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="demo-company" className="text-[#1c1916]/80">
                      Ville
                    </Label>
                    <Input
                      id="demo-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      className={fieldClass}
                      placeholder="Votre ville"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="demo-phone" className="text-[#1c1916]/80">
                      Téléphone
                    </Label>
                    <Input
                      id="demo-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className={fieldClass}
                      placeholder="Optionnel"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="demo-message" className="text-[#1c1916]/80">
                    Message <span className="text-[#1c1916]/40">(facultatif)</span>
                  </Label>
                  <Textarea
                    id="demo-message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className={cn(fieldClass, "h-auto min-h-36 resize-none")}
                    placeholder="Ce que vous faites, et pourquoi le club vous intéresse."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "group h-auto w-fit rounded-full bg-[#E0742D] px-5 py-2.5 text-sm font-medium text-[#1a120c] shadow-none transition-colors duration-200 hover:bg-[#f0a06a]",
                    isSubmitting && "cursor-not-allowed opacity-50",
                  )}
                >
                  <ArrowRight className="mr-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  {isSubmitting ? "Envoi en cours..." : "Rejoindre la liste des fondateurs"}
                </Button>

                <p className="max-w-xl text-xs leading-relaxed text-[#1c1916]/55">
                  En envoyant ce formulaire, vous demandez à être considéré pour la liste des fondateurs. Cela ne confirme pas une place.
                </p>
              </form>
            )}
          </div>
    </section>
  )
}
