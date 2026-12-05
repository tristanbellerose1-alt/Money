"use server";

import { redirect } from "next/navigation";
import { signIn, signOut } from "@/lib/auth";

export type LoginState = { error: string };

export async function loginAction(_state: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const ok = await signIn(email, password);
  if (!ok) return { error: "Courriel ou mot de passe incorrect." };
  redirect("/portail");
}

export async function logoutAction() {
  await signOut();
  redirect("/login");
}
