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
        className={`max-w-xl border-t px-0 py-8 text-[15px] leading-7 ${
          dark ? "border-ivory/20 text-ivory/60" : "border-ink/15 text-muted"
        }`}
      >
        <p className={`text-[19px] font-light ${dark ? "text-ivory" : "text-ink"}`}>
          {t.form.kept}
        </p>
        <p className="mt-3">{t.form.notOpen.replace("{name}", note.name)}</p>
      </div>
    );
  }

  const field = `w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[17px] font-light outline-none transition-colors duration-500 ${
    dark ? "border-ivory/25 text-ivory focus:border-ivory" : "border-ink/20 text-ink focus:border-ink"
  }`;
  const label = `eyebrow ${dark ? "text-ivory/50" : "text-muted"}`;

  return (
    <form onSubmit={onSubmit} className="max-w-xl" noValidate>
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{t.form.name}</span>
          <input name="name" autoComplete="name" required className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className={label}>{t.form.email}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className={`${field} mt-2`}
          />
        </label>
        <label className="block">
          <span className={label}>{t.form.city}</span>
          <input name="city" autoComplete="address-level2" className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className={label}>{t.form.focus}</span>
          <input name="focus" className={`${field} mt-2`} />
        </label>
      </div>
      <button type="submit" className={`btn mt-10 ${dark ? "btn-light" : "btn-solid"}`}>
        {t.form.submit}
        <span className="arrow" aria-hidden>
          →
        </span>
      </button>
      {error ? (
        <p className={`mt-4 text-[13px] ${dark ? "text-ivory" : "text-ink"}`} role="alert">
          {error}
        </p>
      ) : (
        <p className={`mt-5 max-w-md text-[13px] leading-relaxed ${dark ? "text-ivory/45" : "text-mist"}`}>
          {t.form.note}
        </p>
      )}
    </form>
  );
}
