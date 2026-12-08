"use client"

import { useMemo, useState } from "react"
import { Dial, PeriodChart } from "@/components/portail/charts"
import { seedTrades, traderProfile } from "@/lib/journal/seed"
import {
  ANALYSIS_DAYS,
  MONTHS,
  RULES,
  percent,
  rValue,
  summarize,
  tradingScore,
} from "@/lib/journal/stats"
import "@/app/portail-cockpit.css"

const book = seedTrades.filter((trade) => trade.mode === "backtest")

function decimal(value: number, digits: number) {
  return value.toFixed(digits).replace(".", ",")
}

function signedTone(value: number) {
  if (value > 0) return "tone-gain"
  if (value < 0) return "tone-loss"
  return "text-[#E6D6C3]"
}

function useBook() {
  return useMemo(() => {
    const stats = summarize(book)
    const months = MONTHS.map((month) => ({ month, ...summarize(book.filter((trade) => trade.month === month)) }))
    const score = tradingScore(book, months)
    const weekdays = ANALYSIS_DAYS.map((weekday) => ({
      weekday,
      ...summarize(book.filter((trade) => trade.weekday === weekday)),
    }))
    return { stats, months, score, weekdays }
  }, [])
}

export function TableauGlance() {
  const { stats, score } = useBook()
  const instruments = [
    ["Profit factor", decimal(stats.profitFactor, 1)],
    ["Win rate", percent(stats.winRate)],
    ["Espérance", rValue(stats.expectancy)],
  ] as const

  return (
    <div className="cockpit rounded-[24px]" style={{ minHeight: "auto" }}>
      <div className="px-6 py-8 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-[#C9B8A5]">{traderProfile.instruments} · {traderProfile.session}</p>
          <p className="text-[11px] tracking-[0.16em] text-[#E6D6C3]/70 uppercase">Démonstration</p>
        </div>
        <div className="mt-6 grid items-center gap-6 sm:grid-cols-[11rem_minmax(0,1fr)]">
          <Dial score={score.score} />
          <div>
            <p className="text-[11px] tracking-[0.28em] text-[#C9B8A5] uppercase">RR total</p>
            <p className={`readout mt-2 text-5xl sm:text-6xl ${signedTone(stats.rrTotal)}`}>{rValue(stats.rrTotal, 0)}</p>
            <p className="mt-3 text-sm text-[#C9B8A5]">Limite de drawdown {rValue(-RULES.maxDrawdown, 1)}</p>
          </div>
        </div>
        <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E0742D]/45 pt-5">
          {instruments.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[10px] tracking-[0.16em] text-[#C9B8A5] uppercase">{label}</dt>
              <dd className="readout mt-2 text-xl text-[#E6D6C3]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

export function ScoreGlance() {
  const { score } = useBook()
  return (
    <ul className="border-t border-[#E6D6C3]/15">
      {score.panels.map((panel, index) => (
        <li key={panel.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-[#E6D6C3]/10 py-3">
          <span className="text-[11px] tabular-nums text-[#C9B8A5]">{String(index + 1).padStart(2, "0")}</span>
          <span>
            <span className="block text-sm tracking-[0.14em] text-[#E6D6C3] uppercase">{panel.label}</span>
            <span className="mt-1 block text-[11px] text-[#C9B8A5]">{panel.caption}</span>
          </span>
          <span className="text-sm tabular-nums text-[#E6D6C3]">{panel.value === "n/d" ? "n/d" : `${panel.value} %`}</span>
        </li>
      ))}
    </ul>
  )
}

export function ReportsGlance() {
  const { weekdays, months } = useBook()
  const [period, setPeriod] = useState<"day" | "month">("day")
  const monthShort = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"]

  return (
    <div className="cockpit rounded-[24px]" style={{ minHeight: "auto" }}>
      <div className="px-5 py-6 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[11px] tracking-[0.2em] text-[#E0742D] uppercase">Période</p>
          <div className="inline-flex rounded-full border border-[#E6D6C3]/15 bg-black/25 p-1">
            {(
              [
                ["day", "Jour"],
                ["month", "Mois"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPeriod(id)}
                aria-pressed={period === id}
                className={`rounded-full px-3 py-1 text-[11px] tracking-[0.14em] uppercase ${
                  period === id ? "bg-[#E0742D] text-[#161A22]" : "text-[#C9B8A5]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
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
                  tick: monthShort[index],
                  value: month.count ? month.rrTotal : 0,
                  trades: month.count,
                  winRate: month.count ? month.winRate : null,
                  expectancy: month.count ? month.expectancy : null,
                  cushion: month.count ? month.rrTotal / 2 : null,
                }))
          }
        />
      </div>
    </div>
  )
}
