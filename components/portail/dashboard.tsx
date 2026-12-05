"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Dial, PerformanceChart, PeriodChart } from "@/components/portail/charts";
import { ModeSwitch, type BookFilter } from "@/components/portail/mode-switch";
import { loadTradePhoto } from "@/components/portail/trade-photos";
import { Card } from "@/components/portail/ui";
import { useTrades } from "@/components/portail/use-trades";
import { traderProfile } from "@/lib/journal/seed";
import {
  ANALYSIS_DAYS,
  EMOTIONS,
  ERRORS,
  MONTHS,
  RULES,
  calendarMonth,
  equityCurve,
  groupByLabel,
  money,
  percent,
  planCompliance,
  rValue,
  sessionStats,
  summarize,
  tradingScore,
} from "@/lib/journal/stats";
import type { Trade } from "@/lib/journal/types";

const selectClass = "rounded-full border border-[#E6D6C3]/20 bg-[#10141c] px-3 py-1.5 text-xs text-[#E6D6C3] outline-none";
const MONTH_SHORT = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];

export function Dashboard() {
  const { trades } = useTrades();
  const [mode, setMode] = useState<BookFilter>("backtest");
  const years = [...new Set(trades.map((trade) => trade.year))].sort();
  const [year, setYear] = useState(years.at(-1) ?? 2026);
  const [monthIndex, setMonthIndex] = useState(4);
  const [reportYear, setReportYear] = useState<number | "all">("all");
  const [period, setPeriod] = useState<"day" | "month">("day");
  const [tradeId, setTradeId] = useState<number | null>(null);
  const [calendarDate, setCalendarDate] = useState<string | null>(null);
  const [pillar, setPillar] = useState("strategie");

  const book = useMemo(
    () => trades.filter((trade) => trade.mode === mode),
    [trades, mode],
  );
  const stats = summarize(book);
  const curve = equityCurve(book);
  const sessions = sessionStats(book);
  const score = tradingScore(book);
  const compliance = planCompliance(book);
  const recent = [...book].sort((a, b) => `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`) || b.id - a.id).slice(0, 20);
  const monthTrades = book.filter((trade) => trade.year === year && trade.month === MONTHS[monthIndex]);
  const calendar = calendarMonth(book, year, monthIndex);
  const emotions = groupByLabel(book, EMOTIONS, (trade) => trade.emotion);
  const errors = groupByLabel(book, ERRORS, (trade) => trade.error);
  const dayGroups = ANALYSIS_DAYS.map((weekday) => book.filter((trade) => trade.weekday === weekday));
  const weekdays = ANALYSIS_DAYS.map((weekday, index) => ({ weekday, ...summarize(dayGroups[index]) }));
  const monthlyBook = reportYear === "all" ? book : book.filter((trade) => trade.year === reportYear);
  const monthGroups = MONTHS.map((month) => monthlyBook.filter((trade) => trade.month === month));
  const months = monthGroups.map((rows, index) => ({ month: MONTHS[index], ...summarize(rows) }));
  const monthTotal = summarize(monthlyBook);
  const activeMonths = months.filter((month) => month.count > 0);
  const monthAverage = (pick: (month: (typeof months)[number]) => number) =>
    activeMonths.length ? activeMonths.reduce((sum, month) => sum + pick(month), 0) / activeMonths.length : 0;
  const cushion = stats.rrTotal / 2;
  const weeks = calendarWeeks(calendar.cells);
  const selectedTrade = recent.find((trade) => trade.id === tradeId) ?? null;
  const selectedDay = calendarDate ? monthTrades.filter((trade) => trade.date === calendarDate) : [];
  const recentNarrative = planNarrative(recent, recent.length === 1 ? "Sur ce trade" : `Sur ces ${recent.length} derniers trades`);
  const monthNarrative = planNarrative(monthTrades, `En ${MONTHS[monthIndex].toLowerCase()} ${year}`);

  const instruments = [
    ["Profit factor", decimal(stats.profitFactor, 1), "Cible 4,0", targetTone(stats.profitFactor, 4)],
    ["Win rate", percent(stats.winRate), `${stats.wins} gains · ${stats.losses} pertes`, targetTone(stats.winRate, 0.7)],
    ["RR moyen", decimal(stats.avgWin, 2), "Moyenne des gagnants", targetTone(stats.avgWin, 2)],
    ["Espérance", rValue(stats.expectancy), "R par trade", signedTone(stats.expectancy)],
    ["Trades", String(stats.count), money(stats.pnl), "text-[#E6D6C3]"],
  ] as const;
  const strip = [
    ["P&L net", money(stats.pnl), "R × risque", signedTone(stats.pnl)],
    ["Jours gagnants", percent(sessions.dayWinRate), `${sessions.winDays} / ${sessions.dayCount} jours`, targetTone(sessions.dayWinRate, 0.6)],
    ["Gain / perte", sessions.avgLoss ? `+${decimal(stats.avgWin, 2)} / −${decimal(sessions.avgLoss, 2)}` : `+${decimal(stats.avgWin, 2)}`, sessions.avgLoss ? `Ratio ${decimal(stats.avgWin / sessions.avgLoss, 2)}` : "Aucune perte", "text-[#E6D6C3]"],
    ["Série", streakLabel(sessions.current, sessions.currentKind), `Record ${sessions.bestWin} · ${sessions.bestLoss}`, sessions.currentKind === "LOSS" ? "tone-loss" : sessions.currentKind === "WIN" ? "tone-gain" : "text-[#E6D6C3]"],
    ["Drawdown", rValue(-curve.maxDrawdown, 1), `Moyen ${rValue(-curve.avgDrawdown, 1)}`, curve.maxDrawdown > 0 ? "tone-loss" : "text-[#E6D6C3]"],
    ["Recovery", score.recovery == null ? "—" : decimal(score.recovery, 1), `Régularité ${percent(score.consistency)}`, score.consistency >= 0.8 ? "tone-gain" : "tone-caution"],
  ] as const;

  return (
    <div>
      <section id="synthese" className="pb-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-light tracking-[-0.04em] sm:text-4xl">Tableau de bord</h1>
            <p className="mt-2 text-sm text-[#C9B8A5]">
              {traderProfile.name} · {traderProfile.instruments} · {traderProfile.session}
            </p>
          </div>
          <ModeSwitch mode={mode} onChange={setMode} />
        </div>

        <div className="mt-8 grid items-center gap-6 lg:grid-cols-[15rem_minmax(0,1fr)_17rem]">
          <Dial score={score.score} />
          <div className="min-w-0">
            <p className="text-[11px] tracking-[0.34em] text-[#C9B8A5] uppercase">RR total</p>
            <p className={`readout mt-3 text-6xl sm:text-7xl ${signedTone(stats.rrTotal)}`}>
              {rValue(stats.rrTotal, 0)}
            </p>
            <div className="mt-5 h-px bg-gradient-to-r from-[#E0742D] via-[#E6D6C3]/40 to-transparent" />
            <p className="mt-3 text-sm text-[#C9B8A5]">
              Coussin {rValue(cushion, 1)} · {money(stats.pnl)} · limite de drawdown −6,0 R
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-1">
            {instruments.map(([label, value, hint, tone]) => (
              <div key={label} className="border-t border-[#E6D6C3]/10 pt-2">
                <dt className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">{label}</dt>
                <dd className={`readout mt-1 text-2xl ${tone}`}>{value}</dd>
                <dd className="mt-1 text-[11px] text-[#C9B8A5]">{hint}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 grid grid-cols-2 border-t border-[#E0742D]/45 sm:grid-cols-3 xl:grid-cols-6">
          {strip.map(([label, value, hint, tone]) => (
            <div key={label} className="px-5 py-4 first:pl-0">
              <p className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">{label}</p>
              <p className={`mt-2 text-lg font-light tracking-[-0.03em] tabular-nums ${tone}`}>{value}</p>
              <p className="mt-1 text-[11px] text-[#C9B8A5]">{hint}</p>
            </div>
          ))}
        </div>
      </section>

      <Zone
        id="score"
        index="02"
        title="Trading score"
        className="grid xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        <div className="xl:pr-12">
          <div className="flex items-end justify-between gap-6">
            <p className={`readout text-6xl ${bandTone(score.score)}`}>{Math.round(score.score * 100)}</p>
            <p className="max-w-[14rem] text-right text-xs leading-5 text-[#C9B8A5]">
              Moyenne des piliers documentés.
            </p>
          </div>
          <div className="mt-6 border-t border-[#E6D6C3]/15" role="tablist" aria-label="Piliers du trading score">
            {score.panels.map((panel, index) => {
              const selected = panel.id === pillar;
              return (
                <button
                  key={panel.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPillar(panel.id)}
                  className={`grid w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-[#E6D6C3]/10 py-3.5 text-left ${selected ? "text-[#E6D6C3]" : "text-[#C9B8A5] hover:text-[#E6D6C3]"}`}
                >
                  <span className="text-[11px] tabular-nums" style={selected ? { color: bandHex(panel.score) } : undefined}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm tracking-[0.16em] uppercase">{panel.label}</span>
                    <span className="mt-1 block truncate text-[11px] tracking-normal text-[#C9B8A5] normal-case">{panel.caption}</span>
                    <span className="mt-2 block h-px bg-[#E6D6C3]/10">
                      <span
                        className="block h-px"
                        style={{
                          width: panel.score == null ? "0%" : `${Math.round(panel.score * 100)}%`,
                          opacity: selected ? 1 : 0.55,
                          background: bandHex(panel.score),
                        }}
                      />
                    </span>
                  </span>
                  <span className={`readout text-2xl tabular-nums ${bandTone(panel.score)}`}>{panel.value === "n/d" ? "n/d" : `${panel.value} %`}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-10 xl:mt-0 xl:pl-12" role="tabpanel">
          <PillarDetail
            id={pillar}
            panels={score.panels}
            compliance={compliance}
            stats={stats}
            consistency={score.consistency}
            emotions={emotions}
            errors={errors}
          />
        </div>
      </Zone>

      <Zone id="courbe" index="03" title="RR cumulatif">
        <div>
          <PerformanceChart
            points={sessions.series.map((point) => ({
              label: `${point.date.slice(8)}/${point.date.slice(5, 7)}/${point.date.slice(2, 4)}`,
              value: point.value,
              cumulative: point.cumulative,
            }))}
          />
          <p className="mt-2 text-xs text-[#C9B8A5]">
            Drawdown max <span className={curve.maxDrawdown > 0 ? "tone-loss" : ""}>{rValue(-curve.maxDrawdown, 1)}</span>
            {" · "}drawdown moyen <span className={curve.avgDrawdown > 0 ? "tone-loss" : ""}>{rValue(-curve.avgDrawdown, 1)}</span>
            {" · "}recovery {score.recovery == null ? "—" : decimal(score.recovery, 1)}
            {" · "}coussin <span className={signedTone(cushion)}>{rValue(cushion, 1)}</span>
          </p>
        </div>
      </Zone>

      <Zone
        id="trades"
        index="04"
        title="20 derniers trades"
        className="grid xl:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)]"
      >
        <div className="xl:pr-12">
          {recent.length ? (
            <div className="rail overflow-x-auto pb-4">
              <table className="w-full min-w-[1080px] text-left text-sm">
                <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
                  <tr>
                    {["Date", "Heure", "Mois", "Jour", "Ticker", "Sens", "Résultat", "R", "Stratégie", "Risque", "Émotion", "Erreur"].map((heading) => (
                      <th key={heading} className="pb-2 text-right font-medium first:text-left">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recent.map((trade) => {
                    const mark = tradeMark(trade);
                    const selected = selectedTrade?.id === trade.id;
                    return (
                      <tr
                        key={trade.id}
                        onClick={() => setTradeId(selected ? null : trade.id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setTradeId(selected ? null : trade.id);
                          }
                        }}
                        tabIndex={0}
                        aria-pressed={selected}
                        className={`cursor-pointer border-t border-[#E6D6C3]/10 ${selected ? "bg-[#E0742D]/10" : "hover:bg-[#E6D6C3]/5"}`}
                      >
                        <td className="py-2.5">{formatDate(trade.date)}</td>
                        <td className="py-2.5 text-right tabular-nums text-[#C9B8A5]">{trade.time.slice(0, 5)}</td>
                        <td className="py-2.5 text-right text-[#C9B8A5]">{trade.month}</td>
                        <td className="py-2.5 text-right text-[#C9B8A5]">{trade.weekday}</td>
                        <td className="py-2.5 text-right font-medium">{trade.ticker}</td>
                        <td className="py-2.5 text-right text-[#C9B8A5]">{trade.direction}</td>
                        <td className="py-2.5 text-right">
                          <OutcomePill outcome={trade.outcome} />
                        </td>
                        <td className={`py-2.5 text-right font-medium tabular-nums ${signedTone(trade.r)}`}>
                          {rValue(trade.r, 1)}
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <PlanCell ok={mark.strategyOk} label={mark.strategy} />
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <PlanCell ok={mark.riskOk} label={mark.risk} />
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <LoggedCell value={mark.emotion} ok={mark.emotionOk} />
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <LoggedCell value={mark.error} ok={mark.errorOk} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-[#C9B8A5]">Aucun trade dans ce livre.</p>
          )}
        </div>
        <Card
          accent="#e06b62"
          title={selectedTrade ? formatDate(selectedTrade.date) : "Sommaire"}
          className="mt-10 xl:mt-0 xl:pl-12"
          action={
            selectedTrade ? (
              <div className="flex flex-wrap items-center gap-4">
                <Link href={`/portail/execution?date=${selectedTrade.date}`} className="text-[11px] tracking-[0.14em] text-[#E0742D] uppercase">
                  Exécution
                </Link>
                <Link href={`/portail/journal?trade=${selectedTrade.id}`} className="text-[11px] tracking-[0.14em] text-[#E0742D] uppercase">
                  Détail
                </Link>
                <button type="button" onClick={() => setTradeId(null)} className="text-[11px] tracking-[0.14em] text-[#C9B8A5] uppercase">
                  Ensemble
                </button>
              </div>
            ) : null
          }
        >
          {selectedTrade ? <TradeFocus trade={selectedTrade} /> : <SideReadout trades={recent} empty="Aucun trade dans ce livre." />}
          {recentNarrative ? <p className="mt-6 text-sm leading-6 text-[#C9B8A5]">{recentNarrative}</p> : null}
        </Card>
      </Zone>

      <Zone
        id="calendrier"
        index="05"
        title="Calendrier"
        className="grid xl:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)]"
        action={
            <div className="flex gap-2">
              <select
                value={monthIndex}
                onChange={(event) => {
                  setMonthIndex(Number(event.target.value));
                  setCalendarDate(null);
                }}
                className={selectClass}
                aria-label="Mois"
              >
                {MONTHS.map((month, index) => (
                  <option key={month} value={index}>
                    {month}
                  </option>
                ))}
              </select>
              <select
                value={year}
                onChange={(event) => {
                  setYear(Number(event.target.value));
                  setCalendarDate(null);
                }}
                className={selectClass}
                aria-label="Année"
              >
                {years.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          }
      >
        <div className="xl:pr-12">
          <div className="grid grid-cols-[repeat(7,minmax(0,1fr))_4.5rem] gap-1 text-center text-[10px] font-medium tracking-[0.08em] text-[#C9B8A5]/80 uppercase">
            {["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Total"].map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
          <div className="mt-1 space-y-1">
            {weeks.map((week, weekIndex) => {
              const values = week.flatMap((cell) => (cell?.r == null ? [] : [cell.r]));
              const total = values.reduce((sum, value) => sum + value, 0);
              return (
                <div key={weekIndex} className="grid grid-cols-[repeat(7,minmax(0,1fr))_4.5rem]">
                  {week.map((cell, index) => {
                    const date = cell ? `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(cell.day).padStart(2, "0")}` : "";
                    const selected = Boolean(cell && calendarDate === date && selectedDay.length);
                    const classes = `flex min-h-16 w-full flex-col items-center justify-center border-b-2 text-[11px] ${dayTone(cell?.r ?? null, cell == null)} ${selected ? "bg-[#E6D6C3]/10" : ""}`;
                    if (!cell || cell.r == null) {
                      return (
                        <div key={index} className={classes}>
                          <span>{cell ? cell.day : ""}</span>
                        </div>
                      );
                    }
                    return (
                      <button
                        key={index}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setCalendarDate(selected ? null : date)}
                        className={`${classes} cursor-pointer hover:bg-[#E6D6C3]/5`}
                      >
                        <span className="font-medium">{cell.day}</span>
                        <span className="text-[10px] tabular-nums">{rValue(cell.r, 0)}</span>
                      </button>
                    );
                  })}
                  <div className={`flex min-h-16 items-center justify-center border-b-2 text-[11px] font-semibold tabular-nums ${dayTone(values.length ? total : null, false)}`}>
                    {values.length ? rValue(total, 0) : ""}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <Card
          accent="#7dbe8a"
          title={selectedDay.length ? formatDate(selectedDay[0].date) : "Sommaire"}
          className="mt-10 xl:mt-0 xl:pl-12"
          action={
            selectedDay.length ? (
              <div className="flex flex-wrap items-center gap-4">
                <Link href={`/portail/execution?date=${selectedDay[0].date}`} className="text-[11px] tracking-[0.14em] text-[#E0742D] uppercase">
                  Exécution
                </Link>
                <Link href={`/portail/journal?date=${selectedDay[0].date}`} className="text-[11px] tracking-[0.14em] text-[#E0742D] uppercase">
                  Détail
                </Link>
                <button type="button" onClick={() => setCalendarDate(null)} className="text-[11px] tracking-[0.14em] text-[#C9B8A5] uppercase">
                  Le mois
                </button>
              </div>
            ) : null
          }
        >
          {selectedDay.length ? (
            <div className="mb-6">
              {sortDay(selectedDay).map((trade) => (
                <div key={trade.id} className="flex items-baseline justify-between gap-3 border-b border-[#E6D6C3]/10 py-2 text-sm">
                  <span>
                    {trade.time.slice(0, 5)} · {trade.ticker} · {trade.direction}
                  </span>
                  <span className={`tabular-nums ${signedTone(trade.r)}`}>{rValue(trade.r, 1)}</span>
                  <Link href={`/portail/journal?trade=${trade.id}`} className="text-[11px] tracking-[0.14em] text-[#E0742D] uppercase">
                    Détail
                  </Link>
                </div>
              ))}
            </div>
          ) : null}
          <SideReadout trades={selectedDay.length ? selectedDay : monthTrades} empty="Aucun trade ce mois-ci." />
          {monthNarrative ? <p className="mt-6 text-sm leading-6 text-[#C9B8A5]">{monthNarrative}</p> : null}
        </Card>
      </Zone>

      <Zone
        id="analyse"
        index="06"
        title={period === "day" ? "Analyse par jour" : "Analyse mensuelle"}
        action={
            <div className="flex flex-wrap items-center gap-3">
              {period === "month" ? (
                <label className="flex items-center gap-2 text-xs text-[#C9B8A5]">
                  Année
                  <select
                    value={reportYear}
                    onChange={(event) => setReportYear(event.target.value === "all" ? "all" : Number(event.target.value))}
                    className={selectClass}
                  >
                    <option value="all">Tous</option>
                    {years.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
              <div className="inline-flex rounded-full border border-[#E6D6C3]/15 bg-black/25 p-1" role="group" aria-label="Période d'analyse">
                {([
                  ["day", "Jour"],
                  ["month", "Mois"],
                ] as const).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPeriod(id)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase ${period === id ? "bg-[#E0742D] text-[#161A22]" : "text-[#C9B8A5] hover:text-[#E6D6C3]"}`}
                    aria-pressed={period === id}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          }
      >
        <div>
          <PeriodChart
            key={period}
            points={
              period === "day"
                ? weekdays.map((day) => ({
                    label: day.weekday,
                    tick: day.weekday.slice(0, 3),
                    value: day.count ? day.rrTotal : 0,
                    trades: day.count,
                    winRate: day.count ? day.winRate : null,
                    expectancy: day.count ? day.expectancy : null,
                    cushion: null,
                  }))
                : months.map((month, index) => ({
                    label: month.month,
                    tick: MONTH_SHORT[index],
                    value: month.count ? month.rrTotal : 0,
                    trades: month.count,
                    winRate: month.count ? month.winRate : null,
                    expectancy: month.count ? month.expectancy : null,
                    cushion: month.count ? month.rrTotal / 2 : null,
                  }))
            }
          />
          <div className="mt-6 overflow-x-auto">
            <table className={`w-full text-left text-sm ${period === "day" ? "min-w-[640px]" : "min-w-[980px]"}`}>
              <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
                <tr>
                  <th className="py-2 font-medium">Indicateur</th>
                  {period === "day"
                    ? weekdays.map((day) => (
                        <th key={day.weekday} className="py-2 text-right font-medium">
                          {day.weekday}
                        </th>
                      ))
                    : months.map((month, index) => (
                        <th key={month.month} className="py-2 text-right font-medium">
                          {MONTH_SHORT[index]}
                        </th>
                      ))}
                  {period === "month" ? (
                    <>
                      <th className="py-2 text-right font-medium">Total</th>
                      <th className="py-2 text-right font-medium">Moyenne</th>
                    </>
                  ) : null}
                </tr>
              </thead>
              <tbody>
                {period === "day" ? (
                  <>
                    <MetricRow label="Trades" values={weekdays.map((day) => (day.count ? String(day.count) : "—"))} />
                    <MetricRow label="Win rate" values={weekdays.map((day) => (day.count ? percent(day.winRate) : "—"))} />
                    <MetricRow label="RR total" values={weekdays.map((day) => (day.count ? rValue(day.rrTotal, 0) : "—"))} />
                    <MetricRow label="Espérance" values={weekdays.map((day) => (day.count ? rValue(day.expectancy) : "—"))} />
                    <MetricRow label="Stratégie" values={dayGroups.map((rows) => respectLabel(rows, "strategyOk"))} />
                    <MetricRow label="Risque" values={dayGroups.map((rows) => respectLabel(rows, "riskOk"))} />
                    <MetricRow label="Émotions" values={dayGroups.map((rows) => respectLabel(rows, "emotionOk"))} />
                    <MetricRow label="Erreurs" values={dayGroups.map((rows) => respectLabel(rows, "errorOk"))} />
                  </>
                ) : (
                  <>
                    <MetricRow
                      label="Trades"
                      values={[
                        ...months.map((month) => (month.count ? String(month.count) : "—")),
                        String(monthTotal.count),
                        activeMonths.length ? decimal(monthAverage((month) => month.count), 1) : "—",
                      ]}
                    />
                    <MetricRow
                      label="Win rate"
                      values={[
                        ...months.map((month) => (month.count ? percent(month.winRate) : "—")),
                        monthTotal.count ? percent(monthTotal.winRate) : "—",
                        activeMonths.length ? percent(monthAverage((month) => month.winRate)) : "—",
                      ]}
                    />
                    <MetricRow
                      label="RR total"
                      values={[
                        ...months.map((month) => (month.count ? rValue(month.rrTotal, 0) : "—")),
                        rValue(monthTotal.rrTotal, 0),
                        activeMonths.length ? rValue(monthAverage((month) => month.rrTotal), 1) : "—",
                      ]}
                    />
                    <MetricRow
                      label="Espérance"
                      values={[
                        ...months.map((month) => (month.count ? rValue(month.expectancy) : "—")),
                        monthTotal.count ? rValue(monthTotal.expectancy) : "—",
                        activeMonths.length ? rValue(monthAverage((month) => month.expectancy)) : "—",
                      ]}
                    />
                    <MetricRow
                      label="Coussin"
                      values={[
                        ...months.map((month) => (month.count ? rValue(month.rrTotal / 2, 1) : "—")),
                        rValue(monthTotal.rrTotal / 2, 1),
                        activeMonths.length ? rValue(monthAverage((month) => month.rrTotal / 2), 1) : "—",
                      ]}
                    />
                    <MetricRow label="Stratégie" values={respectColumns(monthGroups, monthlyBook, "strategyOk")} />
                    <MetricRow label="Risque" values={respectColumns(monthGroups, monthlyBook, "riskOk")} />
                    <MetricRow label="Émotions" values={respectColumns(monthGroups, monthlyBook, "emotionOk")} />
                    <MetricRow label="Erreurs" values={respectColumns(monthGroups, monthlyBook, "errorOk")} />
                  </>
                )}
              </tbody>
            </table>
          </div>
          {period === "month" ? (
            <p className="mt-3 text-xs text-[#C9B8A5]">La moyenne porte sur les mois où au moins un trade a été pris. Le coussin gagnant est le RR total divisé par deux.</p>
          ) : null}
        </div>
      </Zone>
    </div>
  );
}

function PillarDetail({
  id,
  panels,
  compliance,
  stats,
  consistency,
  emotions,
  errors,
}: {
  id: string;
  panels: ReturnType<typeof tradingScore>["panels"];
  compliance: ReturnType<typeof planCompliance>;
  stats: ReturnType<typeof summarize>;
  consistency: number;
  emotions: ReturnType<typeof groupByLabel>;
  errors: ReturnType<typeof groupByLabel>;
}) {
  const panel = panels.find((item) => item.id === id) ?? panels[0];
  const strategyRows: Array<[string, string, string, boolean | null]> = [
    ["Trades de la période", String(compliance.count), "—", null],
    ["Checklist documentée", percent(compliance.checklistRate), "100 %", compliance.checklistRate === 1],
    ["Setups valides", compliance.validRate == null ? "—" : percent(compliance.validRate), "100 %", compliance.validRate == null ? null : compliance.validRate === 1],
    ["SMT présent", compliance.checklistRate ? percent(compliance.smtRate) : "—", "100 %", compliance.checklistRate ? compliance.smtRate === 1 : null],
    ["IFVG confirmé", compliance.checklistRate ? percent(compliance.ifvgRate) : "—", "100 %", compliance.checklistRate ? compliance.ifvgRate === 1 : null],
    ["RSI crossover", compliance.checklistRate ? percent(compliance.rsiRate) : "—", "100 %", compliance.checklistRate ? compliance.rsiRate === 1 : null],
    ["RR prévu ≥ 1,3", percent(compliance.rrOkRate), "100 %", compliance.rrOkRate === 1],
    ["Dans la session", percent(compliance.inSessionRate), "100 %", compliance.inSessionRate === 1],
    ["Trades pendant une news", String(compliance.newsCount), "0", compliance.newsCount === 0],
  ];
  const riskRows: Array<[string, string, string, boolean | null]> = [
    ["Risque documenté", percent(compliance.riskLoggedRate), "100 %", compliance.riskLoggedRate === 1],
    ["Risque ≤ 1R", compliance.riskOkRateAmongLogged == null ? "—" : percent(compliance.riskOkRateAmongLogged), "100 %", compliance.riskOkRateAmongLogged == null ? null : compliance.riskOkRateAmongLogged === 1],
    ["Risque moyen", compliance.avgRisk == null ? "—" : money(compliance.avgRisk), "100 $", compliance.avgRisk != null ? compliance.avgRisk <= 100 : null],
    ["Risque max", compliance.maxRisk == null ? "—" : money(compliance.maxRisk), "100 $", compliance.maxRisk != null ? compliance.maxRisk <= 100 : null],
    ["Trades hors limite / jour", String(compliance.tradesBeyondLimit), "0", compliance.tradesBeyondLimit === 0],
    ["Jours au-delà de 3 trades", String(compliance.daysBeyondLimit), "0", compliance.daysBeyondLimit === 0],
    ["Après 2 pertes", String(compliance.tradesAfterLossLimit), "0", compliance.tradesAfterLossLimit === 0],
    ["Drawdown max", signedR(compliance.maxDrawdown), "6 R", compliance.maxDrawdown <= 6],
    ["RR prévu moyen", decimal(compliance.avgPlanned, 2), "1,30", compliance.avgPlanned >= 1.3],
  ];
  const emotionRows: Array<[string, string, string, boolean | null]> = [
    ["Émotion documentée", percent(compliance.emotionRate), "100 %", compliance.emotionRate === 1],
    ["Calme / confiant", compliance.calmRate == null ? "—" : percent(compliance.calmRate), "80 %", compliance.calmRate == null ? null : compliance.calmRate >= 0.8],
    ["Discipline moyenne", compliance.avgDiscipline == null ? "—" : decimal(compliance.avgDiscipline, 1), "4,5", compliance.avgDiscipline == null ? null : compliance.avgDiscipline >= 4.5],
    ["Trades avec une erreur", String(compliance.errorCount), "0", compliance.errorCount === 0],
    ["FOMO", String(compliance.fomoCount), "0", compliance.fomoCount === 0],
    ["Revenge", String(compliance.revengeCount), "0", compliance.revengeCount === 0],
    ["Peur / impatience", String(compliance.fearCount), "0", compliance.fearCount === 0],
    ["R calme / confiant", rValue(compliance.calmR, 1), "—", null],
    ["R émotions négatives", rValue(compliance.negativeR, 1), "—", null],
  ];

  return (
    <div>
      <h2 className="flex items-center gap-3 text-[11px] tracking-[0.24em] text-[#C9B8A5] uppercase">
        <span className="h-px w-7" style={{ background: bandHex(panel.score) }} aria-hidden />
        {panel.label}
      </h2>
      <div className="mt-6 flex items-end justify-between gap-6">
        <p className={`readout text-6xl ${bandTone(panel.score)}`}>
          {panel.value}
          {panel.value === "n/d" ? null : <span className="ml-1 text-2xl text-[#C9B8A5]">%</span>}
        </p>
        <p className="max-w-[16rem] text-right text-sm leading-6 text-[#C9B8A5]">{panel.caption}</p>
      </div>
      <div className="mt-8">
        {panel.id === "strategie" ? <RuleBlock rows={strategyRows} /> : null}
        {panel.id === "risque" ? <RuleBlock rows={riskRows} /> : null}
        {panel.id === "emotions" ? (
          <div className="space-y-8">
            <RuleBlock rows={emotionRows} />
            <div>
              <h3 className="text-xs font-semibold tracking-[0.08em] text-[#C9B8A5] uppercase">Impact des émotions</h3>
              <Breakdown rows={emotions} label="Émotion" />
            </div>
          </div>
        ) : null}
        {panel.id === "erreurs" ? (
          <div>
            <h3 className="text-xs font-semibold tracking-[0.08em] text-[#C9B8A5] uppercase">Erreurs les plus coûteuses</h3>
            <Breakdown rows={errors} label="Erreur" />
          </div>
        ) : null}
        {panel.id === "performance" ? (
          <dl className="border-t border-[#E6D6C3]/15">
            {[
              ["Win rate", percent(stats.winRate), "Cible 70 %", targetTone(stats.winRate, 0.7)],
              ["RR moyen", decimal(stats.avgWin, 2), "Cible 2,00", targetTone(stats.avgWin, 2)],
              ["Constance", percent(consistency), "Part des mois rentables · cible 80 %", targetTone(consistency, 0.8)],
            ].map(([label, value, note, tone]) => (
              <div key={label} className="flex items-end justify-between gap-6 border-b border-[#E6D6C3]/10 py-4">
                <dt>
                  <span className="block text-sm text-[#E6D6C3]">{label}</span>
                  <span className="mt-1 block text-[11px] text-[#C9B8A5]">{note}</span>
                </dt>
                <dd className={`readout text-2xl tabular-nums ${tone}`}>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}

function tradeMark(trade: Trade) {
  const time = trade.time.slice(0, 5);
  const checklist = Boolean(trade.smt || trade.ifvg || trade.rsi);
  const setupOk = trade.smt === "Oui" && trade.ifvg === "Oui" && trade.rsi === "Oui";
  const strategyIssues = [
    time >= RULES.sessionStart && time <= RULES.sessionEnd ? "" : "Hors session",
    String(trade.news ?? "").trim() ? "News" : "",
    trade.plannedRr >= RULES.minRr ? "" : "RR",
    !checklist || setupOk ? "" : "Setup",
  ].filter(Boolean);
  const riskIssues = [
    trade.lossesBefore >= RULES.maxLossesPerDay ? "Après 2 pertes" : "",
    trade.tradeOfDay > RULES.maxTradesPerDay ? "Hors limite" : "",
    trade.riskLogged && trade.risk > RULES.risk ? "> 1R" : "",
  ].filter(Boolean);
  const emotion = trade.emotion.trim();
  const error = trade.error.trim();
  return {
    strategy: strategyIssues[0] ?? "OK",
    strategyOk: strategyIssues.length === 0,
    risk: riskIssues[0] ?? "OK",
    riskOk: riskIssues.length === 0,
    emotion: emotion || null,
    emotionOk: emotion ? emotion === "Calme" || emotion === "Confiant" : null,
    error: error || null,
    errorOk: error ? error === "Aucune" : null,
  };
}

function respectRatio(values: Array<boolean | null>) {
  const known = values.filter((value): value is boolean => value != null);
  if (!known.length) return { text: "n/d", hint: "Non documenté", tone: "tone-caution" };
  const good = known.filter(Boolean).length;
  const rate = good / known.length;
  return {
    text: `${good}/${known.length}`,
    hint: percent(rate),
    tone: rate === 1 ? "tone-gain" : rate >= 0.8 ? "tone-caution" : "tone-loss",
  };
}

type MarkKey = "strategyOk" | "riskOk" | "emotionOk" | "errorOk";

function respectValue(trades: Trade[], key: MarkKey) {
  if (!trades.length) return null;
  const known = trades.map((trade) => tradeMark(trade)[key]).filter((value): value is boolean => typeof value === "boolean");
  if (!known.length) return null;
  return known.filter(Boolean).length / known.length;
}

function respectLabel(trades: Trade[], key: MarkKey) {
  if (!trades.length) return "—";
  const value = respectValue(trades, key);
  return value == null ? "n/d" : percent(value);
}

function respectColumns(groups: Trade[][], total: Trade[], key: MarkKey) {
  const active = groups.filter((rows) => rows.length);
  const scores = active.flatMap((rows) => {
    const value = respectValue(rows, key);
    return value == null ? [] : [value];
  });
  const average = !active.length ? "—" : scores.length ? percent(scores.reduce((sum, value) => sum + value, 0) / scores.length) : "n/d";
  return [...groups.map((rows) => respectLabel(rows, key)), respectLabel(total, key), average];
}

function followedPlan(trade: Trade) {
  const mark = tradeMark(trade);
  return mark.strategyOk && mark.riskOk && mark.emotionOk !== false && mark.errorOk !== false;
}

function resultPhrase(stats: ReturnType<typeof summarize>) {
  const gains = stats.wins === 1 ? "1 gain" : `${stats.wins} gains`;
  const pertes = stats.losses === 1 ? "1 perte" : `${stats.losses} pertes`;
  return `${gains} et ${pertes}, win rate ${stats.count ? percent(stats.winRate) : "—"}, ${rValue(stats.rrTotal, 1)}, espérance ${stats.count ? rValue(stats.expectancy) : "—"}`;
}

function planNarrative(trades: Trade[], scope: string) {
  if (!trades.length) return "";
  const kept = trades.filter(followedPlan);
  const dropped = trades.filter((trade) => !followedPlan(trade));
  const loggedMind = trades.some((trade) => trade.emotion.trim() || trade.error.trim());
  const mind = loggedMind ? "" : " Les émotions et les erreurs ne sont pas saisies, donc elles ne retirent aucun trade.";
  const actual = summarize(trades);
  if (!dropped.length) {
    return `${scope}, le plan connu est respecté.${mind} Le résultat reste ${resultPhrase(actual)}.`;
  }
  const reasons = [
    ...new Set(
      dropped.flatMap((trade) => {
        const mark = tradeMark(trade);
        return [
          mark.strategyOk ? "" : mark.strategy,
          mark.riskOk ? "" : mark.risk,
          mark.emotionOk === false ? (mark.emotion ?? "") : "",
          mark.errorOk === false ? (mark.error ?? "") : "",
        ].filter(Boolean);
      }),
    ),
  ];
  const reasonText = reasons.join(", ");
  const breach = dropped.length === 1 ? "1 trade sort du plan" : `${dropped.length} trades sortent du plan`;
  if (!kept.length) return `${scope}, ${breach} (${reasonText}). Aucun trade conforme ne resterait.${mind}`;
  const clean = summarize(kept);
  return `${scope}, ${breach} (${reasonText}). En ne gardant que les ${kept.length} trades conformes : ${resultPhrase(clean)}, au lieu de ${rValue(actual.rrTotal, 1)}.${mind}`;
}

function SideReadout({ trades, empty }: { trades: Trade[]; empty: string }) {
  if (!trades.length) return <p className="text-sm text-[#C9B8A5]">{empty}</p>;
  const stats = summarize(trades);
  const marks = trades.map(tradeMark);
  const gains = stats.wins === 1 ? "1 gain" : `${stats.wins} gains`;
  const pertes = stats.losses === 1 ? "1 perte" : `${stats.losses} pertes`;
  const rows = [
    ["Trades", String(stats.count), `${gains} · ${pertes}`, "text-[#E6D6C3]"],
    ["Win rate", percent(stats.winRate), "Part des gains", targetTone(stats.winRate, 0.7)],
    ["RR total", rValue(stats.rrTotal, 1), stats.rrTotal < 0 ? "Sous zéro" : "Résultat net", signedTone(stats.rrTotal)],
    ["Espérance", rValue(stats.expectancy), "R par trade", signedTone(stats.expectancy)],
    ["P&L", money(stats.pnl), "R × risque", signedTone(stats.pnl)],
  ] as const;
  const respect = [
    ["Stratégie", respectRatio(marks.map((mark) => mark.strategyOk))],
    ["Risque", respectRatio(marks.map((mark) => mark.riskOk))],
    ["Émotions", respectRatio(marks.map((mark) => mark.emotionOk))],
    ["Erreurs", respectRatio(marks.map((mark) => mark.errorOk))],
  ] as const;
  return (
    <dl className="border-t border-[#E6D6C3]/15">
      {rows.map(([label, value, hint, tone]) => (
        <div key={label} className="flex items-end justify-between gap-4 border-b border-[#E6D6C3]/10 py-3">
          <dt>
            <span className="block text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">{label}</span>
            <span className="mt-1 block text-[11px] text-[#C9B8A5]">{hint}</span>
          </dt>
          <dd className={`readout text-2xl tabular-nums ${tone}`}>{value}</dd>
        </div>
      ))}
      {respect.map(([label, ratio]) => (
        <div key={label} className="flex items-end justify-between gap-4 border-b border-[#E6D6C3]/10 py-3">
          <dt>
            <span className="block text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">{label}</span>
            <span className="mt-1 block text-[11px] text-[#C9B8A5]">{ratio.hint}</span>
          </dt>
          <dd className={`readout text-2xl tabular-nums ${ratio.tone}`}>{ratio.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function TradeFocus({ trade }: { trade: Trade }) {
  const mark = tradeMark(trade);
  const [photo, setPhoto] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let active = true;
    setPhoto(undefined);
    loadTradePhoto(trade.id).then((value) => {
      if (active) setPhoto(value);
    });
    return () => {
      active = false;
    };
  }, [trade.id]);
  const rows = [
    ["Stratégie", mark.strategy, mark.strategyOk],
    ["Risque", mark.risk, mark.riskOk],
    ["Émotion", mark.emotion ?? "—", mark.emotionOk],
    ["Erreur", mark.error ?? "—", mark.errorOk],
  ] as const;
  return (
    <div>
      <p className="text-sm text-[#E6D6C3]">
        {trade.time.slice(0, 5)} · {trade.ticker} · {trade.direction}
      </p>
      <p className={`readout mt-3 text-5xl ${signedTone(trade.r)}`}>{rValue(trade.r, 1)}</p>
      <p className={`mt-2 text-[11px] ${trade.outcome === "WIN" ? "tone-gain" : trade.outcome === "LOSS" ? "tone-loss" : "tone-caution"}`}>
        {trade.outcome === "WIN" ? "Gain" : trade.outcome === "LOSS" ? "Perte" : "Nul"}
      </p>
      {photo ? (
        <img src={photo} alt={`Capture du trade ${trade.ticker} du ${formatDate(trade.date)}`} className="mt-6 w-full border-t border-[#E0742D]/55 object-contain" />
      ) : photo === null ? (
        <p className="mt-6 border-t border-[#E6D6C3]/15 pt-4 text-sm text-[#C9B8A5]">Aucune photo pour ce trade.</p>
      ) : null}
      <dl className="mt-6 border-t border-[#E6D6C3]/15">
        {rows.map(([label, value, ok]) => (
          <div key={label} className="flex items-end justify-between gap-4 border-b border-[#E6D6C3]/10 py-3">
            <dt className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">{label}</dt>
            <dd className={`text-sm ${ok === false ? "tone-loss" : ok === true ? "tone-gain" : "tone-caution"}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function PlanCell({ ok, label }: { ok: boolean; label: string }) {
  return <span className={ok ? "tone-gain" : "tone-loss"}>{label}</span>;
}

function LoggedCell({ value, ok }: { value: string | null; ok: boolean | null }) {
  if (!value || ok == null) return <span className="text-[#C9B8A5]/55">—</span>;
  return <span className={ok ? "tone-gain" : "tone-loss"}>{value}</span>;
}

function OutcomePill({ outcome }: { outcome: string }) {
  const tone = outcome === "LOSS" ? "mark-loss" : outcome === "WIN" ? "mark-gain" : "mark-caution";
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${tone}`}>{outcome}</span>;
}

function MetricRow({ label, values }: { label: string; values: string[] }) {
  return (
    <tr className="border-t border-[#E6D6C3]/10">
      <th className="py-2.5 text-left font-normal text-[#C9B8A5]">{label}</th>
      {values.map((value, index) => (
        <td key={index} className={`py-2.5 text-right tabular-nums ${figureTone(value)}`}>
          {value}
        </td>
      ))}
    </tr>
  );
}

function RuleBlock({ rows }: { rows: Array<[string, string, string, boolean | null]> }) {
  return (
    <div>
      <table className="w-full text-left text-sm">
        <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
          <tr>
            <th className="py-2 font-medium">Indicateur</th>
            <th className="py-2 text-right font-medium">Valeur</th>
            <th className="py-2 text-right font-medium">Cible</th>
            <th className="py-2 text-right font-medium">Statut</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value, target, ok]) => (
            <tr key={label} className="border-t border-[#E6D6C3]/10">
              <td className="py-2 pr-2 text-[#C9B8A5]">{label}</td>
              <td className="py-2 text-right tabular-nums">{value}</td>
              <td className="py-2 text-right text-[#C9B8A5]/80">{target}</td>
              <td className="py-2 text-right">
                {ok == null ? (
                  <span className="text-[#C9B8A5]/80">—</span>
                ) : ok ? (
                  <span className="mark-gain rounded-full px-2 py-0.5 text-[11px] font-medium">OK</span>
                ) : (
                  <span className="mark-loss rounded-full px-2 py-0.5 text-[11px] font-medium">Écart</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Breakdown({
  rows,
  label,
}: {
  label: string;
  rows: Array<{ label: string; count: number; share: number; winRate: number; rrTotal: number; expectancy: number; cost: number }>;
}) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
          <tr>
            {[label, "Trades", "% trades", "Win rate", "R total", "R moyen", "Coût"].map((heading) => (
              <th key={heading} className="py-2 text-right font-medium first:text-left">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-[#E6D6C3]/10">
              <td className="py-2">{row.label}</td>
              <td className="py-2 text-right tabular-nums">{row.count}</td>
              <td className="py-2 text-right tabular-nums">{percent(row.share)}</td>
              <td className="py-2 text-right tabular-nums">{row.count ? percent(row.winRate) : "—"}</td>
              <td className={`py-2 text-right tabular-nums ${row.count ? signedTone(row.rrTotal) : ""}`}>{rValue(row.rrTotal, 0)}</td>
              <td className={`py-2 text-right tabular-nums ${row.count ? signedTone(row.expectancy) : ""}`}>{row.count ? rValue(row.expectancy) : "—"}</td>
              <td className={`py-2 text-right tabular-nums ${row.cost > 0 ? "tone-loss" : row.cost < 0 ? "tone-gain" : ""}`}>{money(row.cost)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function calendarWeeks(cells: Array<{ day: number; r: number | null } | null>) {
  const padded = [...cells];
  while (padded.length % 7 !== 0) padded.push(null);
  const weeks: Array<typeof padded> = [];
  for (let index = 0; index < padded.length; index += 7) weeks.push(padded.slice(index, index + 7));
  return weeks;
}

function dayTone(value: number | null, outside: boolean) {
  if (outside) return "border-transparent";
  if (value == null) return "border-[#E6D6C3]/10 text-[#C9B8A5]/35";
  if (value > 0) return "border-[#7dbe8a] tone-gain";
  if (value < 0) return "border-[#e06b62] tone-loss";
  return "border-[#e0c15a] tone-caution";
}

function decimal(value: number, digits: number) {
  return value.toFixed(digits).replace(".", ",");
}

function signedR(value: number) {
  return rValue(value, 1).replace("+", "");
}

function sortDay(trades: Trade[]) {
  return [...trades].sort((a, b) => a.time.localeCompare(b.time) || a.id - b.id);
}

function formatDate(value: string) {
  return `${value.slice(8, 10)}/${value.slice(5, 7)}/${value.slice(0, 4)}`;
}

function streakLabel(count: number, kind: "WIN" | "LOSS" | null) {
  if (!kind || count === 0) return "—";
  return kind === "WIN" ? `${count} gains` : `${count} pertes`;
}

function signedTone(value: number) {
  if (value > 0) return "tone-gain";
  if (value < 0) return "tone-loss";
  return "tone-caution";
}

function targetTone(value: number, target: number) {
  if (value >= target) return "tone-gain";
  if (value >= target * 0.75) return "tone-caution";
  return "tone-loss";
}

function bandTone(score: number | null) {
  if (score == null) return "tone-caution";
  if (score >= 0.8) return "tone-gain";
  if (score >= 0.55) return "tone-caution";
  return "tone-loss";
}

function bandHex(score: number | null) {
  if (score == null) return "#e0c15a";
  if (score >= 0.8) return "#7dbe8a";
  if (score >= 0.55) return "#e0c15a";
  return "#e06b62";
}

function figureTone(value: string) {
  if (value === "n/d") return "tone-caution";
  if (value.startsWith("+")) return "tone-gain";
  if (value.startsWith("−") || value.startsWith("-")) return "tone-loss";
  if (value.endsWith("%")) {
    const number = Number(value.replace("%", "").replace(/\s/g, "").replace(",", "."));
    if (Number.isNaN(number)) return "";
    if (number >= 70) return "tone-gain";
    if (number >= 50) return "tone-caution";
    return "tone-loss";
  }
  return "";
}

function Zone({
  id,
  index,
  title,
  action,
  children,
  className = "",
}: {
  id: string;
  index: string;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative isolate scroll-mt-36 pt-16 pb-14 ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-px bg-[#E0742D]/55"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40"
        style={{ background: "linear-gradient(180deg, rgba(224,116,45,0.16), transparent 80%)" }}
      />
      <div className="relative z-10 mb-8 flex flex-wrap items-end justify-between gap-3 xl:col-span-full">
        <h2 className="flex items-baseline gap-4 text-[11px] tracking-[0.24em] text-[#E0742D] uppercase">
          <span className="readout text-4xl text-[#E0742D]">{index}</span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
