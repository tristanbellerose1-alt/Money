"use client";

import { useState, type FormEvent } from "react";
import { useCopy } from "@/components/language";

const storageKey = "money-founding-note";

type Note = {
  name: string;
  email: string;
  city: string;
  focus: string;
};

export function WaitlistForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { t } = useCopy();
  const dark = tone === "dark";
  const [note, setNote] = useState<Note | null>(null);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Note = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      city: String(data.get("city") ?? "").trim(),
      focus: String(data.get("focus") ?? "").trim(),
    };
    if (!next.name || !next.email.includes("@")) {
      setError(t.form.error);
      return;
    }
    window.sessionStorage.setItem(storageKey, JSON.stringify(next));
    setError("");
    setNote(next);
  }

  if (note) {
    return (
      <div
        role="status"
        className={`max-w-xl border px-5 py-6 text-[15px] leading-7 ${
          dark ? "border-white/15 text-mist" : "border-ink/15 text-muted"
        }`}
      >
        <p className={dark ? "text-ivory" : "text-ink"}>
          {t.form.kept}
        </p>
        <p className="mt-3">{t.form.notOpen.replace("{name}", note.name)}</p>
      </div>
    );
  }

  const field = `w-full border-0 border-b bg-transparent px-0 py-3 text-sm outline-none transition-colors ${
    dark
      ? "border-white/25 text-ivory placeholder:text-mist/70 focus:border-blue"
      : "border-ink/20 text-ink placeholder:text-muted focus:border-blue"
  }`;

  return (
    <form onSubmit={onSubmit} className="max-w-xl" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>{t.form.name}</span>
          <input name="name" autoComplete="name" required className={`${field} mt-2`} />
        </label>
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>{t.form.email}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className={`${field} mt-2`}
          />
        </label>
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>{t.form.city}</span>
          <input name="city" autoComplete="address-level2" className={`${field} mt-2`} />
        </label>
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>{t.form.focus}</span>
          <input name="focus" className={`${field} mt-2`} />
        </label>
      </div>
      <button type="submit" className={`mt-5 ${dark ? "pill" : "pill pill-ink"}`}>
        {t.form.submit}
      </button>
      {error ? (
        <p className={`mt-3 text-sm ${dark ? "text-ivory" : "text-ink"}`} role="alert">
          {error}
        </p>
      ) : (
        <p className={`mt-4 text-sm leading-6 ${dark ? "text-mist" : "text-muted"}`}>
          {t.form.note}
        </p>
      )}
    </form>
  );
}
