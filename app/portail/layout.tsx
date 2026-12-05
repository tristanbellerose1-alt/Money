import type { Metadata } from "next";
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

  return <PortailShell email={session.email}>{children}</PortailShell>;
}
