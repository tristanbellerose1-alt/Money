import type { Trade } from "@/lib/journal/types";

export const RULES = {
  risk: 100,
  minRr: 1.3,
  maxTradesPerDay: 3,
  maxLossesPerDay: 2,
  sessionStart: "09:30",
  sessionEnd: "11:30",
  maxDrawdown: 6,
};

export const WEEKDAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"] as const;
export const ANALYSIS_DAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"] as const;
export const EMOTIONS = [
  "Calme",
  "Confiant",
  "FOMO",
  "Revenge",
  "Peur",
  "Euphorie",
  "Frustration",
  "Impatience",
  "Fatigue",
] as const;
export const ERRORS = [
  "Aucune",
  "Entrée hâtive",
  "Setup incomplet",
  "SL déplacé",
  "TP coupé tôt",
  "Taille excessive",
  "Overtrading",
  "Hors session",
  "Pendant news",
  "Revenge trade",
] as const;
export const MONTHS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
] as const;

export function sortTrades(trades: Trade[]) {
  return [...trades].sort((a, b) => {
    const stamp = `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`);
    return stamp || a.id - b.id;
  });
}

export function summarize(trades: Trade[]) {
  const wins = trades.filter((trade) => trade.outcome === "WIN");
  const losses = trades.filter((trade) => trade.outcome === "LOSS");
  const grossWin = wins.reduce((sum, trade) => sum + trade.r, 0);
  const grossLoss = Math.abs(losses.reduce((sum, trade) => sum + trade.r, 0));
  const rrTotal = trades.reduce((sum, trade) => sum + trade.r, 0);
  const pnl = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const count = trades.length;
  return {
    count,
    wins: wins.length,
    losses: losses.length,
    rrTotal,
    pnl,
    winRate: count ? wins.length / count : 0,
    avgWin: wins.length ? grossWin / wins.length : 0,
    profitFactor: grossLoss ? grossWin / grossLoss : 0,
    expectancy: count ? rrTotal / count : 0,
  };
}

export function equityCurve(trades: Trade[]) {
  let cumulative = 0;
  let peak = 0;
  let maxDrawdown = 0;
  let drawdownSum = 0;
  const points = sortTrades(trades).map((trade) => {
    cumulative += trade.r;
    peak = Math.max(peak, cumulative);
    const drawdown = peak - cumulative;
    maxDrawdown = Math.max(maxDrawdown, drawdown);
    drawdownSum += drawdown;
    return { trade, cumulative };
  });
  return { points, maxDrawdown, avgDrawdown: points.length ? drawdownSum / points.length : 0 };
}

export function sessionStats(trades: Trade[]) {
  const ordered = sortTrades(trades);
  const byDay = new Map<string, number>();
  let bestWin = 0;
  let bestLoss = 0;
  let run = 0;
  let kind: "WIN" | "LOSS" | null = null;
  let current = 0;
  let currentKind: "WIN" | "LOSS" | null = null;
  for (const trade of ordered) {
    byDay.set(trade.date, (byDay.get(trade.date) ?? 0) + trade.r);
    if (trade.outcome === "BE") {
      run = 0;
      kind = null;
      current = 0;
      currentKind = null;
      continue;
    }
    if (trade.outcome === kind) run += 1;
    else {
      kind = trade.outcome;
      run = 1;
    }
    if (kind === "WIN") bestWin = Math.max(bestWin, run);
    else bestLoss = Math.max(bestLoss, run);
    current = run;
    currentKind = kind;
  }
  const days = [...byDay.values()];
  const winDays = days.filter((value) => value > 0).length;
  let running = 0;
  const series = [...byDay.entries()].map(([date, value]) => {
    running += value;
    return { date, value, cumulative: running };
  });
  const losses = ordered.filter((trade) => trade.outcome === "LOSS");
  const grossLoss = Math.abs(losses.reduce((sum, trade) => sum + trade.r, 0));
  return {
    dayCount: days.length,
    winDays,
    lossDays: days.filter((value) => value < 0).length,
    dayWinRate: days.length ? winDays / days.length : 0,
    bestWin,
    bestLoss,
    current,
    currentKind,
    avgLoss: losses.length ? grossLoss / losses.length : 0,
    series,
  };
}

export type ScoreDetail = { label: string; value: string };
export type ScorePanel = {
  id: string;
  label: string;
  caption: string;
  value: string;
  score: number | null;
  details?: ScoreDetail[];
};

function mean(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / (values.length || 1);
}

function scoreText(value: number | null) {
  return value == null ? "n/d" : String(Math.round(value * 100));
}

export function tradingScore(trades: Trade[], consistencyOf?: Array<{ count: number; rrTotal: number }>) {
  const stats = summarize(trades);
  const compliance = planCompliance(trades);
  const { maxDrawdown } = equityCurve(trades);
  const active = (consistencyOf ?? groupByMonth(trades)).filter((bucket) => bucket.count > 0);
  const consistency = active.length ? active.filter((bucket) => bucket.rrTotal > 0).length / active.length : 0;
  const recovery = maxDrawdown > 0 ? stats.rrTotal / maxDrawdown : null;
  const cap = (value: number, target: number) => Math.min(1, Math.max(0, value / target));
  const count = trades.length || 1;

  const strategyParts = [compliance.rrOkRate, compliance.inSessionRate, 1 - compliance.newsCount / count];
  if (compliance.validRate != null) strategyParts.push(compliance.validRate);
  const strategy = mean(strategyParts);

  const riskParts = [
    1 - compliance.tradesBeyondLimit / count,
    1 - compliance.tradesAfterLossLimit / count,
    maxDrawdown <= RULES.maxDrawdown ? 1 : RULES.maxDrawdown / maxDrawdown,
  ];
  if (compliance.riskOkRateAmongLogged != null) riskParts.push(compliance.riskOkRateAmongLogged);
  const risk = mean(riskParts);

  const errorLogged = trades.filter((trade) => trade.error).length;
  const errors = errorLogged ? 1 - compliance.errorCount / errorLogged : null;

  const performanceDetails: ScoreDetail[] = [
    { label: "Win rate", value: percent(stats.winRate) },
    { label: "RR moyen", value: stats.avgWin.toFixed(2).replace(".", ",") },
    { label: "Constance", value: percent(consistency) },
  ];
  const performance = mean([cap(stats.winRate, 0.7), cap(stats.avgWin, 2), cap(consistency, 0.8)]);

  const panels: ScorePanel[] = [
    {
      id: "strategie",
      label: "Stratégie",
      caption: "Respect du plan",
      value: scoreText(strategy),
      score: strategy,
    },
    {
      id: "risque",
      label: "Risque",
      caption: "Respect du risque",
      value: scoreText(risk),
      score: risk,
    },
    {
      id: "emotions",
      label: "Émotions",
      caption: compliance.calmRate == null ? "Non documenté" : "Impact émotionnel",
      value: scoreText(compliance.calmRate),
      score: compliance.calmRate,
    },
    {
      id: "erreurs",
      label: "Erreurs",
      caption: "Sans erreur",
      value: scoreText(errors),
      score: errors,
    },
    {
      id: "performance",
      label: "Performance",
      caption: "Win rate, RR moyen, constance",
      value: scoreText(performance),
      score: performance,
      details: performanceDetails,
    },
  ];
  const known = panels.flatMap((panel) => (panel.score == null ? [] : [panel.score]));

  return {
    panels,
    score: known.length ? mean(known) : 0,
    recovery,
    consistency,
    maxDrawdown,
  };
}

export function groupByWeekday(trades: Trade[]) {
  return WEEKDAYS.map((weekday) => {
    const rows = trades.filter((trade) => trade.weekday === weekday);
    const stats = summarize(rows);
    return { weekday, ...stats };
  });
}

export function groupByMonth(trades: Trade[]) {
  return MONTHS.map((month) => {
    const rows = trades.filter((trade) => trade.month === month);
    return { month, ...summarize(rows) };
  });
}

function inSession(time: string) {
  return time >= RULES.sessionStart && time <= RULES.sessionEnd;
}

export function planCompliance(trades: Trade[]) {
  const ordered = sortTrades(trades);
  const byDay = new Map<string, Trade[]>();
  for (const trade of ordered) {
    const day = byDay.get(trade.date) ?? [];
    day.push(trade);
    byDay.set(trade.date, day);
  }

  let tradesBeyondLimit = 0;
  let daysBeyondLimit = 0;
  for (const day of byDay.values()) {
    const beyond = day.filter((trade) => trade.tradeOfDay > RULES.maxTradesPerDay).length;
    if (beyond > 0) daysBeyondLimit += 1;
    tradesBeyondLimit += beyond;
  }
  const tradesAfterLossLimit = ordered.filter((trade) => trade.lossesBefore >= RULES.maxLossesPerDay).length;

  const count = trades.length;
  const inSessionCount = trades.filter((trade) => inSession(trade.time)).length;
  const newsCount = trades.filter((trade) => String(trade.news ?? "").trim()).length;
  const checklist = trades.filter((trade) => trade.smt && trade.ifvg && trade.rsi);
  const validSetups = checklist.filter((trade) => trade.smt === "Oui" && trade.ifvg === "Oui" && trade.rsi === "Oui");
  const invalidSetups = checklist.filter((trade) => !(trade.smt === "Oui" && trade.ifvg === "Oui" && trade.rsi === "Oui"));
  const riskLogged = trades.filter((trade) => trade.riskLogged);
  const riskOk = riskLogged.filter((trade) => trade.risk <= RULES.risk);
  const withEmotion = trades.filter((trade) => trade.emotion);
  const calm = withEmotion.filter((trade) => trade.emotion === "Calme" || trade.emotion === "Confiant");
  const withError = trades.filter((trade) => trade.error && trade.error !== "Aucune");
  const discipline = trades.filter((trade) => trade.discipline != null);
  const rate = (rows: Trade[], total = count) => (total ? rows.length / total : 0);
  const rrOk = trades.filter((trade) => trade.plannedRr >= RULES.minRr).length;
  const { maxDrawdown } = equityCurve(trades);
  const planned = trades.filter((trade) => trade.plannedRr > 0);
  const avgPlanned =
    planned.reduce((sum, trade) => sum + trade.plannedRr, 0) / (planned.length || 1);

  return {
    count,
    inSessionRate: count ? inSessionCount / count : 0,
    newsCount,
    rrOkRate: count ? rrOk / count : 0,
    tradesBeyondLimit,
    daysBeyondLimit,
    tradesAfterLossLimit,
    maxDrawdown,
    avgPlanned,
    checklistRate: rate(checklist),
    validRate: checklist.length ? validSetups.length / checklist.length : null,
    invalidRate: checklist.length ? invalidSetups.length / checklist.length : null,
    invalidR: invalidSetups.reduce((sum, trade) => sum + trade.r, 0),
    smtRate: rate(trades.filter((trade) => trade.smt === "Oui"), checklist.length),
    ifvgRate: rate(trades.filter((trade) => trade.ifvg === "Oui"), checklist.length),
    rsiRate: rate(trades.filter((trade) => trade.rsi === "Oui"), checklist.length),
    riskLoggedRate: rate(riskLogged),
    riskOkRateAmongLogged: riskLogged.length ? riskOk.length / riskLogged.length : null,
    avgRisk: riskLogged.length ? riskLogged.reduce((sum, trade) => sum + trade.risk, 0) / riskLogged.length : null,
    maxRisk: riskLogged.length ? Math.max(...riskLogged.map((trade) => trade.risk)) : null,
    emotionRate: rate(withEmotion),
    calmRate: withEmotion.length ? calm.length / withEmotion.length : null,
    calmR: calm.reduce((sum, trade) => sum + trade.r, 0),
    negativeR: withEmotion
      .filter((trade) => trade.emotion !== "Calme" && trade.emotion !== "Confiant")
      .reduce((sum, trade) => sum + trade.r, 0),
    errorCount: withError.length,
    avgDiscipline: discipline.length
      ? discipline.reduce((sum, trade) => sum + (trade.discipline ?? 0), 0) / discipline.length
      : null,
    fomoCount: trades.filter((trade) => trade.emotion === "FOMO").length,
    revengeCount: trades.filter((trade) => trade.emotion === "Revenge").length,
    fearCount: trades.filter((trade) => trade.emotion === "Peur" || trade.emotion === "Impatience").length,
  };
}

export function groupByLabel(trades: Trade[], labels: readonly string[], pick: (trade: Trade) => string) {
  return labels.map((label) => {
    const rows = trades.filter((trade) => pick(trade) === label);
    const stats = summarize(rows);
    const cost = rows.reduce((sum, trade) => sum + (trade.pnl < 0 ? -trade.pnl : 0), 0);
    return { label, ...stats, share: trades.length ? rows.length / trades.length : 0, cost };
  });
}

export function calendarMonth(trades: Trade[], year: number, monthIndex: number) {
  const month = MONTHS[monthIndex];
  const rows = trades.filter((trade) => trade.year === year && trade.month === month);
  const totals = new Map<string, number>();
  for (const trade of rows) {
    totals.set(trade.date, (totals.get(trade.date) ?? 0) + trade.r);
  }
  const first = new Date(Date.UTC(year, monthIndex, 1));
  const days = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const lead = first.getUTCDay();
  const cells: Array<{ day: number; r: number | null } | null> = [
    ...Array.from({ length: lead }, () => null),
  ];
  for (let day = 1; day <= days; day++) {
    const date = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    cells.push({ day, r: totals.has(date) ? totals.get(date)! : null });
  }
  return { month, cells, stats: summarize(rows) };
}

function grouped(value: number) {
  return Math.abs(Math.round(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function fixed(value: number, digits: number) {
  return Math.abs(value).toFixed(digits).replace(".", ",");
}

export function money(value: number) {
  return `${value < 0 ? "−" : ""}${grouped(value)} $`;
}

export function percent(value: number) {
  return `${fixed(value * 100, 1)} %`;
}

export function rValue(value: number, digits = 2) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${fixed(value, digits)} R`;
}
