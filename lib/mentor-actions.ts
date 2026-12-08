"use server";

import { bookOf, createNote, readPortal, updatePortal } from "@/lib/mentor-store";
import { getSession } from "@/lib/auth";
import type { JournalBook } from "@/lib/journal/book";
import { memberEmail, type MentorNote } from "@/lib/mentor";

export type MemberCard = {
  email: string;
  name: string;
  linkedAt: string;
  trades: number;
  comments: number;
};

export type NoteResult = { ok: true; note: MentorNote } | { ok: false; error: string };

const PLACE = /^rapport:(week|month)(?::[a-z0-9-]{1,40})?$/;

async function sessionEmail() {
  const session = await getSession();
  return session?.email ?? null;
}

function displayName(email: string, name: string) {
  const trimmed = name.trim().replace(/\s+/g, " ").slice(0, 80);
  if (trimmed) return trimmed;
  const local = email.split("@")[0] ?? email;
  return local.slice(0, 80);
}

export async function listMembers(): Promise<MemberCard[]> {
  if (!(await sessionEmail())) return [];
  const store = await readPortal();
  return store.links.map((link) => ({
    email: link.email,
    name: link.name,
    linkedAt: link.linkedAt,
    trades: bookOf(store, link.email).added.length,
    comments: store.comments.filter((note) => note.memberEmail === link.email).length,
  }));
}

export async function linkMember(email: string, name: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const mentor = await sessionEmail();
  if (!mentor) return { ok: false, error: "Session requise." };
  const member = memberEmail(email);
  if (!member) return { ok: false, error: "Indique un courriel valide." };
  if (member === mentor) return { ok: false, error: "Ce courriel est déjà le tien." };
  const taken = await updatePortal((store) => {
    if (store.links.some((link) => link.email === member)) return true;
    store.links.push({ email: member, name: displayName(member, name), linkedAt: new Date().toISOString() });
    return false;
  });
  if (taken) return { ok: false, error: "Ce compte est déjà lié." };
  return { ok: true };
}

export async function unlinkMember(email: string) {
  const mentor = await sessionEmail();
  const member = memberEmail(email);
  if (!mentor || !member) return;
  await updatePortal((store) => {
    store.links = store.links.filter((link) => link.email !== member);
  });
}

export async function getMemberBook(
  email: string,
): Promise<{ ok: true; name: string; book: JournalBook } | { ok: false }> {
  const mentor = await sessionEmail();
  const member = memberEmail(email);
  if (!mentor || !member || member === mentor) return { ok: false };
  const store = await readPortal();
  const link = store.links.find((item) => item.email === member);
  if (!link) return { ok: false };
  return { ok: true, name: link.name, book: bookOf(store, member) };
}

export async function listNotes(email: string, place: string): Promise<{ notes: MentorNote[]; error: string }> {
  const mentor = await sessionEmail();
  const member = memberEmail(email);
  if (!mentor || !member || !PLACE.test(place)) return { notes: [], error: "" };
  const store = await readPortal();
  if (member !== mentor && !store.links.some((link) => link.email === member)) {
    return { notes: [], error: "Ce compte n’est pas lié." };
  }
  const notes = store.comments
    .filter((note) => note.memberEmail === member && note.place === place)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { notes, error: "" };
}

export async function addNote(email: string, place: string, label: string, body: string): Promise<NoteResult> {
  const mentor = await sessionEmail();
  const member = memberEmail(email);
  const text = body.trim();
  const caption = label.trim().slice(0, 80);
  if (!mentor || !member) return { ok: false, error: "Session requise." };
  if (!PLACE.test(place)) return { ok: false, error: "Ce rapport ne peut pas recevoir de commentaire." };
  if (!text) return { ok: false, error: "Le commentaire est vide." };
  if (text.length > 2000) return { ok: false, error: "Le commentaire dépasse 2 000 caractères." };
  return updatePortal((store) => {
    if (member !== mentor && !store.links.some((link) => link.email === member)) {
      return { ok: false, error: "Ce compte n’est pas lié." } as NoteResult;
    }
    const count = store.comments.filter((note) => note.memberEmail === member && note.place === place).length;
    if (count >= 100) return { ok: false, error: "Cette période a déjà beaucoup de commentaires." };
    const note = createNote(member, place, caption || "Rapport", text);
    store.comments.push(note);
    return { ok: true, note };
  });
}

export async function removeNote(id: string) {
  const mentor = await sessionEmail();
  if (!mentor || !id) return;
  await updatePortal((store) => {
    store.comments = store.comments.filter((note) => note.id !== id);
  });
}
