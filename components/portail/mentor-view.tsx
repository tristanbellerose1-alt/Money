"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { linkMember, listMembers, unlinkMember, type MemberCard } from "@/lib/mentor-actions";
import { fieldClass } from "@/components/portail/ui";

export function MentorView() {
  const [members, setMembers] = useState<MemberCard[]>([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [ready, setReady] = useState(false);

  async function reload() {
    setMembers(await listMembers());
    setReady(true);
  }

  useEffect(() => {
    let cancelled = false;
    listMembers().then((rows) => {
      if (cancelled) return;
      setMembers(rows);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    const result = await linkMember(email, name);
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setEmail("");
    setName("");
    setError("");
    await reload();
  }

  async function unlink(member: MemberCard) {
    if (!window.confirm(`Retirer le lien avec ${member.name} ? Le journal reste conservé si tu le relies.`)) return;
    await unlinkMember(member.email);
    await reload();
  }

  return (
    <div className="space-y-14">
      <header>
        <p className="text-[11px] tracking-[0.2em] text-[#C9B8A5] uppercase">Mentor</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-[-0.03em] sm:text-4xl">Lier un membre.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#C9B8A5]">
          Le compte lié ouvre son journal complet, sans le livre de démonstration. Les commentaires se posent ensuite dans ses rapports, sur la semaine ou le mois affiché.
        </p>
      </header>

      <form onSubmit={submit} className="grid max-w-3xl gap-4 border-t border-[#E0742D]/55 pt-8 sm:grid-cols-2">
        <label className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">
          Courriel
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="off"
            className={fieldClass}
          />
        </label>
        <label className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">
          Nom
          <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="off" className={fieldClass} />
        </label>
        <div className="sm:col-span-2">
          {error ? <p className="mb-4 text-sm text-[#e06b62]">{error}</p> : null}
          <button
            type="submit"
            disabled={pending}
            className="rounded-full bg-[#E0742D] px-5 py-2.5 text-sm font-medium text-[#161A22] hover:bg-[#c96324] disabled:opacity-50"
          >
            Lier le compte
          </button>
        </div>
      </form>

      <section>
        <h2 className="text-[11px] tracking-[0.2em] text-[#C9B8A5] uppercase">Comptes liés</h2>
        {ready && members.length === 0 ? (
          <p className="mt-6 text-sm text-[#C9B8A5]">Aucun membre lié. Le journal d’un nouveau compte commence vide.</p>
        ) : (
          <ul className="mt-6 divide-y divide-[#E6D6C3]/10 border-t border-[#E6D6C3]/15">
            {members.map((member) => (
              <li key={member.email} className="flex flex-wrap items-end justify-between gap-4 py-5">
                <div>
                  <p className="text-lg font-medium text-[#E6D6C3]">{member.name}</p>
                  <p className="mt-1 text-sm text-[#C9B8A5]">{member.email}</p>
                  <p className="mt-2 text-sm text-[#C9B8A5]">
                    {countLabel(member.trades, "trade", "trades")} · {countLabel(member.comments, "commentaire", "commentaires")}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <Link href={`/portail/journal?membre=${encodeURIComponent(member.email)}`} className="text-[#E0742D] hover:text-[#E6D6C3]">
                    Journal
                  </Link>
                  <Link href={`/portail/rapports?membre=${encodeURIComponent(member.email)}`} className="text-[#E0742D] hover:text-[#E6D6C3]">
                    Rapports
                  </Link>
                  <button type="button" className="text-[#C9B8A5] hover:text-[#E6D6C3]" onClick={() => void unlink(member)}>
                    Retirer
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function countLabel(count: number, one: string, many: string) {
  return `${count} ${count > 1 ? many : one}`;
}
