"use client";

import { useState, type FormEvent } from "react";

const storageKey = "money-founding-note";

type Note = {
  name: string;
  email: string;
  city: string;
  focus: string;
};

export function WaitlistForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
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
      setError("A name and a valid email are required.");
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
          Kept on this device. Nothing was sent.
        </p>
        <p className="mt-3">
          {note.name}, the founding list is not open yet. This does not confirm a place.
        </p>
      </div>
    );
  }

  const field = `w-full border bg-transparent px-3 py-3 text-sm outline-none ${
    dark
      ? "border-white/20 text-ivory placeholder:text-mist/70"
      : "border-ink/20 text-ink placeholder:text-muted"
  }`;

  return (
    <form onSubmit={onSubmit} className="max-w-xl" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>Name</span>
          <input name="name" autoComplete="name" required className={`${field} mt-2`} />
        </label>
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className={`${field} mt-2`}
          />
        </label>
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>City</span>
          <input name="city" autoComplete="address-level2" className={`${field} mt-2`} />
        </label>
        <label className="block text-sm">
          <span className={dark ? "text-mist" : "text-muted"}>What you trade</span>
          <input name="focus" className={`${field} mt-2`} />
        </label>
      </div>
      <button type="submit" className={`mt-5 ${dark ? "pill" : "pill pill-ink"}`}>
        Join the waitlist
      </button>
      {error ? (
        <p className={`mt-3 text-sm ${dark ? "text-ivory" : "text-ink"}`} role="alert">
          {error}
        </p>
      ) : (
        <p className={`mt-4 text-sm leading-6 ${dark ? "text-mist" : "text-muted"}`}>
          Nothing is sent. The founding list is not open yet, so this does not
          confirm a place.
        </p>
      )}
    </form>
  );
}
