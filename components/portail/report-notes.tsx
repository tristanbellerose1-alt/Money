"use client";

import { useEffect, useState } from "react";
import { addNote, listNotes, removeNote } from "@/lib/mentor-actions";
import type { MentorNote } from "@/lib/mentor";
import { usePortal } from "@/components/portail/portal-context";

export function ReportNotes({ kind, periodId, periodLabel }: { kind: "week" | "month"; periodId: string | null; periodLabel: string }) {
  const { email, subject } = usePortal();
  const member = subject ?? email;
  const place = periodId ? `rapport:${kind}:${periodId}` : `rapport:${kind}`;
  const label = periodLabel || (kind === "week" ? "Semaine" : "Mois");
  const [notes, setNotes] = useState<MentorNote[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!member) return;
    let cancelled = false;
    listNotes(member, place).then((result) => {
      if (cancelled) return;
      setNotes(result.notes);
      setError(result.error);
    });
    return () => {
      cancelled = true;
    };
  }, [member, place]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!member || pending) return;
    setPending(true);
    const result = await addNote(member, place, label, draft);
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setDraft("");
    setError("");
    setNotes((current) => [result.note, ...current.filter((note) => note.id !== result.note.id)]);
  }

  async function remove(id: string) {
    await removeNote(id);
    setNotes((current) => current.filter((note) => note.id !== id));
  }

  return (
    <section className="border-t border-[#E0742D]/55 pt-8">
      <p className="text-[11px] tracking-[0.2em] text-[#E0742D] uppercase">Commentaires</p>
      <h2 className="mt-3 text-2xl font-medium tracking-[-0.03em]">{label}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
        {subject
          ? "Notes sur le rapport de ce membre. Elles restent attachées à la période affichée."
          : "Notes sur ton propre rapport. Elles restent attachées à la période affichée."}
      </p>

      <ul className="mt-8 space-y-6">
        {notes.map((note) => (
          <li key={note.id} className="border-t border-[#E6D6C3]/15 pt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-[11px] tracking-[0.14em] text-[#C9B8A5] uppercase">{formatStamp(note.createdAt)}</p>
              <button type="button" className="text-sm text-[#C9B8A5] hover:text-[#E6D6C3]" onClick={() => void remove(note.id)}>
                Retirer
              </button>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed whitespace-pre-wrap text-[#E6D6C3]">{note.body}</p>
          </li>
        ))}
      </ul>
      {notes.length === 0 ? <p className="mt-6 text-sm text-[#C9B8A5]">Aucun commentaire sur cette période.</p> : null}

      <form onSubmit={submit} className="mt-8 max-w-3xl">
        <label className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase" htmlFor="report-note">
          Nouveau commentaire
        </label>
        <textarea
          id="report-note"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={4}
          maxLength={2000}
          placeholder="Ce que tu retiens de la période, et ce que le membre peut ajuster."
          className="mt-3 w-full rounded-xl border border-[#E6D6C3]/15 bg-[#10141c]/70 px-3 py-2 text-sm text-[#E6D6C3] outline-none focus:border-[#E0742D]"
        />
        {error ? <p className="mt-3 text-sm text-[#e06b62]">{error}</p> : null}
        <button
          type="submit"
          disabled={pending || !draft.trim()}
          className="mt-4 rounded-full bg-[#E0742D] px-5 py-2.5 text-sm font-medium text-[#161A22] hover:bg-[#c96324] disabled:opacity-50"
        >
          Ajouter
        </button>
      </form>
    </section>
  );
}

function formatStamp(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-CA", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
