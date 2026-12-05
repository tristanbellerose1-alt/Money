"use client";

import { useState } from "react";
import { traderProfile } from "@/lib/journal/seed";
import { PlanSections, usePlanSections } from "@/components/portail/plan";

export function StrategyView() {
  const { sections, update, updateTitle, reset } = usePlanSections();
  const [editing, setEditing] = useState(false);
  const strategy = sections.filter((section) => section.group === "strategy");

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#C9B8A5] uppercase">Stratégie</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            SMT, IFVG et RSI. Trois confirmations, sinon pas de trade.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
            {traderProfile.name} · {traderProfile.instruments} · {traderProfile.session}. Le plan se modifie ici, puis
            il est conservé dans ce navigateur. Les limites, les conséquences et les émotions sont sur Risque. La
            routine du matin et la checklist d’entrée sont sur Exécution.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full bg-[#E0742D] px-5 py-2.5 text-sm font-medium text-[#161A22]"
            onClick={() => setEditing((value) => !value)}
          >
            {editing ? "Terminer" : "Modifier la stratégie"}
          </button>
          <button
            type="button"
            className="rounded-full border border-[#E6D6C3]/30 px-5 py-2.5 text-sm text-[#E6D6C3]"
            onClick={reset}
          >
            Revenir au plan d’origine
          </button>
        </div>
      </header>

      <PlanSections sections={strategy} editing={editing} onBody={update} onTitle={updateTitle} />
    </div>
  );
}
