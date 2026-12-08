"use client";

import { createContext, useContext } from "react";
import { useSearchParams } from "next/navigation";
import { memberEmail } from "@/lib/mentor";

type PortalState = { email: string; subject: string | null };

const PortalContext = createContext<PortalState>({ email: "", subject: null });

export function PortalProvider({ email, children }: { email: string; children: React.ReactNode }) {
  const subject = memberEmail(useSearchParams().get("membre"));
  return <PortalContext.Provider value={{ email, subject }}>{children}</PortalContext.Provider>;
}

export function usePortal() {
  return useContext(PortalContext);
}
