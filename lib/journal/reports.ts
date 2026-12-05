import type { Trade } from "@/lib/journal/types";
import { MONTHS, RULES, sortTrades, summarize } from "@/lib/journal/stats";

export type ReportKind = "week" | "month";

export type ReportPeriod = {
  id: string;
  label: string;
  start: string;
  end: string;
};

export type PeriodSlice = ReturnType<typeof summarize> & {
  id: string;
  label: string;
  hint: string;
};

const WEEKDAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

export function listPeriods(trades: Trade[], kind: ReportKind): ReportPeriod[] {
  const periods = new Map<string, ReportPeriod>();
  for (const trade of trades) {
    const period = kind === "week" ? weekPeriod(trade.date) : monthPeriod(trade.date);
    periods.set(period.id, period);
  }
  return [...periods.values()].sort((a, b) => a.start.localeCompare(b.start));
}

export function periodTrades(trades: Trade[], period: ReportPeriod) {
  return sortTrades(trades.filter((trade) => trade.date >= period.start && trade.date <= period.end));
}

export function periodSlices(kind: ReportKind, period: ReportPeriod, trades: Trade[]): PeriodSlice[] {
  if (kind === "week") {
    return Array.from({ length: 5 }, (_, index) => {
      const date = shift(period.start, index);
      const day = trades.filter((trade) => trade.date === date);
      return {
        id: date,
        label: WEEKDAYS[new Date(`${date}T12:00:00`).getDay()] ?? "",
        hint: dayLabel(date),
        ...summarize(day),
      };
    });
  }

  const slices: PeriodSlice[] = [];
  let cursor = weekStart(period.start);
  while (cursor <= period.end) {
    const sunday = shift(cursor, 6);
    const week = trades.filter((trade) => trade.date >= cursor && trade.date <= sunday);
    const days = new Set(week.map((trade) => trade.date)).size;
    slices.push({
      id: cursor,
      label: rangeLabel(cursor, shift(cursor, 4)),
      hint: week.length ? `${days} ${days === 1 ? "séance" : "séances"}` : "Aucune séance",
      ...summarize(week),
    });
    cursor = shift(cursor, 7);
  }
  return slices;
}

export function tradeRead(trade: Trade) {
  const time = trade.time.slice(0, 5);
  const checklist = Boolean(trade.smt || trade.ifvg || trade.rsi);
  const setupOk = trade.smt === "Oui" && trade.ifvg === "Oui" && trade.rsi === "Oui";
  const strategy = [
    time >= RULES.sessionStart && time <= RULES.sessionEnd ? "" : "Hors session",
    String(trade.news ?? "").trim() ? "News" : "",
    trade.plannedRr > 0 && trade.plannedRr < RULES.minRr ? "RR" : "",
    checklist && !setupOk ? "Setup" : "",
  ].filter(Boolean);
  const risk = [
    trade.lossesBefore >= RULES.maxLossesPerDay ? "Après 2 pertes" : "",
    trade.tradeOfDay > RULES.maxTradesPerDay ? "Hors limite" : "",
    trade.riskLogged && trade.risk > RULES.risk ? "> 1R" : "",
  ].filter(Boolean);
  return {
    strategy: strategy[0] ?? "OK",
    strategyOk: strategy.length === 0,
    risk: risk[0] ?? "OK",
    riskOk: risk.length === 0,
    inSession: time >= RULES.sessionStart && time <= RULES.sessionEnd,
  };
}

function weekPeriod(iso: string): ReportPeriod {
  const start = weekStart(iso);
  const end = shift(start, 6);
  return { id: start, label: rangeLabel(start, shift(start, 4)), start, end };
}

function monthPeriod(iso: string): ReportPeriod {
  const date = new Date(`${iso}T12:00:00`);
  const year = date.getFullYear();
  const month = date.getMonth();
  const last = new Date(year, month + 1, 0).getDate();
  const start = `${year}-${pad(month + 1)}-01`;
  return {
    id: start.slice(0, 7),
    label: `${MONTHS[month] ?? ""} ${year}`,
    start,
    end: `${year}-${pad(month + 1)}-${pad(last)}`,
  };
}

function weekStart(iso: string) {
  const day = new Date(`${iso}T12:00:00`).getDay();
  return shift(iso, day === 0 ? -6 : 1 - day);
}

function shift(iso: string, days: number) {
  const date = new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function rangeLabel(start: string, end: string) {
  const a = new Date(`${start}T12:00:00`);
  const b = new Date(`${end}T12:00:00`);
  const monthA = (MONTHS[a.getMonth()] ?? "").toLowerCase();
  const monthB = (MONTHS[b.getMonth()] ?? "").toLowerCase();
  if (a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()) {
    return `${a.getDate()} – ${b.getDate()} ${monthB} ${b.getFullYear()}`;
  }
  if (a.getFullYear() === b.getFullYear()) {
    return `${a.getDate()} ${monthA} – ${b.getDate()} ${monthB} ${b.getFullYear()}`;
  }
  return `${a.getDate()} ${monthA} ${a.getFullYear()} – ${b.getDate()} ${monthB} ${b.getFullYear()}`;
}

function dayLabel(iso: string) {
  const date = new Date(`${iso}T12:00:00`);
  return `${date.getDate()} ${(MONTHS[date.getMonth()] ?? "").toLowerCase()}`;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}
