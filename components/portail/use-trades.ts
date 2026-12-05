"use client";

import { useEffect, useState } from "react";
import { seedTrades } from "@/lib/journal/seed";
import { MONTHS, RULES, sortTrades } from "@/lib/journal/stats";
import type { Direction, JournalMode, Outcome, Trade, YesNo } from "@/lib/journal/types";

const STORAGE_KEY = "orchestra-journal-book";
const WEEKDAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

export type TradeDraft = {
  date: string;
  time: string;
  ticker: string;
  direction: Direction;
  outcome: Outcome;
  r: number;
  slTicks: number;
  tpTicks: number;
  mode: JournalMode;
  news: string;
  detail: string;
  smt: YesNo;
  ifvg: YesNo;
  rsi: YesNo;
  risk: number;
  emotion: string;
  error: string;
  discipline: string;
};

type Book = {
  added: Trade[];
  overrides: Record<string, Trade>;
  hidden: number[];
};

const emptyBook: Book = { added: [], overrides: {}, hidden: [] };

function yesNo(value: unknown): YesNo {
  return value === "Oui" || value === "Non" ? value : "";
}

function normalize(raw: Partial<Trade> & { news?: string | boolean }): Trade {
  const news =
    typeof raw.news === "boolean" ? (raw.news ? "Oui" : "") : String(raw.news ?? "");
  return {
    id: raw.id ?? Date.now(),
    date: raw.date ?? "",
    time: raw.time ?? "",
    month: raw.month ?? "",
    weekday: raw.weekday ?? "",
    year: raw.year ?? 0,
    ticker: raw.ticker ?? "",
    outcome: raw.outcome ?? "BE",
    direction: raw.direction ?? "Long",
    r: Number(raw.r) || 0,
    pnl: Number(raw.pnl) || 0,
    slTicks: Number(raw.slTicks) || 0,
    tpTicks: Number(raw.tpTicks) || 0,
    plannedRr: Number(raw.plannedRr) || 0,
    tradeOfDay: raw.tradeOfDay ?? 0,
    lossesBefore: raw.lossesBefore ?? 0,
    news,
    mode: raw.mode === "live" ? "live" : "backtest",
    detail: raw.detail ?? "",
    emotion: raw.emotion ?? "",
    error: raw.error ?? "",
    smt: yesNo(raw.smt),
    ifvg: yesNo(raw.ifvg),
    rsi: yesNo(raw.rsi),
    risk: Number(raw.risk) > 0 ? Number(raw.risk) : RULES.risk,
    riskLogged: Boolean(raw.riskLogged),
    discipline: raw.discipline == null || Number.isNaN(Number(raw.discipline)) ? null : Number(raw.discipline),
  };
}

function annotate(trades: Trade[]) {
  const dayCount = new Map<string, number>();
  const dayLosses = new Map<string, number>();
  const stamped = new Map<number, Trade>();
  const journalOrder = [...trades].sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
  for (const trade of journalOrder) {
    const tradeOfDay = (dayCount.get(trade.date) ?? 0) + 1;
    dayCount.set(trade.date, tradeOfDay);
    const lossesBefore = dayLosses.get(trade.date) ?? 0;
    if (trade.outcome === "LOSS") dayLosses.set(trade.date, lossesBefore + 1);
    const plannedRr = trade.slTicks > 0 ? trade.tpTicks / trade.slTicks : trade.plannedRr;
    const risk = trade.risk > 0 ? trade.risk : RULES.risk;
    stamped.set(trade.id, {
      ...trade,
      tradeOfDay,
      lossesBefore,
      plannedRr,
      risk,
      pnl: trade.r * risk,
    });
  }
  return sortTrades([...stamped.values()]);
}

function readBook(raw: string | null): Book {
  if (!raw) return emptyBook;
  try {
    const parsed = JSON.parse(raw) as Book | Trade[];
    if (Array.isArray(parsed)) return { added: parsed.map((trade) => normalize(trade)), overrides: {}, hidden: [] };
    return {
      added: Array.isArray(parsed.added) ? parsed.added.map((trade) => normalize(trade)) : [],
      overrides: Object.fromEntries(
        Object.entries(parsed.overrides ?? {}).map(([id, trade]) => [id, normalize(trade)]),
      ),
      hidden: Array.isArray(parsed.hidden) ? parsed.hidden : [],
    };
  } catch {
    return emptyBook;
  }
}

export function todayStamp() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export const emptyDraft = (): TradeDraft => ({
  date: todayStamp(),
  time: "09:45",
  ticker: "MNQ",
  direction: "Long",
  outcome: "WIN",
  r: 2,
  slTicks: 0,
  tpTicks: 0,
  mode: "live",
  news: "",
  detail: "",
  smt: "",
  ifvg: "",
  rsi: "",
  risk: RULES.risk,
  emotion: "",
  error: "",
  discipline: "",
});

export function draftFromTrade(trade: Trade): TradeDraft {
  return {
    date: trade.date,
    time: trade.time,
    ticker: trade.ticker,
    direction: trade.direction,
    outcome: trade.outcome,
    r: trade.r,
    slTicks: trade.slTicks,
    tpTicks: trade.tpTicks,
    mode: trade.mode,
    news: trade.news,
    detail: trade.detail,
    smt: trade.smt,
    ifvg: trade.ifvg,
    rsi: trade.rsi,
    risk: trade.risk,
    emotion: trade.emotion,
    error: trade.error,
    discipline: trade.discipline == null ? "" : String(trade.discipline),
  };
}

function toTrade(draft: TradeDraft, id: number): Trade {
  const date = new Date(`${draft.date}T12:00:00`);
  const discipline = draft.discipline.trim() === "" ? null : Number(draft.discipline);
  return normalize({
    id,
    date: draft.date,
    time: draft.time,
    month: MONTHS[date.getMonth()] ?? "",
    weekday: WEEKDAYS[date.getDay()] ?? "",
    year: date.getFullYear(),
    ticker: draft.ticker.trim().toUpperCase(),
    direction: draft.direction,
    outcome: draft.outcome,
    r: draft.r,
    slTicks: draft.slTicks,
    tpTicks: draft.tpTicks,
    plannedRr: draft.slTicks > 0 ? draft.tpTicks / draft.slTicks : 0,
    mode: draft.mode,
    news: draft.news.trim(),
    detail: draft.detail.trim(),
    smt: draft.smt,
    ifvg: draft.ifvg,
    rsi: draft.rsi,
    risk: draft.risk,
    riskLogged: true,
    emotion: draft.emotion,
    error: draft.error,
    discipline: discipline != null && !Number.isNaN(discipline) ? discipline : null,
  });
}

export function useTrades() {
  const [book, setBook] = useState<Book>(emptyBook);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const next = readBook(window.localStorage.getItem(STORAGE_KEY));
    setBook(next);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
  }, [book, ready]);

  const hidden = new Set(book.hidden);
  const trades = annotate([
    ...seedTrades
      .filter((trade) => !hidden.has(trade.id))
      .map((trade) => book.overrides[String(trade.id)] ?? normalize(trade)),
    ...book.added,
  ]);

  function addTrade(draft: TradeDraft) {
    const id = Date.now();
    setBook((current) => ({ ...current, added: [...current.added, toTrade(draft, id)] }));
    return id;
  }

  function updateTrade(id: number, draft: TradeDraft) {
    const next = toTrade(draft, id);
    setBook((current) => {
      if (current.added.some((trade) => trade.id === id)) {
        return { ...current, added: current.added.map((trade) => (trade.id === id ? next : trade)) };
      }
      return { ...current, overrides: { ...current.overrides, [String(id)]: next } };
    });
  }

  function removeTrade(id: number) {
    setBook((current) => {
      if (current.added.some((trade) => trade.id === id)) {
        return { ...current, added: current.added.filter((trade) => trade.id !== id) };
      }
      const overrides = { ...current.overrides };
      delete overrides[String(id)];
      return { ...current, overrides, hidden: [...current.hidden, id] };
    });
  }

  function restoreHidden() {
    setBook((current) => ({ ...current, hidden: [] }));
  }

  return { trades, addTrade, updateTrade, removeTrade, hiddenCount: book.hidden.length, restoreHidden };
}
