export type Outcome = "WIN" | "LOSS" | "BE";
export type Direction = "Long" | "Short";
export type JournalMode = "backtest" | "live";
export type YesNo = "" | "Oui" | "Non";

export type Trade = {
  id: number;
  date: string;
  time: string;
  month: string;
  weekday: string;
  year: number;
  ticker: string;
  outcome: Outcome;
  direction: Direction;
  r: number;
  pnl: number;
  slTicks: number;
  tpTicks: number;
  plannedRr: number;
  tradeOfDay: number;
  lossesBefore: number;
  news: string;
  mode: JournalMode;
  detail: string;
  emotion: string;
  error: string;
  smt: YesNo;
  ifvg: YesNo;
  rsi: YesNo;
  risk: number;
  riskLogged: boolean;
  discipline: number | null;
};

export type StrategySection = {
  title: string;
  body: string[];
};

export type ScalingTier = {
  month: number;
  start: string;
  drawdownPct: string;
  drawdown: string;
  monthlyR: string;
  end: string;
  account: string;
  accountDrawdown: string;
  losses: string;
  risk: string;
  winsNeeded: string;
  monthlyProfit: string;
};
