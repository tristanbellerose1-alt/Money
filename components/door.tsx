"use client";

import { useEffect, useState } from "react";
import { Mark } from "@/components/logo";

export function Door() {
  const [live, setLive] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLive(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  if (!live) return null;

  return (
    <div className="door" aria-hidden="true">
      <div className="door-panel door-panel-top" />
      <div className="door-panel door-panel-bottom" />
      <div className="door-mark">
        <Mark className="h-14 w-14 text-ivory" />
        <span className="mt-5 font-serif text-[15px] tracking-[0.22em] text-ivory">MONEY</span>
        <span className="mt-2 font-mono text-[10px] tracking-[0.32em] text-blue">CLUB</span>
      </div>
    </div>
  );
}
