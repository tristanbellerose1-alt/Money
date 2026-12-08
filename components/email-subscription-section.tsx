"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { ClubFrame } from "@/components/landing-club-frame"
import { cn } from "@/lib/utils"

const FORMSPREE_URL = "https://formspree.io/f/xzdapzyv"

export function EmailSubscriptionSection() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          _subject: "Liste des fondateurs — Modelisys",
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setEmail("")

        setTimeout(() => {
          setIsSubmitted(false)
        }, 4000)
      }
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ClubFrame>
        <p className="text-[11px] tracking-[0.32em] text-[#1c1916]/45 uppercase">Liste des fondateurs</p>
        <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[0.96] font-light tracking-[-0.046em] text-[#1c1916]">
          Rester dans le cercle.
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-[#1c1916]/68 sm:text-base">
          Une adresse pour la première génération. Des traders qui notent leur travail, se font relire et se retrouvent
          chaque semaine.
        </p>

        <div className="mt-10 max-w-xl border-t border-[#1c1916]/12 pt-8">
          {isSubmitted ? (
            <div className="flex items-start gap-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E0742D]" />
              <div>
                <p className="text-[#1c1916]">Vous êtes sur la liste</p>
                <p className="mt-1 text-sm leading-relaxed text-[#1c1916]/62">
                  Ceci ne confirme pas une place de membre fondateur.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="newsletter-email" className="text-[#1c1916]/80">
                  Courriel <span className="text-[#E0742D]">*</span>
                </Label>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@entreprise.com"
                    required
                    autoComplete="email"
                    className="h-12 border-[#1c1916]/12 bg-[#f7f4ee] text-[#1c1916] shadow-none placeholder:text-[#1c1916]/35 focus-visible:border-[#E0742D]/80 focus-visible:ring-[#E0742D]/25"
                  />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "group h-auto shrink-0 rounded-full bg-[#E0742D] px-5 py-2.5 text-sm font-medium text-[#1a120c] shadow-none transition-colors duration-200 hover:bg-[#f0a06a]",
                      isSubmitting && "cursor-not-allowed opacity-50",
                    )}
                  >
                    <ArrowRight className="mr-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    {isSubmitting ? "Inscription..." : "Rejoindre la liste des fondateurs"}
                  </Button>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#1c1916]/55">
                Une adresse pour la liste des fondateurs. Cela ne confirme pas une place.
              </p>
            </form>
          )}
        </div>
    </ClubFrame>
  )
}
