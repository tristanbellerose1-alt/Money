import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { getSession } from "@/lib/auth";

export const instant = false;

export const metadata: Metadata = {
  title: { absolute: "Connexion — Modelisys" },
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/portail");

  return (
    <main className="min-h-screen bg-[#161A22] text-[#E6D6C3]">
      <header className="flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          modelisys<span className="text-[#E0742D]">.</span>
        </Link>
        <Link
          href="/"
          className="rounded-full border border-[#E6D6C3]/40 px-4 py-2 text-sm text-[#E6D6C3] transition hover:bg-[#E6D6C3] hover:text-[#222732]"
        >
          Retour à l’accueil
        </Link>
      </header>

      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 py-12 sm:px-10 lg:grid-cols-[minmax(0,32rem)_1fr] lg:px-16 lg:py-20">
        <section>
          <p className="text-[11px] tracking-[0.2em] text-[#E0742D] uppercase">Espace membre</p>
          <h1 className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Journal de trading</h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#C9B8A5]">
            Le tableau de bord, le journal et la stratégie du classeur, dans le même univers que l’accueil.
          </p>
          <LoginForm />
        </section>
        <section className="hidden border-l border-[#E6D6C3]/15 pl-16 lg:block">
          <p className="max-w-md text-3xl font-medium leading-snug tracking-[-0.03em]">
            Moins de trades, de meilleure qualité.
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#C9B8A5]">
            SMT, IFVG et RSI. Le plan se juge sur la série, pas sur un seul résultat.
          </p>
        </section>
      </div>
    </main>
  );
}
