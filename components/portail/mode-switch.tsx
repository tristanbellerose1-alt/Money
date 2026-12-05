"use client";

import type { JournalMode } from "@/lib/journal/types";

export type BookFilter = JournalMode;

const options: Array<{ id: BookFilter; label: string }> = [
  { id: "backtest", label: "Backtest" },
  { id: "live", label: "Réel" },
];

export function ModeSwitch({
  mode,
  onChange,
}: {
  mode: BookFilter;
  onChange: (mode: BookFilter) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-[#E6D6C3]/15 bg-black/25 p-1" role="group" aria-label="Livre de trades">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          className={`rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase ${
            mode === option.id ? "bg-[#E0742D] text-[#161A22]" : "text-[#C9B8A5] hover:text-[#E6D6C3]"
          }`}
          aria-pressed={mode === option.id}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
