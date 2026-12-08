"use client";

import { useMemo, useState } from "react";
import { Dial } from "@/components/portail/charts";
import { ReportNotes } from "@/components/portail/report-notes";
import { ModeSwitch, type BookFilter } from "@/components/portail/mode-switch";
import { useTrades } from "@/components/portail/use-trades";
import { listPeriods, periodSlices, periodTrades, tradeRead, type ReportKind } from "@/lib/journal/reports";
import {
  EMOTIONS,
  ERRORS,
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

const selectClass =
  "rounded-full border border-[#E6D6C3]/20 bg-[#10141c] px-3 py-1.5 text-xs text-[#E6D6C3] outline-none";

const kinds: Array<{ id: ReportKind; label: string }> = [
  { id: "week", label: "Hebdomadaire" },
  { id: "month", label: "Mensuel" },
];

export function ReportsView() {
  const { trades } = useTrades();
  const [mode, setMode] = useState<BookFilter>("backtest");
  const [kind, setKind] = useState<ReportKind>("week");
  const [periodId, setPeriodId] = useState<string | null>(null);
  const [pillar, setPillar] = useState("strategie");
  const [tradeId, setTradeId] = useState<number | null>(null);

  const book = useMemo(() => trades.filter((trade) => trade.mode === mode), [trades, mode]);
  const periods = useMemo(() => listPeriods(book, kind), [book, kind]);
  const selected = periods.find((period) => period.id === periodId) ?? periods.at(-1) ?? null;
  const rows = useMemo(() => (selected ? periodTrades(book, selected) : []), [book, selected]);
  const slices = useMemo(
    () => (selected ? periodSlices(kind, selected, rows) : []),
    [kind, selected, rows],
  );
  const score = tradingScore(rows, slices);
  const stats = summarize(rows);
  const compliance = planCompliance(rows);
  const curve = equityCurve(rows);
  const sessions = sessionStats(rows);
  const emotions = groupByLabel(rows, EMOTIONS, (trade) => trade.emotion);
  const errors = groupByLabel(rows, ERRORS, (trade) => trade.error);
  const directions = groupByLabel(rows, ["Long", "Short"], (trade) => trade.direction);
  const focus = rows.find((trade) => trade.id === tradeId) ?? null;
  const constanceNote = kind === "week" ? "Part des jours rentables · cible 80 %" : "Part des semaines rentables · cible 80 %";

  return (
    <div className="space-y-14">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#C9B8A5] uppercase">Rapports</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Le trading score de la période.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
            Les mêmes piliers que le tableau de bord, recalculés sur la semaine ou le mois. Le détail chiffré suit, puis les trades.
          </p>
        </div>
        <ModeSwitch mode={mode} onChange={setMode} />
      </header>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E0742D]/55 pt-6">
        <div className="inline-flex rounded-full border border-[#E6D6C3]/15 bg-black/25 p-1" role="group" aria-label="Type de rapport">
          {kinds.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setKind(option.id);
                setTradeId(null);
              }}
              className={`rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase ${
                kind === option.id ? "bg-[#E0742D] text-[#161A22]" : "text-[#C9B8A5] hover:text-[#E6D6C3]"
              }`}
              aria-pressed={kind === option.id}
            >
              {option.label}
            </button>
          ))}
        </div>
        {periods.length ? (
          <label className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">
            Période
            <select
              className={`${selectClass} ml-3 normal-case`}
              value={selected?.id ?? ""}
              onChange={(event) => {
                setPeriodId(event.target.value);
                setTradeId(null);
              }}
              aria-label="Période du rapport"
            >
              {periods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.label}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      {selected && rows.length ? (
        <>
          <section className="grid items-center gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
            <Dial score={score.score} />
            <div>
              <p className="text-[11px] tracking-[0.24em] text-[#C9B8A5] uppercase">{selected.label}</p>
              <p className={`readout mt-3 text-6xl ${bandTone(score.score)}`}>{Math.round(score.score * 100)}</p>
              <p className="mt-3 text-sm text-[#C9B8A5]">Moyenne des piliers documentés sur cette période.</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 xl:grid-cols-6">
                {(
                  [
                    ["RR total", rValue(stats.rrTotal, 1), signedTone(stats.rrTotal)],
                    ["Win rate", percent(stats.winRate), targetTone(stats.winRate, 0.7)],
                    ["Espérance", rValue(stats.expectancy), signedTone(stats.expectancy)],
                    ["P&L", money(stats.pnl), signedTone(stats.pnl)],
                    ["Drawdown", rValue(-curve.maxDrawdown, 1), curve.maxDrawdown > 0 ? "tone-loss" : "text-[#E6D6C3]"],
                    ["Trades", String(stats.count), "text-[#E6D6C3]"],
                  ] as const
                ).map(([label, value, tone]) => (
                  <div key={label} className="border-t border-[#E6D6C3]/10 pt-2">
                    <dt className="text-[10px] tracking-[0.16em] text-[#C9B8A5] uppercase">{label}</dt>
                    <dd className={`readout mt-2 text-2xl ${tone}`}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="grid gap-10 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div role="tablist" aria-label="Piliers du trading score" className="border-t border-[#E6D6C3]/15">
              {score.panels.map((panel, index) => {
                const active = panel.id === pillar;
                return (
                  <button
                    key={panel.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPillar(panel.id)}
                    className={`grid w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-[#E6D6C3]/10 py-3.5 text-left ${active ? "text-[#E6D6C3]" : "text-[#C9B8A5] hover:text-[#E6D6C3]"}`}
                  >
                    <span className="text-[11px] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="block text-sm tracking-[0.16em] uppercase">{panel.label}</span>
                      <span className="mt-1 block truncate text-[11px] tracking-normal text-[#C9B8A5] normal-case">{panel.caption}</span>
                      <span className="mt-2 block h-px bg-[#E6D6C3]/10">
                        <span
                          className="block h-px"
                          style={{
                            width: panel.score == null ? "0%" : `${Math.round(panel.score * 100)}%`,
                            background: bandHex(panel.score),
                          }}
                        />
                      </span>
                    </span>
                    <span className={`readout text-2xl tabular-nums ${bandTone(panel.score)}`}>
                      {panel.value === "n/d" ? "n/d" : `${panel.value} %`}
                    </span>
                  </button>
                );
              })}
            </div>
            <PillarStats
              id={pillar}
              compliance={compliance}
              stats={stats}
              consistency={score.consistency}
              constanceNote={constanceNote}
              emotions={emotions}
              errors={errors}
              sessions={sessions}
            />
          </section>

          <section>
            <h2 className="text-[11px] tracking-[0.24em] text-[#C9B8A5] uppercase">Sens</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
                  <tr>
                    {["Sens", "Trades", "Part", "Win rate", "R", "Espérance"].map((heading) => (
                      <th key={heading} className="py-2 text-right font-medium first:text-left">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {directions.map((row) => (
                    <tr key={row.label} className="border-t border-[#E6D6C3]/10">
                      <td className="py-2.5">{row.label}</td>
                      <td className="py-2.5 text-right tabular-nums">{row.count}</td>
                      <td className="py-2.5 text-right tabular-nums text-[#C9B8A5]">{percent(row.share)}</td>
                      <td className="py-2.5 text-right tabular-nums">{row.count ? percent(row.winRate) : "—"}</td>
                      <td className={`py-2.5 text-right tabular-nums ${row.count ? signedTone(row.rrTotal) : ""}`}>
                        {row.count ? rValue(row.rrTotal, 1) : "—"}
                      </td>
                      <td className={`py-2.5 text-right tabular-nums ${row.count ? signedTone(row.expectancy) : ""}`}>
                        {row.count ? rValue(row.expectancy) : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] tracking-[0.24em] text-[#C9B8A5] uppercase">
              {kind === "week" ? "Séances" : "Semaines"}
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[44rem] text-left text-sm">
                <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
                  <tr>
                    {["Période", "Trades", "Gains", "Pertes", "Win rate", "R", "Espérance"].map((heading) => (
                      <th key={heading} className="py-2 text-right font-medium first:text-left">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {slices.map((slice) => (
                    <tr key={slice.id} className="border-t border-[#E6D6C3]/10">
                      <td className="py-2.5">
                        <span className="block">{slice.label}</span>
                        <span className="mt-0.5 block text-[11px] text-[#C9B8A5]">{slice.hint}</span>
                      </td>
                      <td className="py-2.5 text-right tabular-nums">{slice.count || "—"}</td>
                      <td className="py-2.5 text-right tabular-nums">{slice.count ? slice.wins : "—"}</td>
                      <td className="py-2.5 text-right tabular-nums">{slice.count ? slice.losses : "—"}</td>
                      <td className="py-2.5 text-right tabular-nums">{slice.count ? percent(slice.winRate) : "—"}</td>
                      <td className={`py-2.5 text-right tabular-nums ${slice.count ? signedTone(slice.rrTotal) : ""}`}>
                        {slice.count ? rValue(slice.rrTotal, 1) : "—"}
                      </td>
                      <td className={`py-2.5 text-right tabular-nums ${slice.count ? signedTone(slice.expectancy) : ""}`}>
                        {slice.count ? rValue(slice.expectancy) : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-[11px] tracking-[0.24em] text-[#C9B8A5] uppercase">Trades</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[60rem] text-left text-sm">
                <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
                  <tr>
                    {["Date", "Heure", "Ticker", "Sens", "Résultat", "R", "Stratégie", "Risque", "Émotions", "Erreurs"].map((heading) => (
                      <th key={heading} className="py-2 text-right font-medium first:text-left">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...rows].reverse().map((trade) => {
                    const read = tradeRead(trade);
                    const selectedRow = focus?.id === trade.id;
                    return (
                      <tr
                        key={trade.id}
                        tabIndex={0}
                        aria-pressed={selectedRow}
                        onClick={() => setTradeId(selectedRow ? null : trade.id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setTradeId(selectedRow ? null : trade.id);
                          }
                        }}
                        className={`cursor-pointer border-t border-[#E6D6C3]/10 ${selectedRow ? "bg-[#E0742D]/10" : "hover:bg-[#E6D6C3]/5"}`}
                      >
                        <td className="py-2.5">{formatDate(trade.date)}</td>
                        <td className="py-2.5 text-right tabular-nums text-[#C9B8A5]">{trade.time.slice(0, 5)}</td>
                        <td className="py-2.5 text-right">{trade.ticker}</td>
                        <td className="py-2.5 text-right">{trade.direction}</td>
                        <td className="py-2.5 text-right">{trade.outcome}</td>
                        <td className={`py-2.5 text-right tabular-nums ${signedTone(trade.r)}`}>{rValue(trade.r, 1)}</td>
                        <td className={`py-2.5 text-right ${read.strategyOk ? "text-[#C9B8A5]" : "tone-loss"}`}>{read.strategy}</td>
                        <td className={`py-2.5 text-right ${read.riskOk ? "text-[#C9B8A5]" : "tone-loss"}`}>{read.risk}</td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <LoggedPill value={trade.emotion} ok={emotionOk(trade.emotion)} />
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          <LoggedPill value={trade.error} ok={errorOk(trade.error)} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {focus ? <TradeFocus trade={focus} /> : null}
          </section>
        </>
      ) : (
        <p className="border-t border-[#E6D6C3]/15 pt-6 text-sm leading-relaxed text-[#C9B8A5]">
          Ce livre n’a pas encore de trade sur une période à mesurer.
        </p>
      )}

      <ReportNotes kind={kind} periodId={selected?.id ?? null} periodLabel={selected?.label ?? ""} />
    </div>
  );
}

function PillarStats({
  id,
  compliance,
  stats,
  consistency,
  constanceNote,
  emotions,
  errors,
  sessions,
}: {
  id: string;
  compliance: ReturnType<typeof planCompliance>;
  stats: ReturnType<typeof summarize>;
  consistency: number;
  constanceNote: string;
  emotions: ReturnType<typeof groupByLabel>;
  errors: ReturnType<typeof groupByLabel>;
  sessions: ReturnType<typeof sessionStats>;
}) {
  const strategyRows: Array<[string, string, string, boolean | null]> = [
    ["Checklist documentée", percent(compliance.checklistRate), "100 %", compliance.checklistRate === 1],
    ["Setups valides", compliance.validRate == null ? "n/d" : percent(compliance.validRate), "100 %", compliance.validRate == null ? null : compliance.validRate === 1],
    ["SMT", compliance.checklistRate ? percent(compliance.smtRate) : "n/d", "100 %", compliance.checklistRate ? compliance.smtRate === 1 : null],
    ["IFVG", compliance.checklistRate ? percent(compliance.ifvgRate) : "n/d", "100 %", compliance.checklistRate ? compliance.ifvgRate === 1 : null],
    ["RSI", compliance.checklistRate ? percent(compliance.rsiRate) : "n/d", "100 %", compliance.checklistRate ? compliance.rsiRate === 1 : null],
    ["RR prévu ≥ 1,3", percent(compliance.rrOkRate), "100 %", compliance.rrOkRate === 1],
    ["Dans la session", percent(compliance.inSessionRate), "100 %", compliance.inSessionRate === 1],
    ["Pendant une news", String(compliance.newsCount), "0", compliance.newsCount === 0],
  ];
  const riskRows: Array<[string, string, string, boolean | null]> = [
    ["Risque documenté", percent(compliance.riskLoggedRate), "100 %", compliance.riskLoggedRate === 1],
    ["Risque ≤ 1 R", compliance.riskOkRateAmongLogged == null ? "n/d" : percent(compliance.riskOkRateAmongLogged), "100 %", compliance.riskOkRateAmongLogged == null ? null : compliance.riskOkRateAmongLogged === 1],
    ["Risque moyen", compliance.avgRisk == null ? "n/d" : money(compliance.avgRisk), "100 $", compliance.avgRisk == null ? null : compliance.avgRisk <= 100],
    ["Hors limite de trades", String(compliance.tradesBeyondLimit), "0", compliance.tradesBeyondLimit === 0],
    ["Jours au-delà de 3", String(compliance.daysBeyondLimit), "0", compliance.daysBeyondLimit === 0],
    ["Après 2 pertes", String(compliance.tradesAfterLossLimit), "0", compliance.tradesAfterLossLimit === 0],
    ["Drawdown max", rValue(-compliance.maxDrawdown, 1), "−6,0 R", compliance.maxDrawdown <= 6],
  ];
  const emotionRows: Array<[string, string, string, boolean | null]> = [
    ["Émotion documentée", percent(compliance.emotionRate), "100 %", compliance.emotionRate === 1],
    ["Calme ou confiant", compliance.calmRate == null ? "n/d" : percent(compliance.calmRate), "80 %", compliance.calmRate == null ? null : compliance.calmRate >= 0.8],
    ["Discipline moyenne", compliance.avgDiscipline == null ? "n/d" : compliance.avgDiscipline.toFixed(1).replace(".", ","), "4,5", compliance.avgDiscipline == null ? null : compliance.avgDiscipline >= 4.5],
    ["FOMO", String(compliance.fomoCount), "0", compliance.fomoCount === 0],
    ["Revenge", String(compliance.revengeCount), "0", compliance.revengeCount === 0],
    ["Peur ou impatience", String(compliance.fearCount), "0", compliance.fearCount === 0],
  ];

  return (
    <div>
      {id === "strategie" ? <StatTable rows={strategyRows} /> : null}
      {id === "risque" ? <StatTable rows={riskRows} /> : null}
      {id === "emotions" ? (
        <div className="space-y-8">
          <StatTable rows={emotionRows} />
          <CountTable rows={emotions} label="Émotion" />
        </div>
      ) : null}
      {id === "erreurs" ? (
        <div className="space-y-8">
          <StatTable
            rows={[[
              "Trades avec une erreur",
              String(compliance.errorCount),
              "0",
              compliance.errorCount === 0,
            ]]}
          />
          <CountTable rows={errors} label="Erreur" />
        </div>
      ) : null}
      {id === "performance" ? (
        <dl className="border-t border-[#E6D6C3]/15">
          {(
            [
              ["Win rate", percent(stats.winRate), "Cible 70 %", targetTone(stats.winRate, 0.7)],
              ["RR moyen des gains", stats.avgWin.toFixed(2).replace(".", ","), "Cible 2,00", targetTone(stats.avgWin, 2)],
              ["Profit factor", stats.profitFactor.toFixed(2).replace(".", ","), "Cible 4,0", targetTone(stats.profitFactor, 4)],
              ["Constance", percent(consistency), constanceNote, targetTone(consistency, 0.8)],
              ["Jours gagnants", percent(sessions.dayWinRate), `${sessions.winDays} / ${sessions.dayCount}`, targetTone(sessions.dayWinRate, 0.6)],
              ["Série max", `${sessions.bestWin} ${sessions.bestWin === 1 ? "gain" : "gains"} · ${sessions.bestLoss} ${sessions.bestLoss === 1 ? "perte" : "pertes"}`, "Record de la période", "text-[#E6D6C3]"],
            ] as const
          ).map(([label, value, note, tone]) => (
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
  );
}

function StatTable({ rows }: { rows: Array<[string, string, string, boolean | null]> }) {
  return (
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
              {ok == null ? <span className="text-[#C9B8A5]/80">—</span> : ok ? <span className="mark-gain rounded-full px-2 py-0.5 text-[11px] font-medium">OK</span> : <span className="mark-loss rounded-full px-2 py-0.5 text-[11px] font-medium">Écart</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function CountTable({
  rows,
  label,
}: {
  rows: ReturnType<typeof groupByLabel>;
  label: string;
}) {
  const active = rows.filter((row) => row.count > 0);
  if (!active.length) {
    return <p className="text-sm text-[#C9B8A5]">Rien n’est noté sur cette période.</p>;
  }
  return (
    <table className="w-full text-left text-sm">
      <thead className="text-[11px] tracking-[0.06em] text-[#C9B8A5]/80 uppercase">
        <tr>
          {[label, "Trades", "Win rate", "R", "Espérance"].map((heading) => (
            <th key={heading} className="py-2 text-right font-medium first:text-left">
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {active.map((row) => (
          <tr key={row.label} className="border-t border-[#E6D6C3]/10">
            <td className="py-2">{row.label}</td>
            <td className="py-2 text-right tabular-nums">{row.count}</td>
            <td className="py-2 text-right tabular-nums">{percent(row.winRate)}</td>
            <td className={`py-2 text-right tabular-nums ${signedTone(row.rrTotal)}`}>{rValue(row.rrTotal, 1)}</td>
            <td className={`py-2 text-right tabular-nums ${signedTone(row.expectancy)}`}>{rValue(row.expectancy)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TradeFocus({ trade }: { trade: Trade }) {
  const read = tradeRead(trade);
  const cells = [
    ["Session", read.inSession ? "Dans le créneau" : "Hors session"],
    ["News", trade.news.trim() || "—"],
    ["SMT", trade.smt || "—"],
    ["IFVG", trade.ifvg || "—"],
    ["RSI", trade.rsi || "—"],
    ["Risque", money(trade.risk)],
    ["Émotion", trade.emotion || "—"],
    ["Erreur", trade.error || "—"],
    ["Discipline", trade.discipline == null ? "—" : `${trade.discipline}/5`],
    ["Trade du jour", String(trade.tradeOfDay)],
  ];
  return (
    <dl className="mt-4 grid border-t border-[#E0742D]/45 sm:grid-cols-2 lg:grid-cols-5">
      {cells.map(([label, value]) => (
        <div key={label} className="border-b border-[#E6D6C3]/10 px-4 py-3 first:pl-0">
          <dt className="text-[10px] tracking-[0.16em] text-[#C9B8A5] uppercase">{label}</dt>
          <dd className="mt-1 text-sm text-[#E6D6C3]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function emotionOk(value: string) {
  const label = value.trim();
  if (!label) return null;
  return label === "Calme" || label === "Confiant";
}

function errorOk(value: string) {
  const label = value.trim();
  if (!label) return null;
  return label === "Aucune";
}

function LoggedPill({ value, ok }: { value: string; ok: boolean | null }) {
  const label = value.trim();
  if (!label || ok == null) return <span className="text-[#C9B8A5]/55">—</span>;
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${ok ? "mark-gain" : "mark-loss"}`}>{label}</span>;
}

function formatDate(value: string) {
  return `${value.slice(8, 10)}/${value.slice(5, 7)}/${value.slice(0, 4)}`;
}

function signedTone(value: number) {
  if (value > 0) return "tone-gain";
  if (value < 0) return "tone-loss";
  return "text-[#E6D6C3]";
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
