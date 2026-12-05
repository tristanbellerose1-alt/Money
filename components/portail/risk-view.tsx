"use client";

import { fieldClass } from "@/components/portail/ui";
import { RISK_FIELDS, useRiskSettings } from "@/components/portail/risk-settings";

export function RiskView() {
  const { settings, update, updateEmotion, reset } = useRiskSettings();

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#C9B8A5] uppercase">Risque</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Les noms restent. Seuls les montants changent.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
            Le risque par trade, les conséquences et les émotions ont une forme fixe. Tu modifies le montant, le seuil
            ou l’action. Exécution lit ces chiffres, et le journal réel, pour ouvrir la séance.
          </p>
        </div>
        <button
          type="button"
          className="rounded-full border border-[#E6D6C3]/30 px-5 py-2.5 text-sm text-[#E6D6C3]"
          onClick={reset}
        >
          Revenir au plan d’origine
        </button>
      </header>

      <section className="border-t border-[#E0742D]/55 py-8">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-[#E0742D]">Paramètres de risque</h2>
        <div className="mt-6">
          {RISK_FIELDS.map((field) => (
            <label key={field.key} className="grid items-center gap-3 border-t border-[#E6D6C3]/10 py-4 sm:grid-cols-[minmax(14rem,20rem)_11rem_1fr]">
              <span className="text-sm text-[#E6D6C3]">{field.label}</span>
              <span className="flex items-center gap-2">
                <input
                  type="number"
                  step={field.step}
                  value={settings[field.key]}
                  onChange={(event) => update(field.key, Number(event.target.value))}
                  className={`${fieldClass} mt-0 max-w-28`}
                  aria-label={field.label}
                />
                {field.suffix ? <span className="text-sm text-[#C9B8A5]">{field.suffix}</span> : null}
              </span>
              <span className="text-sm leading-relaxed text-[#C9B8A5]">{field.note}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="border-t border-[#E0742D]/55 py-8">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-[#E0742D]">Système de conséquences</h2>
        <div className="mt-6 space-y-0">
          <p className="border-t border-[#E6D6C3]/10 py-4 text-sm leading-relaxed">
            Une règle brisée dans la journée ferme la séance, quel que soit le résultat.
          </p>
          <p className="flex flex-wrap items-center gap-2 border-t border-[#E6D6C3]/10 py-4 text-sm leading-relaxed">
            Après
            <NumberField label="Journées avant réduction" value={settings.reducedAfterDays} step="1" onChange={(value) => update("reducedAfterDays", value)} />
            journées avec une règle brisée dans la semaine, le risque passe à
            <NumberField label="Risque réduit" value={settings.reduction} step="1" suffix="%" onChange={(value) => update("reduction", value)} />
            la semaine suivante.
          </p>
          <p className="flex flex-wrap items-center gap-2 border-t border-[#E6D6C3]/10 py-4 text-sm leading-relaxed">
            À partir de
            <NumberField label="Journées avant simulation" value={settings.simulationAfterDays} step="1" onChange={(value) => update("simulationAfterDays", value)} />
            journées, une semaine en simulation, puis reprise à risque réduit.
          </p>
        </div>
      </section>

      <section className="border-t border-[#E0742D]/55 py-8">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-[#E0742D]">Gestion des émotions</h2>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm leading-relaxed text-[#C9B8A5]">
          Sous
          <NumberField label="État minimum" value={settings.stateFloor} step="1" suffix="/5" onChange={(value) => update("stateFloor", value)} />
          l’état impose un risque réduit, ou pas de trade. Le nom de chaque émotion reste fixe. Seule l’action se modifie.
        </p>
        <div className="mt-6">
          {settings.emotions.map((emotion) => (
            <div key={emotion.name} className="grid gap-3 border-t border-[#E6D6C3]/10 py-4 lg:grid-cols-[9rem_1fr_1.2fr]">
              <p className="text-sm font-medium text-[#E6D6C3]">{emotion.name}</p>
              <div className="text-sm leading-relaxed text-[#C9B8A5]">
                <p>{emotion.signs}</p>
                <p className="mt-1">{emotion.danger}</p>
              </div>
              <label>
                <span className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">Action</span>
                <input
                  value={emotion.action}
                  onChange={(event) => updateEmotion(emotion.name, event.target.value)}
                  className={fieldClass}
                  aria-label={`Action pour ${emotion.name}`}
                />
              </label>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function NumberField({
  label,
  value,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  step: string;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <input
        type="number"
        step={step}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
        className={`${fieldClass} mt-0 w-20`}
      />
      {suffix ? <span className="text-sm text-[#C9B8A5]">{suffix}</span> : null}
    </span>
  );
}
