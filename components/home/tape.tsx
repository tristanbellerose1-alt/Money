"use client";

import { useCopy } from "@/components/language";

export function Tape() {
  const { t } = useCopy();
  const items = [...t.tape.items, ...t.tape.items];

  return (
    <div className="relative border-t border-white/15 bg-ink/80">
      <p className="sr-only">{t.tape.label}</p>
      <div className="overflow-hidden">
        <div className="tape py-3">
          {items.map((item, index) => (
            <span key={`${item}-${index}`} className="inline-flex items-center gap-6 px-4 text-sm text-ivory">
              <span className="h-1.5 w-1.5 bg-blue" aria-hidden />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
