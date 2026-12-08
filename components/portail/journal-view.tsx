"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ModeSwitch, type BookFilter } from "@/components/portail/mode-switch";
import { Field, fieldClass } from "@/components/portail/ui";
import { deleteTradePhoto, loadTradePhoto, readTradePhoto, saveTradePhoto } from "@/components/portail/trade-photos";
import { draftFromTrade, emptyDraft, todayStamp, useTrades, type TradeDraft } from "@/components/portail/use-trades";
import { EMOTIONS, ERRORS, RULES, money, rValue, sortTrades } from "@/lib/journal/stats";
import type { Direction, JournalMode, Outcome, Trade, YesNo } from "@/lib/journal/types";

export function JournalView() {
  const router = useRouter();
  const { trades, addTrade, updateTrade, removeTrade, hiddenCount, restoreHidden, readonly, denied } = useTrades();
  const formRef = useRef<HTMLFormElement>(null);
  const openedTrade = useRef(false);
  const [mode, setMode] = useState<BookFilter>("backtest");
  const [dayFilter, setDayFilter] = useState("");
  const [query, setQuery] = useState("");
  const [outcome, setOutcome] = useState<"ALL" | Outcome>("ALL");
  const [editing, setEditing] = useState<number | null>(null);
  const [form, setForm] = useState<TradeDraft>(() => ({ ...emptyDraft(), date: "" }));
  const [photo, setPhoto] = useState("");
  const [photoChanged, setPhotoChanged] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const photoRequest = useRef(0);

  useEffect(() => {
    setForm((current) => (current.date ? current : { ...current, date: todayStamp() }));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const day = params.get("date") ?? "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(day)) setDayFilter((current) => (current === day ? current : day));
    const id = Number(params.get("trade"));
    if (readonly || !id || openedTrade.current) return;
    const trade = trades.find((item) => item.id === id);
    if (!trade) return;
    openedTrade.current = true;
    setMode(trade.mode);
    void edit(trade);
  }, [trades, readonly]);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return sortTrades(
      trades.filter((trade) => {
        if (dayFilter) {
          if (trade.date !== dayFilter) return false;
        } else if (trade.mode !== mode) return false;
        if (outcome !== "ALL" && trade.outcome !== outcome) return false;
        if (!needle) return true;
        return [trade.ticker, trade.month, trade.weekday, trade.detail, trade.emotion, trade.error, trade.news]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      }),
    ).reverse();
  }, [trades, mode, query, outcome, dayFilter]);

  const planned = form.slTicks > 0 ? form.tpTicks / form.slTicks : 0;
  const setup =
    form.smt && form.ifvg && form.rsi ? (form.smt === "Oui" && form.ifvg === "Oui" && form.rsi === "Oui" ? "Oui" : "Non") : "—";

  function patch(partial: Partial<TradeDraft>) {
    setForm((current) => ({ ...current, ...partial }));
  }

  async function onPhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      setPhoto(await readTradePhoto(file));
      setPhotoChanged(true);
      setPhotoError("");
    } catch {
      setPhotoError("Cette image ne peut pas être lue.");
    }
  }

  function clearPhoto() {
    setPhoto("");
    setPhotoChanged(true);
    setPhotoError("");
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.date || !form.ticker.trim()) return;
    const id = editing ?? addTrade(form);
    if (editing != null) updateTrade(editing, form);
    try {
      if (photo) await saveTradePhoto(id, photo);
      else if (photoChanged) await deleteTradePhoto(id);
    } catch {
      setEditing(id);
      setPhotoError("La photo n'a pas pu être enregistrée.");
      return;
    }
    setForm(emptyDraft());
    setPhoto("");
    setPhotoChanged(false);
    setPhotoError("");
    setEditing(null);
    setMode(form.mode);
  }

  async function edit(trade: Trade) {
    const request = ++photoRequest.current;
    setEditing(trade.id);
    setForm(draftFromTrade(trade));
    setPhoto("");
    setPhotoChanged(false);
    setPhotoError("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    const stored = await loadTradePhoto(trade.id);
    if (photoRequest.current !== request) return;
    setPhoto(stored ?? "");
  }

  function remove(trade: Trade) {
    if (!window.confirm(`Retirer le trade ${trade.ticker} du ${trade.date} ?`)) return;
    removeTrade(trade.id);
    void deleteTradePhoto(trade.id);
    if (editing === trade.id) {
      setEditing(null);
      setForm(emptyDraft());
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] tracking-[0.2em] text-[#E0742D] uppercase">Journal</p>
          <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em]">{readonly ? "Journal du membre" : "Saisir un trade"}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
            {readonly
              ? "Lecture seule. Ce livre ne reprend pas les trades de démonstration, seulement ceux du compte lié."
              : "Les mêmes colonnes que le classeur : résultat, checklist SMT / IFVG / RSI, risque et psychologie. Les trades ajoutés ou modifiés restent dans ce navigateur."}
          </p>
        </div>
        <ModeSwitch mode={mode} onChange={setMode} />
      </header>

      {denied ? (
        <p className="border-t border-[#E6D6C3]/15 pt-6 text-sm text-[#C9B8A5]">Ce compte n’est pas lié. Le journal reste fermé.</p>
      ) : null}

      {readonly ? null : (
      <form ref={formRef} onSubmit={submit} className="border-t border-[#E6D6C3]/15 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-medium">{editing == null ? "Nouveau trade" : `Modifier le trade ${editing}`}</h2>
          <p className="text-xs text-[#C9B8A5]">
            RR prévu {planned ? planned.toFixed(2).replace(".", ",") : "—"} · P&L {money(form.r * (form.risk || RULES.risk))} · Setup {setup}
          </p>
        </div>

        <Section title="Identification">
          <Field label="Date">
            <input required type="date" value={form.date} onChange={(event) => patch({ date: event.target.value })} className={fieldClass} />
          </Field>
          <Field label="Heure">
            <input required type="time" value={form.time} onChange={(event) => patch({ time: event.target.value })} className={fieldClass} />
          </Field>
          <Field label="Ticker">
            <input required value={form.ticker} onChange={(event) => patch({ ticker: event.target.value })} className={fieldClass} />
          </Field>
          <Field label="Livre">
            <select value={form.mode} onChange={(event) => patch({ mode: event.target.value as JournalMode })} className={fieldClass}>
              <option value="live">Réel</option>
              <option value="backtest">Backtest</option>
            </select>
          </Field>
        </Section>

        <Section title="Résultat">
          <Field label="Direction">
            <select value={form.direction} onChange={(event) => patch({ direction: event.target.value as Direction })} className={fieldClass}>
              <option>Long</option>
              <option>Short</option>
            </select>
          </Field>
          <Field label="Résultat">
            <select
              value={form.outcome}
              onChange={(event) => {
                const next = event.target.value as Outcome;
                patch({ outcome: next, r: next === "WIN" ? 2 : next === "LOSS" ? -1 : 0 });
              }}
              className={fieldClass}
            >
              <option value="WIN">WIN</option>
              <option value="LOSS">LOSS</option>
              <option value="BE">BE</option>
            </select>
          </Field>
          <Field label="R réalisé">
            <input required type="number" step="0.1" value={form.r} onChange={(event) => patch({ r: Number(event.target.value) })} className={fieldClass} />
          </Field>
          <Field label="Stop (ticks)">
            <input type="number" min="0" step="1" value={form.slTicks} onChange={(event) => patch({ slTicks: Number(event.target.value) })} className={fieldClass} />
          </Field>
          <Field label="Cible (ticks)">
            <input type="number" min="0" step="1" value={form.tpTicks} onChange={(event) => patch({ tpTicks: Number(event.target.value) })} className={fieldClass} />
          </Field>
          <Field label="News">
            <input value={form.news} onChange={(event) => patch({ news: event.target.value })} placeholder="Vide si aucune" className={fieldClass} />
          </Field>
        </Section>

        <Section title="Checklist">
          <YesField label="SMT" value={form.smt} onChange={(smt) => patch({ smt })} />
          <YesField label="IFVG" value={form.ifvg} onChange={(ifvg) => patch({ ifvg })} />
          <YesField label="RSI" value={form.rsi} onChange={(rsi) => patch({ rsi })} />
        </Section>

        <Section title="Risque et psychologie">
          <Field label="Risque $">
            <input required type="number" min="1" step="1" value={form.risk} onChange={(event) => patch({ risk: Number(event.target.value) })} className={fieldClass} />
          </Field>
          <Field label="Émotion">
            <select value={form.emotion} onChange={(event) => patch({ emotion: event.target.value })} className={fieldClass}>
              <option value="">—</option>
              {EMOTIONS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Erreur">
            <select value={form.error} onChange={(event) => patch({ error: event.target.value })} className={fieldClass}>
              <option value="">—</option>
              {ERRORS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Discipline /5">
            <input
              type="number"
              min="0"
              max="5"
              step="0.5"
              value={form.discipline}
              onChange={(event) => patch({ discipline: event.target.value })}
              className={fieldClass}
            />
          </Field>
          <Field label="Note" wide>
            <input value={form.detail} onChange={(event) => patch({ detail: event.target.value })} className={fieldClass} />
          </Field>
        </Section>

        <Section title="Capture">
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-[10px] tracking-[0.18em] text-[#C9B8A5] uppercase">Photo du trade</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label className="cursor-pointer rounded-full border border-[#E0742D]/50 px-4 py-2 text-sm text-[#E6D6C3] hover:border-[#E0742D]">
                {photo ? "Remplacer la photo" : "Ajouter une photo"}
                <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={onPhoto} />
              </label>
              {photo ? (
                <button type="button" onClick={clearPhoto} className="text-sm text-[#C9B8A5] hover:text-[#E6D6C3]">
                  Retirer
                </button>
              ) : null}
            </div>
            {photoError ? <p className="mt-3 text-sm text-[#e06b62]">{photoError}</p> : null}
            {photo ? (
              <img src={photo} alt="Aperçu de la capture du trade" className="mt-4 max-h-72 w-full object-contain" />
            ) : (
              <p className="mt-3 text-sm text-[#C9B8A5]">Aucune photo. Elle reste dans ce navigateur et s’affiche dans le sommaire du tableau de bord.</p>
            )}
          </div>
        </Section>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="rounded-full bg-[#E0742D] px-5 py-2.5 text-sm font-medium text-[#161A22] hover:bg-[#c96324]">
            {editing == null ? "Enregistrer le trade" : "Mettre à jour"}
          </button>
          {editing != null ? (
            <button
              type="button"
              className="rounded-full border border-[#E6D6C3]/30 px-5 py-2.5 text-sm text-[#E6D6C3]"
              onClick={() => {
                photoRequest.current += 1;
                setEditing(null);
                setForm(emptyDraft());
                setPhoto("");
                setPhotoChanged(false);
                setPhotoError("");
              }}
            >
              Annuler
            </button>
          ) : null}
        </div>
      </form>
      )}

      {dayFilter ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E0742D]/45 pt-4">
          <p className="text-sm text-[#E6D6C3]">Trades du {dayFilter.slice(8)}/{dayFilter.slice(5, 7)}/{dayFilter.slice(0, 4)}</p>
          <button
            type="button"
            className="text-[11px] tracking-[0.14em] text-[#E0742D] uppercase"
            onClick={() => {
              setDayFilter("");
              const next = new URLSearchParams(window.location.search);
              next.delete("date");
              next.delete("trade");
              const query = next.toString();
              router.replace(query ? `/portail/journal?${query}` : "/portail/journal");
            }}
          >
            Tout le journal
          </button>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Rechercher un ticker, une note, une émotion…"
          className="w-full max-w-md rounded-xl border border-[#E6D6C3]/15 bg-[#10141c]/70 px-3 py-2 text-sm text-[#E6D6C3] outline-none"
          aria-label="Rechercher"
        />
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={outcome}
            onChange={(event) => setOutcome(event.target.value as "ALL" | Outcome)}
            className="rounded-xl border border-[#E6D6C3]/15 bg-[#10141c]/70 px-3 py-2 text-sm text-[#E6D6C3]"
            aria-label="Résultat"
          >
            <option value="ALL">Tous les résultats</option>
            <option value="WIN">WIN</option>
            <option value="LOSS">LOSS</option>
            <option value="BE">BE</option>
          </select>
          <p className="text-sm text-[#C9B8A5]">
            {rows.length} trade{rows.length > 1 ? "s" : ""}
          </p>
          {hiddenCount > 0 ? (
            <button type="button" className="text-sm text-[#E0742D]" onClick={restoreHidden}>
              Réafficher {hiddenCount} trade{hiddenCount > 1 ? "s" : ""} retiré{hiddenCount > 1 ? "s" : ""}
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-10 overflow-x-auto border-t border-[#E6D6C3]/15 pt-6">
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead className="text-[11px] tracking-[0.12em] text-[#C9B8A5] uppercase">
            <tr>
              {["Date", "Heure", "Ticker", "Dir.", "Résultat", "R", "P&L", "RR prévu", "SMT", "IFVG", "RSI", "Émotion", ...(readonly ? [] : [""])].map((label) => (
                <th key={label || "actions"} className="px-3 py-3 font-medium">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((trade) => (
              <tr key={trade.id} className="border-t border-[#E6D6C3]/10">
                <td className="px-3 py-3">{trade.date}</td>
                <td className="px-3 py-3">{trade.time}</td>
                <td className="px-3 py-3">{trade.ticker}</td>
                <td className="px-3 py-3">{trade.direction}</td>
                <td className={`px-3 py-3 ${trade.outcome === "LOSS" ? "text-[#e07a5f]" : ""}`}>{trade.outcome}</td>
                <td className="px-3 py-3 tabular-nums">{rValue(trade.r, 1)}</td>
                <td className="px-3 py-3 tabular-nums">{money(trade.pnl)}</td>
                <td className="px-3 py-3 tabular-nums">{trade.plannedRr ? trade.plannedRr.toFixed(2).replace(".", ",") : "—"}</td>
                <td className="px-3 py-3">{trade.smt || "—"}</td>
                <td className="px-3 py-3">{trade.ifvg || "—"}</td>
                <td className="px-3 py-3">{trade.rsi || "—"}</td>
                <td className="px-3 py-3">{trade.emotion || "—"}</td>
                {readonly ? null : (
                  <td className="px-3 py-3 text-right">
                    <button type="button" className="text-[#E0742D]" onClick={() => edit(trade)}>
                      Modifier
                    </button>
                    <button type="button" className="ml-3 text-[#C9B8A5]" onClick={() => remove(trade)}>
                      Retirer
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-6">
      <legend className="text-[11px] tracking-[0.16em] text-[#E0742D] uppercase">{title}</legend>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </fieldset>
  );
}

function YesField({ label, value, onChange }: { label: string; value: YesNo; onChange: (value: YesNo) => void }) {
  return (
    <Field label={label}>
      <select value={value} onChange={(event) => onChange(event.target.value as YesNo)} className={fieldClass}>
        <option value="">—</option>
        <option value="Oui">Oui</option>
        <option value="Non">Non</option>
      </select>
    </Field>
  );
}
