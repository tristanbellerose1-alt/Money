"use client";

import { useEffect, useState } from "react";
import { strategySections as originalSections } from "@/lib/journal/seed";
import type { StrategySection } from "@/lib/journal/types";

const STORAGE_KEY = "orchestra-strategy";
const CALCULATOR = "6.2 Calculateur de taille de position";

const RISK_IDS = new Set([
  "6. GESTION DU RISQUE",
  "6.1 Paramètres de risque (valeurs en bleu = modifiables)",
  "7.1 Système de conséquences",
  "8. GESTION DES ÉMOTIONS",
]);

export type PlanSection = StrategySection & {
  id: string;
  group: "strategy" | "risk";
};

function isCalculator(title: string) {
  return title === CALCULATOR || /calculateur de taille/i.test(title);
}

function isDropped(title: string) {
  return (
    isCalculator(title) ||
    /^6\.3\b/.test(title) ||
    /^6\.4\b/.test(title) ||
    /scénarios de journée/i.test(title) ||
    /résilience face aux séries/i.test(title)
  );
}

function rewrite(line: string) {
  if (!line.includes("Voir le calculateur")) return line;
  return "Taille de position | Contrats = risque par trade ÷ (distance du stop en points × valeur du point). Calculée avant l’entrée, jamais au-dessus de 1R.";
}

export function migratePlan(input: StrategySection[]): PlanSection[] {
  const seed = originalSections.filter((section) => !isDropped(section.title));
  let source = input.filter((section) => !isDropped(section.title));
  if (source.length > seed.length) {
    const known = new Set(seed.map((section) => section.title));
    const unknown = source.filter((section) => !known.has(section.title));
    if (unknown.length === source.length - seed.length) source = source.filter((section) => known.has(section.title));
  }
  return source.map((section, index) => {
    const id = seed[index]?.title ?? section.title;
    return {
      title: section.title,
      body: section.body.map(rewrite),
      id,
      group: RISK_IDS.has(id) ? "risk" : "strategy",
    };
  });
}

function isPlan(value: unknown): value is StrategySection[] {
  return (
    Array.isArray(value) &&
    value.every((section) => section && typeof section.title === "string" && Array.isArray(section.body))
  );
}

export function usePlanSections() {
  const [sections, setSections] = useState<PlanSection[]>(() => migratePlan(originalSections));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as unknown;
        if (isPlan(parsed)) setSections(migratePlan(parsed));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const stored = sections.map(({ title, body }) => ({ title, body }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [sections, ready]);

  function update(id: string, body: string) {
    setSections((current) =>
      current.map((section) => (section.id === id ? { ...section, body: body.split("\n") } : section)),
    );
  }

  function updateTitle(id: string, title: string) {
    setSections((current) => current.map((section) => (section.id === id ? { ...section, title } : section)));
  }

  function reset() {
    setSections(migratePlan(originalSections));
  }

  function replaceBodies(updates: { prefix: string; body: string[] }[]) {
    setSections((current) => {
      let changed = false;
      const next = current.map((section) => {
        const update = updates.find((item) => section.id.startsWith(item.prefix));
        if (!update || section.body.join("\n") === update.body.join("\n")) return section;
        changed = true;
        return { ...section, body: update.body };
      });
      return changed ? next : current;
    });
  }

  return { sections, ready, update, updateTitle, reset, replaceBodies };
}

export function PlanSections({
  sections,
  editing,
  onBody,
  onTitle,
}: {
  sections: PlanSection[];
  editing: boolean;
  onBody: (id: string, body: string) => void;
  onTitle: (id: string, title: string) => void;
}) {
  return (
    <div>
      {sections.map((section) => (
        <section key={section.id} className="border-t border-[#E0742D]/55 py-8">
          {editing ? (
            <input
              value={section.title}
              onChange={(event) => onTitle(section.id, event.target.value)}
              className="w-full bg-transparent text-xl font-medium tracking-[-0.02em] text-[#E6D6C3] outline-none"
              aria-label="Titre de section"
            />
          ) : (
            <h2 className="text-xl font-medium tracking-[-0.02em] text-[#E0742D]">{section.title}</h2>
          )}
          {editing ? (
            <textarea
              value={section.body.join("\n")}
              onChange={(event) => onBody(section.id, event.target.value)}
              rows={Math.min(18, Math.max(4, section.body.length + 1))}
              className="mt-4 w-full rounded-lg border border-[#E6D6C3]/15 bg-[#10141c]/70 px-3 py-3 text-sm leading-relaxed text-[#E6D6C3] outline-none focus:border-[#E0742D]"
              aria-label={section.title}
            />
          ) : (
            <div className="mt-4 space-y-3">
              {section.body.filter((line) => line.trim()).map((line, lineIndex) =>
                line.includes(" | ") ? (
                  <div key={lineIndex} className="grid gap-2 border-t border-[#E6D6C3]/10 py-3 sm:grid-cols-[minmax(8rem,14rem)_1fr]">
                    {line.split(" | ").map((cell, cellIndex) => (
                      <p key={cellIndex} className={cellIndex === 0 ? "text-sm font-medium" : "text-sm leading-relaxed text-[#C9B8A5]"}>
                        {cell}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p key={lineIndex} className="max-w-3xl text-sm leading-relaxed">
                    {line}
                  </p>
                ),
              )}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
