import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

const MEMBER_EMAIL = "tristanbellerose1@gmail.com";
const PASSWORD_SHA256 = "08d0614a3686a7e9b8c12ea744d5430b5d4262613f4c197aca3d5843aea65c07";
const SESSION_SECRET = "orchestra-portail-7c1e9b4a6d2f8053";
const COOKIE = "orchestra_session";
const MAX_AGE = 60 * 60 * 24 * 14;

export type Session = { email: string };

function sign(payload: string) {
  return createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
}

export async function signIn(email: string, password: string) {
  const emailOk = email.trim().toLowerCase() === MEMBER_EMAIL;
  const hash = createHash("sha256").update(password).digest();
  const expected = Buffer.from(PASSWORD_SHA256, "hex");
  const passwordOk = hash.length === expected.length && timingSafeEqual(hash, expected);
  if (!emailOk || !passwordOk) return false;

  const payload = Buffer.from(
    JSON.stringify({ email: MEMBER_EMAIL, exp: Date.now() + MAX_AGE * 1000 }),
  ).toString("base64url");
  const jar = await cookies();
  jar.set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
  return true;
}

export async function signOut() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function getSession(): Promise<Session | null> {
  await connection();
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      email?: string;
      exp?: number;
    };
    if (!data.email || !data.exp || data.exp < Date.now()) return null;
    return { email: data.email };
  } catch {
    return null;
  }
}
