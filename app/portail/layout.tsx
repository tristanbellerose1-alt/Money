import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { PortailShell } from "@/components/portail/shell";
import { getSession } from "@/lib/auth";

export const instant = false;

export const metadata: Metadata = {
  title: { absolute: "Journal — Modelisys" },
  robots: { index: false, follow: false },
};

export default async function PortailLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#161A22]" />}>
      <PortailShell email={session.email}>{children}</PortailShell>
    </Suspense>
  );
}
