"use client";

import { useEffect, useState } from "react";
import { usePlanSections, type PlanSection } from "@/components/portail/plan";

const STORAGE_KEY = "orchestra-risk-settings";

export type RiskSettings = {
  risk: number;
  minRr: number;
  maxTrades: number;
  maxLosses: number;
  dailyGoal: number;
  weeklyLoss: number;
  drawdown: number;
  monthlyGoal: number;
  stateFloor: number;
  reduction: number;
  reducedAfterDays: number;
  simulationAfterDays: number;
  emotions: EmotionPlay[];
};

export type EmotionPlay = {
  name: string;
  signs: string;
  danger: string;
  action: string;
};

export const DEFAULT_EMOTIONS: EmotionPlay[] = [
  {
    name: "FOMO",
    signs: "Envie d'entrer sans les 3 confirmations, peur de rater le mouvement.",
    danger: "Entrée hâtive, setup incomplet, mauvais RR.",
    action: "Je relis la checklist. Pas de 3/3 = pas de trade.",
  },
  {
    name: "Revenge",
    signs: "Envie de reprendre immédiatement une perte.",
    danger: "Overtrading, taille excessive, trades hors plan.",
    action: "Pause de 15 min après chaque perte. Après 2 pertes : fin de journée.",
  },
  {
    name: "Peur",
    signs: "Hésitation sur un setup valide, envie de fermer trop tôt.",
    danger: "Setups ratés, gains coupés, RR réel inférieur au plan.",
    action: "Le risque est accepté avant l'entrée. Le trade va au stop ou à la cible.",
  },
  {
    name: "Euphorie",
    signs: "Sentiment d'invincibilité après plusieurs gains.",
    danger: "Augmenter la taille, assouplir les règles.",
    action: "Objectif du jour atteint = j'arrête. Même risque le lendemain.",
  },
  {
    name: "Frustration",
    signs: "Agacement, aucun setup ne se présente.",
    danger: "Forcer des trades de moindre qualité.",
    action: "Aucun setup = journée réussie si les règles sont respectées.",
  },
  {
    name: "Fatigue / stress",
    signs: "Manque de sommeil, préoccupations personnelles.",
    danger: "Erreurs d'exécution, mauvaise lecture du SMT.",
    action: "Si mon état pré-séance est < 3/5 : pas de trade ou risque réduit de 50 %.",
  },
];

export const DEFAULT_RISK: RiskSettings = {
  risk: 100,
  minRr: 1.3,
  maxTrades: 3,
  maxLosses: 2,
  dailyGoal: 2,
  weeklyLoss: 5,
  drawdown: 6,
  monthlyGoal: 10,
  stateFloor: 3,
  reduction: 50,
  reducedAfterDays: 2,
  simulationAfterDays: 3,
  emotions: DEFAULT_EMOTIONS,
};

export const RISK_FIELDS: {
  key: keyof Omit<RiskSettings, "emotions">;
  label: string;
  suffix: string;
  step: string;
  note: string;
}[] = [
  { key: "risk", label: "Risque par trade", suffix: "$", step: "1", note: "C’est 1 R dans la décision du jour." },
  { key: "minRr", label: "RR minimum", suffix: "R", step: "0.1", note: "La checklist d’entrée refuse un trade en dessous." },
  { key: "maxTrades", label: "Trades maximum par jour", suffix: "", step: "1", note: "Au-delà, la journée s’arrête." },
  { key: "maxLosses", label: "Pertes maximum par jour", suffix: "", step: "1", note: "Après cette série, la plateforme se ferme." },
  { key: "dailyGoal", label: "Objectif du jour", suffix: "R", step: "0.1", note: "Une fois atteint, la séance s’arrête." },
  { key: "weeklyLoss", label: "Perte maximale de la semaine", suffix: "R", step: "0.1", note: "Atteinte : arrêt jusqu’à la semaine suivante." },
  { key: "drawdown", label: "Drawdown déclencheur", suffix: "R", step: "0.1", note: "Atteint : retour en simulation." },
  { key: "monthlyGoal", label: "Objectif du mois", suffix: "R", step: "0.1", note: "Cible de progression. Jamais une obligation de trader." },
];

function numberFrom(text: string, fallback: number) {
  const match = text.replace(",", ".").match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : fallback;
}

function planValue(section: PlanSection | undefined, label: string, fallback: string) {
  const line = section?.body.find((item) => item.split("|")[0]?.trim() === label);
  return line?.split("|")[1]?.trim() || fallback;
}

function emotionsFromPlan(sections: PlanSection[]): EmotionPlay[] {
  const section = sections.find((item) => item.id.startsWith("8."));
  const rows: EmotionPlay[] = [];
  for (const line of section?.body ?? []) {
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells.length < 4 || cells[0] === "Émotion") continue;
    rows.push({ name: cells[0], signs: cells[1], danger: cells[2], action: cells[3] });
  }
  return rows.length ? rows : DEFAULT_EMOTIONS;
}

export function settingsFromPlan(sections: PlanSection[]): RiskSettings {
  const section = sections.find((item) => item.id.startsWith("6.1"));
  return {
    ...DEFAULT_RISK,
    risk: numberFrom(planValue(section, "Risque par trade (1R)", "$100"), DEFAULT_RISK.risk),
    minRr: numberFrom(planValue(section, "RR minimum accepté", "1.3 R"), DEFAULT_RISK.minRr),
    maxTrades: numberFrom(planValue(section, "Maximum de trades par jour", "3"), DEFAULT_RISK.maxTrades),
    maxLosses: numberFrom(planValue(section, "Maximum de pertes consécutives par jour", "2"), DEFAULT_RISK.maxLosses),
    dailyGoal: numberFrom(planValue(section, "Objectif journalier : arrêt après (R)", "2.0 R"), DEFAULT_RISK.dailyGoal),
    weeklyLoss: numberFrom(planValue(section, "Perte maximale par semaine (R)", "5.0 R"), DEFAULT_RISK.weeklyLoss),
    drawdown: numberFrom(planValue(section, "Drawdown déclencheur (R)", "6.0 R"), DEFAULT_RISK.drawdown),
    monthlyGoal: numberFrom(planValue(section, "Objectif mensuel (R)", "10.0 R"), DEFAULT_RISK.monthlyGoal),
    emotions: emotionsFromPlan(sections),
  };
}

function amount(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(".", ",");
}

function parameterBody(settings: RiskSettings) {
  return [
    `Risque par trade (1R) | ${amount(settings.risk)} $ | Montant d’un trade. Ne change pas en cours de journée.`,
    `RR minimum accepté | ${amount(settings.minRr)} R | Sous ce ratio, le trade n’est pas pris.`,
    `Maximum de trades par jour | ${amount(settings.maxTrades)} | Au-delà, la journée s’arrête.`,
    `Maximum de pertes consécutives par jour | ${amount(settings.maxLosses)} | Après cette série, la plateforme se ferme.`,
    `Objectif journalier : arrêt après (R) | ${amount(settings.dailyGoal)} R | Une fois atteint, la séance s’arrête.`,
    `Perte maximale par semaine (R) | ${amount(settings.weeklyLoss)} R | Atteinte : arrêt jusqu’à la semaine suivante.`,
    `Drawdown déclencheur (R) | ${amount(settings.drawdown)} R | Atteint : retour en simulation.`,
    `Objectif mensuel (R) | ${amount(settings.monthlyGoal)} R | Cible de progression, jamais une obligation.`,
    `État minimum | ${amount(settings.stateFloor)}/5 | Sous ce seuil, risque réduit ou pas de trade.`,
    `Risque réduit | ${amount(settings.reduction)} % | Part du risque plein quand l’état ou les conséquences l’imposent.`,
  ];
}

function consequenceBody(settings: RiskSettings) {
  return [
    "Situation | Conséquence",
    "1 règle brisée dans la journée | Fin immédiate de la journée. Inscrire l’erreur dans le journal.",
    `${amount(settings.reducedAfterDays)} journées avec règle brisée dans la semaine | Risque par trade réduit de ${amount(settings.reduction)} % la semaine suivante.`,
    `${amount(settings.simulationAfterDays)} journées ou plus dans la semaine | Retour en simulation pendant 1 semaine complète, puis reprise à risque réduit.`,
    "Score de discipline < 90 % sur le mois (Dashboard) | Revue complète du plan avant de reprendre en réel.",
  ];
}

function emotionBody(settings: RiskSettings) {
  return [
    "Émotion | Signes que je la ressens | Danger pour mon trading | Action immédiate",
    ...settings.emotions.map((emotion) => `${emotion.name} | ${emotion.signs} | ${emotion.danger} | ${emotion.action}`),
    "Chaque émotion ressentie est inscrite dans la colonne ÉMOTION du journal.",
  ];
}

export function useRiskSettings() {
  const plan = usePlanSections();
  const [settings, setSettings] = useState<RiskSettings>(DEFAULT_RISK);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!plan.ready) return;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Partial<RiskSettings>;
        if (parsed && typeof parsed === "object") {
          const emotions = Array.isArray(parsed.emotions) && parsed.emotions.length ? parsed.emotions : DEFAULT_EMOTIONS;
          setSettings({ ...DEFAULT_RISK, ...parsed, emotions });
          setReady(true);
          return;
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setSettings(settingsFromPlan(plan.sections));
    setReady(true);
  }, [plan.ready]);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    plan.replaceBodies([
      { prefix: "6.1", body: parameterBody(settings) },
      { prefix: "7.1", body: consequenceBody(settings) },
      { prefix: "8.", body: emotionBody(settings) },
    ]);
  }, [settings, ready]);

  function update(key: keyof Omit<RiskSettings, "emotions">, value: number) {
    if (!Number.isFinite(value)) return;
    setSettings((current) => {
      const next = { ...current, [key]: value };
      if (key === "stateFloor" || key === "reduction") {
        next.emotions = current.emotions.map((emotion) =>
          emotion.name.startsWith("Fatigue") && /état pré-séance/i.test(emotion.action)
            ? {
                ...emotion,
                action: `Si mon état pré-séance est < ${amount(next.stateFloor)}/5 : pas de trade ou risque réduit de ${amount(next.reduction)} %.`,
              }
            : emotion,
        );
      }
      return next;
    });
  }

  function updateEmotion(name: string, action: string) {
    setSettings((current) => ({
      ...current,
      emotions: current.emotions.map((emotion) => (emotion.name === name ? { ...emotion, action } : emotion)),
    }));
  }

  function reset() {
    plan.reset();
    setSettings(DEFAULT_RISK);
  }

  return {
    settings,
    ready,
    update,
    updateEmotion,
    reset,
    sections: plan.sections,
  };
}
