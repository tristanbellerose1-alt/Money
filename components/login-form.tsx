"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/lib/auth-actions";

const initial: LoginState = { error: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);

  return (
    <form action={action} className="mt-8 max-w-md space-y-5">
      <label className="block">
        <span className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">Courriel</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="mt-2 w-full rounded-lg border border-[#E6D6C3]/25 bg-[#222732] px-4 py-3 text-sm text-[#E6D6C3] outline-none placeholder:text-[#C9B8A5]/50 focus:border-[#E0742D]"
          placeholder="vous@courriel.com"
        />
      </label>
      <label className="block">
        <span className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">Mot de passe</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 w-full rounded-lg border border-[#E6D6C3]/25 bg-[#222732] px-4 py-3 text-sm text-[#E6D6C3] outline-none focus:border-[#E0742D]"
        />
      </label>
      {state.error ? <p className="text-sm text-[#E07A5F]">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-[#E0742D] px-6 py-3 text-sm font-medium text-[#161A22] transition hover:bg-[#c96324] disabled:opacity-60"
      >
        {pending ? "Connexion…" : "Connexion"}
      </button>
    </form>
  );
}
