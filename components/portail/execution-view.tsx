"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fieldClass } from "@/components/portail/ui";
import { traderProfile } from "@/lib/journal/seed";
import { usePlanSections, type PlanSection } from "@/components/portail/plan";
import { useRiskSettings, type RiskSettings } from "@/components/portail/risk-settings";
import { useTrades } from "@/components/portail/use-trades";
import { rValue, sortTrades } from "@/lib/journal/stats";
import type { Trade } from "@/lib/journal/types";

const STORAGE_KEY = "orchestra-execution";
const controlClass =
  "mt-2 h-11 w-44 rounded-xl border border-[#E6D6C3]/15 bg-[#10141c]/70 px-3 text-sm text-[#E6D6C3] outline-none focus:border-[#E0742D]";
const WEEKDAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MONTHS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

type Answer = "" | "oui" | "non";
type RiskChoice = "" | "plein" | "reduit" | "aucun";
type Impact = "Faible" | "Moyen" | "Élevé";

type NewsItem = {
  id: string;
  time: string;
  event: string;
  impact: Impact;
};

type ExecutionDay = {
  sleep: number;
  stress: number;
  mood: number;
  ready: Answer;
  riskChoice: RiskChoice;
  weeklyLossR: string;
  brokenYesterday: Answer;
  brokenDays: string;
  drawdownOk: Answer;
  recorded: boolean;
  calendarChecked: boolean;
  news: NewsItem[];
  routine: Record<string, boolean>;
  setup: Record<string, boolean>;
};

function dayHasReview(day: ExecutionDay) {
  return (
    day.recorded ||
    day.ready !== "" ||
    day.riskChoice !== "" ||
    day.calendarChecked ||
    day.sleep > 0 ||
    day.stress > 0 ||
    day.mood > 0 ||
    day.news.length > 0 ||
    Object.values(day.routine).some(Boolean) ||
    Object.values(day.setup).some(Boolean)
  );
}

function requestedDate() {
  if (typeof window === "undefined") return "";
  const value = new URLSearchParams(window.location.search).get("date") ?? "";
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
}

function emptyDay(): ExecutionDay {
  return {
    sleep: 0,
    stress: 0,
    mood: 0,
    ready: "",
    riskChoice: "",
    weeklyLossR: "",
    brokenYesterday: "",
    brokenDays: "",
    drawdownOk: "",
    recorded: false,
    calendarChecked: false,
    news: [],
    routine: {},
    setup: {},
  };
}

function todayKey() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function longDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, (month || 1) - 1, day || 1);
  const weekday = WEEKDAYS[date.getDay()] ?? "";
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)} ${day} ${MONTHS[(month || 1) - 1]} ${year}`;
}

function amount(value: number) {
  const text = Number.isInteger(value) ? String(value) : value.toFixed(1).replace(".", ",");
  return `${text} $`;
}

function formatCount(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(".", ",");
}

function rLabel(value: number) {
  const text = Number.isInteger(value) ? String(value) : value.toFixed(1).replace(".", ",");
  return `${text} R`;
}

function numberFrom(text: string, fallback: number) {
  const match = text.replace(",", ".").match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : fallback;
}

function routineOf(sections: PlanSection[]) {
  const section = sections.find((item) => item.id.startsWith("9."));
  const columns = [
    { title: "Avant la séance", items: [] as string[] },
    { title: "Pendant la séance", items: [] as string[] },
    { title: "Après la séance", items: [] as string[] },
  ];
  for (const line of section?.body ?? []) {
    if (!line.includes("|")) continue;
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells.length < 3) continue;
    const header = cells.every((cell) => !/^[☐✓]/.test(cell));
    if (header && columns.every((column) => column.items.length === 0)) {
      cells.forEach((cell, index) => {
        if (!columns[index]) return;
        const lower = cell.toLowerCase();
        columns[index].title = `${lower.charAt(0).toUpperCase()}${lower.slice(1)}`;
      });
      continue;
    }
    cells.forEach((cell, index) => {
      const label = cell.replace(/^[☐✓]\s*/, "");
      if (label && columns[index]) columns[index].items.push(label);
    });
  }
  if (columns.every((column) => column.items.length === 0)) {
    return [
      {
        title: "Avant la séance",
        items: [
          "Vérifier le calendrier économique (heures des news).",
          "Marquer les highs/lows clés sur ES et NQ : veille, Asie, Londres.",
          "Évaluer mon état : sommeil, stress, humeur (note /5).",
          "Relire les règles non négociables (section 7).",
          "Confirmer risque, taille et limites du jour.",
        ],
      },
      {
        title: "Pendant la séance",
        items: [
          "Attendre le SMT : ne rien anticiper.",
          "Valider l'IFVG puis le croisement du RSI.",
          "Vérifier le RR et calculer la taille AVANT d'entrer.",
          "Placer SL et TP immédiatement, puis ne plus toucher.",
          "Compter mes trades et mes pertes du jour.",
        ],
      },
      {
        title: "Après la séance",
        items: [
          "Saisir chaque trade dans le journal.",
          "Ajouter la capture d'écran du setup.",
          "Noter une leçon de la journée.",
          "Consulter le respect du plan sur le tableau de bord.",
          "Fermer la plateforme et décrocher.",
        ],
      },
    ];
  }
  return columns;
}

function setupOf(sections: PlanSection[]) {
  const section = sections.find((item) => item.id.startsWith("4."));
  const items: { title: string; detail: string; invalid: string }[] = [];
  for (const line of section?.body ?? []) {
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells.length < 4 || cells[0] === "#") continue;
    items.push({ title: cells[1], detail: cells[2], invalid: cells[3] });
  }
  if (items.length > 0) return items;
  return [
    {
      title: "SMT ES / NQ",
      detail: "Un indice prend un sommet ou un creux pendant que l'autre échoue.",
      invalid: "Les deux indices confirment le même sommet ou creux.",
    },
    {
      title: "IFVG confirmé",
      detail: "Une bougie clôture de l'autre côté du FVG créé pendant la prise de liquidité.",
      invalid: "Seule une mèche traverse le FVG.",
    },
    {
      title: "RSI crossover",
      detail: "Le RSI croise dans la direction du trade.",
      invalid: "Le RSI n'a pas croisé, ou il croise contre le trade.",
    },
    {
      title: "RR minimum",
      detail: "La cible paie au moins le RR minimum du plan.",
      invalid: "La liquidité opposée est trop proche.",
    },
    {
      title: "Contexte autorisé",
      detail: "Dans la séance, sans news majeure dans les 5 minutes, limites du jour intactes.",
      invalid: "Hors séance, news imminente, ou limite déjà atteinte.",
    },
  ];
}

function minutes(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return null;
  return hour * 60 + minute;
}

function duringSession(time: string) {
  const value = minutes(time);
  if (value == null) return false;
  return value >= 9 * 60 + 25 && value <= 11 * 60 + 35;
}

function isoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function weekBounds(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(year, (month || 1) - 1, day || 1);
  const weekday = date.getDay();
  const monday = new Date(date);
  monday.setDate(date.getDate() + (weekday === 0 ? -6 : 1 - weekday));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { start: isoDate(monday), end: isoDate(sunday) };
}

function liveMark(trade: Trade, settings: RiskSettings) {
  const riskIssues = [
    trade.lossesBefore >= settings.maxLosses,
    trade.tradeOfDay > settings.maxTrades,
    trade.riskLogged && trade.risk > settings.risk,
  ];
  const emotion = trade.emotion.trim();
  const error = trade.error.trim();
  return {
    riskOk: riskIssues.every((issue) => !issue),
    emotionOk: emotion ? emotion === "Calme" || emotion === "Confiant" : null,
    errorOk: error ? error === "Aucune" : null,
  };
}

function currentDrawdown(trades: Trade[]) {
  let cumulative = 0;
  let peak = 0;
  for (const trade of sortTrades(trades)) {
    cumulative += trade.r;
    peak = Math.max(peak, cumulative);
  }
  return peak - cumulative;
}

function recentReview(trades: Trade[], settings: RiskSettings) {
  const recent = sortTrades(trades).slice(-20);
  const marks = recent.map((trade) => liveMark(trade, settings));
  const riskBreaches = marks.filter((mark) => !mark.riskOk).length;
  const emotions = marks.filter((mark) => mark.emotionOk != null);
  const emotionBreaches = emotions.filter((mark) => mark.emotionOk === false).length;
  const errors = marks.filter((mark) => mark.errorOk != null);
  const errorBreaches = errors.filter((mark) => mark.errorOk === false).length;
  const count = recent.length;
  const caution = riskBreaches + emotionBreaches + errorBreaches > 0;
  let conclusion = "Aucun trade réel pour conclure.";
  if (count && !caution && emotions.length && errors.length) {
    conclusion = `Les ${count} derniers trades réels respectent le risque, les émotions et les erreurs.`;
  } else if (count && !caution) {
    conclusion = `Le risque est respecté sur les ${count} derniers trades réels. Les émotions ou les erreurs ne sont pas assez notées : reste prudent.`;
  } else if (count) {
    conclusion = `Prudence. Sur les ${count} derniers trades réels : ${riskBreaches} écarts de risque, ${emotionBreaches} émotions coûteuses, ${errorBreaches} erreurs. Coupe le risque ou reste strictement sur le plan.`;
  }
  return { count, riskBreaches, emotionBreaches, emotions: emotions.length, errorBreaches, errors: errors.length, caution, conclusion };
}

function isDay(value: unknown): value is ExecutionDay {
  if (!value || typeof value !== "object") return false;
  const day = value as ExecutionDay;
  return Array.isArray(day.news) && typeof day.routine === "object" && typeof day.setup === "object";
}

export function ExecutionView() {
  const router = useRouter();
  const { sections } = usePlanSections();
  const { settings } = useRiskSettings();
  const { trades } = useTrades();
  const [days, setDays] = useState<Record<string, ExecutionDay>>({});
  const [date, setDate] = useState("");
  const [ready, setReady] = useState(false);
  const [draftTime, setDraftTime] = useState("10:00");
  const [draftEvent, setDraftEvent] = useState("");
  const [draftImpact, setDraftImpact] = useState<Impact>("Élevé");

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as unknown;
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const stored: Record<string, ExecutionDay> = {};
          for (const [key, value] of Object.entries(parsed)) {
            if (isDay(value)) stored[key] = { ...emptyDay(), ...value, news: value.news, routine: value.routine, setup: value.setup };
          }
          setDays(stored);
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setDate(requestedDate() || todayKey());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
  }, [days, ready]);

  const routine = routineOf(sections);
  const beforeSession = routine.find((column) => /avant/i.test(column.title)) ?? routine[0];
  const afterSession = routine.find((column) => /après|apres/i.test(column.title)) ?? routine[routine.length - 1];
  const setup = [
    {
      title: "Heures autorisées",
      detail: traderProfile.session,
      invalid: "Le trade est pris hors de cette fenêtre.",
    },
    ...setupOf(sections).map((item) =>
      /RR/i.test(item.title)
        ? { ...item, detail: `La cible paie au moins ${rLabel(settings.minRr)}.` }
        : item,
    ),
  ];
  const day = days[date] ?? emptyDay();
  const locked = day.recorded;

  function write(partial: Partial<ExecutionDay>, force = false) {
    setDays((current) => {
      const previous = { ...emptyDay(), ...current[date] };
      if (previous.recorded && !force) return current;
      return { ...current, [date]: { ...previous, ...partial } };
    });
  }

  function patch(partial: Partial<ExecutionDay>) {
    write(partial);
  }

  function chooseDate(next: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(next)) return;
    setDate(next);
    router.replace(`/portail/execution?date=${next}`, { scroll: false });
  }

  function addNews() {
    const event = draftEvent.trim();
    if (!event || !draftTime) return;
    patch({
      news: [...day.news, { id: `${Date.now()}`, time: draftTime, event, impact: draftImpact }],
      calendarChecked: true,
    });
    setDraftEvent("");
  }

  function removeNews(id: string) {
    patch({ news: day.news.filter((item) => item.id !== id) });
  }

  const etat = day.sleep > 0 && day.stress > 0 && day.mood > 0 ? Math.min(day.sleep, day.stress, day.mood) : null;
  const live = trades.filter((trade) => trade.mode === "live");
  const week = weekBounds(date || todayKey());
  const weekTrades = live.filter((trade) => trade.date >= week.start && trade.date <= week.end);
  const weekR = weekTrades.reduce((sum, trade) => sum + trade.r, 0);
  const drawdown = currentDrawdown(live);
  const review = recentReview(live, settings);
  const briefingReady = etat != null && day.ready !== "" && day.riskChoice !== "" && day.calendarChecked;
  const reducedRisk = Math.round((settings.risk * settings.reduction) / 100);
  const sessionNews = day.news.filter((item) => item.impact === "Élevé" && duringSession(item.time));

  let verdict = {
    label: "Briefing incomplet",
    tone: "tone-caution",
    detail: "Répondre à l'état, au risque et au calendrier avant d'ouvrir la séance.",
    canTrade: false,
    riskDollars: null as number | null,
  };

  if (briefingReady && etat != null) {
    const stops = `Maximum ${formatCount(settings.maxTrades)} trades, arrêt après ${formatCount(settings.maxLosses)} pertes ou ${rLabel(settings.dailyGoal)}.`;
    const newsNote =
      sessionNews.length > 0
        ? ` News à fort impact à ${sessionNews.map((item) => item.time.slice(0, 5)).join(", ")} : aucun trade dans les 5 minutes autour.`
        : "";
    const cautionNote = review.caution ? ` ${review.conclusion}` : "";
    if (drawdown >= settings.drawdown) {
      verdict = {
        label: "Simulation",
        tone: "tone-loss",
        detail: `Le journal réel est à ${rValue(drawdown, 1)} sous son sommet. La limite est ${rLabel(settings.drawdown)} : retour en backtest.`,
        canTrade: false,
        riskDollars: null,
      };
    } else if (weekR <= -settings.weeklyLoss) {
      verdict = {
        label: "Semaine fermée",
        tone: "tone-loss",
        detail: `Le journal réel est à ${rValue(weekR, 1)} cette semaine. La limite est ${rLabel(settings.weeklyLoss)} : arrêt jusqu'à la semaine suivante.`,
        canTrade: false,
        riskDollars: null,
      };
    } else if (day.ready === "non" || day.riskChoice === "aucun") {
      verdict = {
        label: "Pas de trade",
        tone: "tone-loss",
        detail: "La journée reste fermée. Aucun setup ne se prend, même complet.",
        canTrade: false,
        riskDollars: null,
      };
    } else if (etat < settings.stateFloor && day.riskChoice === "plein") {
      verdict = {
        label: "Risque à réduire",
        tone: "tone-loss",
        detail: `L'état est à ${etat}/5. Sous ${formatCount(settings.stateFloor)}/5, le plan impose ${amount(reducedRisk)}, ou pas de trade.`,
        canTrade: false,
        riskDollars: null,
      };
    } else if (day.riskChoice === "reduit" || etat < settings.stateFloor) {
      verdict = {
        label: "Risque réduit",
        tone: "tone-caution",
        detail: `1 R = ${amount(reducedRisk)}. ${stops}${newsNote}${cautionNote}`,
        canTrade: true,
        riskDollars: reducedRisk,
      };
    } else {
      verdict = {
        label: "Séance ouverte",
        tone: review.caution ? "tone-caution" : "tone-gain",
        detail: `1 R = ${amount(settings.risk)}. ${stops}${newsNote}${cautionNote}`,
        canTrade: true,
        riskDollars: settings.risk,
      };
    }
  }

  const missingSetup = setup.filter((item) => !day.setup[item.title]).map((item) => item.title);
  const setupTone = !verdict.canTrade ? "tone-loss" : missingSetup.length === 0 ? "tone-gain" : "tone-caution";
  const setupLabel = !briefingReady
    ? "Briefing incomplet"
    : !verdict.canTrade
      ? "Pas de trade"
      : missingSetup.length === 0
        ? "Trade autorisé"
        : "Pas de trade";
  const setupDetail = !briefingReady
    ? "La checklist d'entrée s'ouvre une fois la journée répondue."
    : !verdict.canTrade
      ? "La journée ne le permet pas."
      : missingSetup.length === 0
        ? "Toutes les cases sont cochées. Une seule retirée et le trade disparaît."
        : `Il manque ${missingSetup.join(", ")}.`;

  const beforeDone = beforeSession?.items.filter((item) => day.routine[item]).length ?? 0;
  const afterDone = afterSession?.items.filter((item) => day.routine[item]).length ?? 0;
  const dayTrades = sortTrades(trades.filter((trade) => trade.date === date));
  const reviewDates = Object.entries(days)
    .filter(([, value]) => dayHasReview(value))
    .map(([key]) => key)
    .sort()
    .reverse();

  if (!ready || !date) {
    return (
      <header>
        <p className="text-[11px] tracking-[0.2em] text-[#C9B8A5] uppercase">Exécution</p>
        <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">Avant d'ouvrir la séance.</h1>
      </header>
    );
  }

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#C9B8A5] uppercase">Exécution</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-[-0.03em] sm:text-4xl">Avant d'ouvrir la séance.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
            {longDate(date)} · {traderProfile.instruments} · {traderProfile.session}. Répondre ici avant le premier
            graphique. Un trade ne se prend que si la journée le permet et que chaque case est cochée.
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <label>
            <span className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">Journée</span>
            <input type="date" value={date} onChange={(event) => chooseDate(event.target.value)} className={controlClass} />
          </label>
          {reviewDates.length ? (
            <label>
              <span className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">Déjà faites</span>
              <select
                value={reviewDates.includes(date) ? date : ""}
                onChange={(event) => {
                  if (event.target.value) chooseDate(event.target.value);
                }}
                className={controlClass}
                aria-label="Journées déjà faites"
              >
                <option value="">Choisir</option>
                {reviewDates.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {day.recorded ? (
            <button
              type="button"
              onClick={() => write({ recorded: false }, true)}
              className="inline-flex h-11 items-center rounded-full bg-[#E0742D] px-5 text-sm font-medium text-[#161A22]"
            >
              Modifier
            </button>
          ) : (
            <button
              type="button"
              onClick={() => write({ recorded: true }, true)}
              className="inline-flex h-11 items-center rounded-full bg-[#E0742D] px-5 text-sm font-medium text-[#161A22]"
            >
              Enregistrer la journée
            </button>
          )}
          <button
            type="button"
            onClick={() => write(emptyDay(), true)}
            className="inline-flex h-11 items-center text-sm text-[#C9B8A5] hover:text-[#E6D6C3]"
          >
            Effacer cette journée
          </button>
        </div>
      </header>
      <p className={`mt-6 text-sm ${day.recorded ? "tone-gain" : "tone-caution"}`}>
        {day.recorded ? "Journée enregistrée. Modifier pour changer une réponse." : "Brouillon. Enregistrer pour figer la journée."}
      </p>

      <div className="mt-8">
        <p className="text-[10px] tracking-[0.2em] text-[#C9B8A5] uppercase">Trades de cette journée</p>
        {dayTrades.length === 0 ? (
          <p className="mt-3 text-sm text-[#C9B8A5]">Aucun trade dans le journal pour cette date.</p>
        ) : (
          <div className="mt-3">
            {dayTrades.map((trade) => (
              <div key={trade.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-[#E6D6C3]/10 py-3 text-sm">
                <span className="w-12 text-[#C9B8A5]">{trade.time.slice(0, 5)}</span>
                <span className="font-medium">{trade.ticker}</span>
                <span className="text-[#C9B8A5]">{trade.direction}</span>
                <span className="text-[#C9B8A5]">{trade.mode === "live" ? "Réel" : "Backtest"}</span>
                <span className={trade.r > 0 ? "tone-gain" : trade.r < 0 ? "tone-loss" : "text-[#E6D6C3]"}>{rValue(trade.r, 1)}</span>
                <Link href={`/portail/journal?trade=${trade.id}`} className="text-[11px] tracking-[0.14em] text-[#E0742D] uppercase">
                  Détail
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 border-t border-[#E0742D]/45 pt-8">
        <p className="text-[10px] tracking-[0.2em] text-[#C9B8A5] uppercase">Décision du jour</p>
        <p className={`readout mt-3 text-5xl sm:text-6xl ${verdict.tone}`}>{verdict.label}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">{verdict.detail}</p>
      </div>

      <Block index="01" title="État">
        <p className="max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
          Sommeil, stress et humeur décident du risque avant le prix. L'état retenu est la note la plus basse. Sous{" "}
          {formatCount(settings.stateFloor)}/5, pas de trade, ou un risque à {formatCount(settings.reduction)} %.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <Scale
            label="Sommeil"
            low="Épuisé"
            high="Reposé"
            value={day.sleep}
            onChange={(sleep) => patch({ sleep })}
            locked={locked}
          />
          <Scale
            label="Stress"
            low="Saturé"
            high="Calme"
            value={day.stress}
            onChange={(stress) => patch({ stress })}
            locked={locked}
          />
          <Scale
            label="Humeur"
            low="Basse"
            high="Stable"
            value={day.mood}
            onChange={(mood) => patch({ mood })}
            locked={locked}
          />
        </div>
        <div className="mt-10 flex flex-wrap items-end gap-x-14 gap-y-8 pb-32">
          <div>
            <p className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">État pré-séance</p>
            <p className={`readout mt-5 text-4xl ${etat == null ? "text-[#C9B8A5]" : etat < settings.stateFloor ? "tone-loss" : etat === settings.stateFloor ? "tone-caution" : "tone-gain"}`}>
              {etat == null ? "—" : `${etat}/5`}
            </p>
          </div>
          <div>
            <p className="text-sm text-[#E6D6C3]">Suis-je en état de trader aujourd'hui ?</p>
            <div className="mt-5">
              <Choice
                value={day.ready}
                locked={locked}
                options={[
                  { value: "oui", label: "Oui" },
                  { value: "non", label: "Non" },
                ]}
                onChange={(ready) => patch({ ready })}
              />
            </div>
          </div>
        </div>
      </Block>

      <Block index="02" title="Risque du jour" className="pb-32">
        <p className="max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
          Le montant vient de Risque. La semaine, les 20 derniers trades et le drawdown viennent du journal réel.
        </p>
        <div className="mt-8 space-y-10">
          <Question label="Risque autorisé">
            <Choice
              value={day.riskChoice}
              locked={locked}
              options={[
                { value: "plein", label: amount(settings.risk) },
                { value: "reduit", label: amount(reducedRisk) },
                { value: "aucun", label: "Aucun trade" },
              ]}
              onChange={(riskChoice) => patch({ riskChoice })}
            />
          </Question>
          <div className="border-t border-[#E6D6C3]/10 pt-8">
            <p className="text-sm text-[#E6D6C3]">Résultats de la semaine en RR</p>
            <p className={`readout mt-4 text-4xl ${weekR > 0 ? "tone-gain" : weekR < 0 ? "tone-loss" : "text-[#E6D6C3]"}`}>{rValue(weekR, 1)}</p>
            <p className="mt-3 max-w-2xl text-sm text-[#C9B8A5]">
              {weekTrades.length
                ? `${weekTrades.length} trade${weekTrades.length > 1 ? "s" : ""} réel${weekTrades.length > 1 ? "s" : ""} cette semaine. Limite de perte ${rLabel(settings.weeklyLoss)}.`
                : `Aucun trade réel cette semaine. Limite de perte ${rLabel(settings.weeklyLoss)}.`}
            </p>
          </div>
          <div className="border-t border-[#E6D6C3]/10 pt-8">
            <p className="text-sm text-[#E6D6C3]">20 derniers trades réels</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Ratio label="Risque" breaches={review.riskBreaches} known={review.count} />
              <Ratio label="Émotions" breaches={review.emotionBreaches} known={review.emotions} />
              <Ratio label="Erreurs" breaches={review.errorBreaches} known={review.errors} />
            </div>
            <p className={`mt-4 max-w-2xl text-sm leading-relaxed ${review.caution ? "tone-caution" : "text-[#C9B8A5]"}`}>{review.conclusion}</p>
          </div>
          <div className="border-t border-[#E6D6C3]/10 pt-8">
            <p className="text-sm text-[#E6D6C3]">Drawdown depuis le sommet</p>
            <p className={`readout mt-4 text-4xl ${drawdown >= settings.drawdown ? "tone-loss" : drawdown > 0 ? "tone-caution" : "tone-gain"}`}>
              {rValue(drawdown, 1).replace("+", "")}
            </p>
            <p className="mt-3 max-w-2xl text-sm text-[#C9B8A5]">
              {drawdown >= settings.drawdown
                ? `Le journal réel a atteint la limite de ${rLabel(settings.drawdown)}. Retour en simulation.`
                : `Le journal réel est encore sous la limite de ${rLabel(settings.drawdown)}.`}
            </p>
          </div>
        </div>
      </Block>

      <Block index="03" title="Nouvelles">
        <p className="max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
          Aucune entrée dans les cinq minutes d'une nouvelle à fort impact. La séance utile va de 9h30 à 11h30.
        </p>
        <div className="mt-6 flex flex-wrap items-end gap-3">
          <label>
            <span className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">Heure</span>
            <input type="time" value={draftTime} disabled={locked} onChange={(event) => setDraftTime(event.target.value)} className={fieldClass} />
          </label>
          <label className="min-w-64 flex-1">
            <span className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">Événement</span>
            <input
              value={draftEvent}
              disabled={locked}
              onChange={(event) => setDraftEvent(event.target.value)}
              placeholder="CPI, FOMC, chômage…"
              className={fieldClass}
            />
          </label>
          <label>
            <span className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">Impact</span>
            <select value={draftImpact} disabled={locked} onChange={(event) => setDraftImpact(event.target.value as Impact)} className={fieldClass}>
              <option>Faible</option>
              <option>Moyen</option>
              <option>Élevé</option>
            </select>
          </label>
          <button type="button" onClick={addNews} disabled={locked} className="rounded-full bg-[#E0742D] px-4 py-2 text-sm font-medium text-[#161A22] disabled:opacity-40">
            Ajouter
          </button>
        </div>
        <div className="mt-6">
          {day.news.length === 0 ? (
            <p className="border-t border-[#E6D6C3]/10 py-4 text-sm text-[#C9B8A5]">Aucune nouvelle saisie.</p>
          ) : (
            day.news
              .slice()
              .sort((a, b) => a.time.localeCompare(b.time))
              .map((item) => (
                <div key={item.id} className="flex flex-wrap items-center gap-4 border-t border-[#E6D6C3]/10 py-3">
                  <p className="w-16 text-sm">{item.time.slice(0, 5)}</p>
                  <p className="min-w-40 flex-1 text-sm">{item.event}</p>
                  <p className={`text-sm ${item.impact === "Élevé" ? "tone-loss" : item.impact === "Moyen" ? "tone-caution" : "text-[#C9B8A5]"}`}>
                    {item.impact}
                    {item.impact === "Élevé" && duringSession(item.time) ? " · dans la séance" : ""}
                  </p>
                  <button type="button" onClick={() => removeNews(item.id)} disabled={locked} className="text-sm text-[#C9B8A5] hover:text-[#E6D6C3] disabled:opacity-40">
                    Retirer
                  </button>
                </div>
              ))
          )}
        </div>
        <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={day.calendarChecked}
            disabled={locked}
            onChange={(event) => patch({ calendarChecked: event.target.checked })}
            className="accent-[#E0742D]"
          />
          J'ai vérifié le calendrier économique de la journée.
        </label>
      </Block>

      <Block index="04" title="Avant la séance" action={beforeSession ? `${beforeDone}/${beforeSession.items.length}` : undefined}>
        <p className="max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
          À cocher avant d'ouvrir un setup. L'état, le risque et le calendrier sont déjà réglés plus haut.
        </p>
        <div className="mt-6">
          {(beforeSession?.items ?? []).map((item) => (
            <Check
              key={item}
              checked={Boolean(day.routine[item])}
              label={item}
              onChange={(checked) => patch({ routine: { ...day.routine, [item]: checked } })}
              locked={locked}
            />
          ))}
        </div>
      </Block>

      <Block index="05" title="Checklist d'entrée">
        <p className="max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
          La première case est la fenêtre de séance. Ensuite, le setup. Une case manquante et il n'y a pas de trade.
        </p>
        <div className="mt-6 border-t border-[#E0742D]/45 pt-6">
          <p className={`readout text-5xl ${setupTone}`}>{setupLabel}</p>
          <p className="mt-3 max-w-2xl text-sm text-[#C9B8A5]">{setupDetail}</p>
          {verdict.canTrade && missingSetup.length === 0 && !locked ? (
            <button type="button" onClick={() => patch({ setup: {} })} className="mt-4 text-sm text-[#C9B8A5] hover:text-[#E6D6C3]">
              Nouveau setup
            </button>
          ) : null}
        </div>
        <div className="mt-6">
          {setup.map((item, index) => (
            <Check
              key={item.title}
              number={index + 1}
              checked={Boolean(day.setup[item.title])}
              label={item.title}
              detail={item.detail}
              invalid={item.invalid}
              onChange={(checked) => patch({ setup: { ...day.setup, [item.title]: checked } })}
              locked={locked}
            />
          ))}
        </div>
      </Block>

      <Block index="06" title="Après la séance" action={afterSession ? `${afterDone}/${afterSession.items.length}` : undefined}>
        <p className="max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
          Une fois la séance fermée : le journal, la capture, la leçon, puis la plateforme se ferme.
        </p>
        <div className="mt-6">
          {(afterSession?.items ?? []).map((item) => (
            <Check
              key={item}
              checked={Boolean(day.routine[item])}
              label={item}
              onChange={(checked) => patch({ routine: { ...day.routine, [item]: checked } })}
              locked={locked}
            />
          ))}
        </div>
      </Block>
    </div>
  );
}

function Ratio({ label, breaches, known }: { label: string; breaches: number; known: number }) {
  const tone = known === 0 ? "text-[#C9B8A5]" : breaches === 0 ? "tone-gain" : "tone-caution";
  return (
    <div>
      <p className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">{label}</p>
      <p className={`readout mt-2 text-3xl ${tone}`}>{known === 0 ? "n/d" : `${known - breaches}/${known}`}</p>
    </div>
  );
}

function Block({
  index,
  title,
  action,
  className = "",
  children,
}: {
  index: string;
  title: string;
  action?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`relative pt-14 ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#E0742D]/55" />
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="flex items-baseline gap-4 text-[11px] tracking-[0.24em] text-[#E0742D] uppercase">
          <span className="readout text-4xl text-[#E0742D]">{index}</span>
          {title}
        </h2>
        {action ? <p className="text-sm text-[#C9B8A5]">{action}</p> : null}
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Question({ label, hint, plain, children }: { label: string; hint?: string; plain?: boolean; children: React.ReactNode }) {
  return (
    <div className={plain ? "" : "border-t border-[#E6D6C3]/10 pt-5"}>
      <p className="text-sm text-[#E6D6C3]">{label}</p>
      {hint ? <p className="mt-1 text-sm text-[#C9B8A5]">{hint}</p> : null}
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Choice<T extends string>({
  value,
  options,
  locked,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  locked?: boolean;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          disabled={locked}
          onClick={() => onChange(option.value)}
          className={`rounded-full px-4 py-2 text-sm disabled:cursor-default ${
            value === option.value ? "bg-[#E0742D] font-medium text-[#161A22]" : "border border-[#E6D6C3]/25 text-[#E6D6C3]"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function Scale({
  label,
  low,
  high,
  value,
  locked,
  onChange,
}: {
  label: string;
  low: string;
  high: string;
  value: number;
  locked?: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">{label}</p>
      <div className="mt-3 flex gap-2">
        {[1, 2, 3, 4, 5].map((score) => (
          <button
            key={score}
            type="button"
            disabled={locked}
            onClick={() => onChange(score)}
            className={`readout h-11 w-11 rounded-full text-lg disabled:cursor-default ${
              value === score ? "bg-[#E0742D] text-[#161A22]" : "border border-[#E6D6C3]/25 text-[#E6D6C3]"
            }`}
            aria-label={`${label} ${score} sur 5`}
          >
            {score}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-[#C9B8A5]">
        {low} → {high}
      </p>
    </div>
  );
}

function Check({
  number,
  checked,
  label,
  detail,
  invalid,
  locked,
  onChange,
}: {
  number?: number;
  checked: boolean;
  label: string;
  detail?: string;
  invalid?: string;
  locked?: boolean;
  onChange: (checked: boolean) => void;
}) {
  const clause = invalid ? `Invalide si ${invalid.charAt(0).toLowerCase()}${invalid.slice(1)}` : "";
  return (
    <label className={`flex gap-3 border-t border-[#E6D6C3]/10 py-3 ${locked ? "" : "cursor-pointer"}`}>
      {number != null ? <span className="mt-0.5 w-6 text-sm text-[#E0742D]">{number}</span> : null}
      <input type="checkbox" checked={checked} disabled={locked} onChange={(event) => onChange(event.target.checked)} className="mt-1 accent-[#E0742D]" />
      <span>
        <span className={`block text-sm ${checked ? "tone-gain" : "text-[#E6D6C3]"}`}>{label}</span>
        {detail ? <span className="mt-1 block text-sm leading-relaxed text-[#C9B8A5]">{detail}</span> : null}
        {invalid ? <span className="mt-1 block text-sm leading-relaxed text-[#C9B8A5]">{clause}</span> : null}
      </span>
    </label>
  );
}
