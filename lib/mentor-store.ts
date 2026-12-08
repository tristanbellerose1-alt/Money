import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { emptyJournalBook, type JournalBook } from "@/lib/journal/book";
import type { MentorNote } from "@/lib/mentor";
import type { Trade } from "@/lib/journal/types";

type MemberLink = {
  email: string;
  name: string;
  linkedAt: string;
};

type Store = {
  links: MemberLink[];
  books: Record<string, JournalBook>;
  comments: MentorNote[];
};

const FILE = path.join(process.cwd(), "data", "portal.json");

const emptyStore = (): Store => ({ links: [], books: {}, comments: [] });

function cleanTrade(value: unknown): Trade | null {
  if (!value || typeof value !== "object") return null;
  const trade = value as Trade;
  if (typeof trade.date !== "string" || typeof trade.id !== "number") return null;
  return trade;
}

function cleanBook(value: unknown): JournalBook {
  if (!value || typeof value !== "object") return emptyJournalBook();
  const raw = value as Partial<JournalBook>;
  const added = Array.isArray(raw.added) ? raw.added.map(cleanTrade).filter((trade) => trade != null).slice(0, 5000) : [];
  const overrides = Object.fromEntries(
    Object.entries(raw.overrides ?? {})
      .map(([id, trade]) => [id, cleanTrade(trade)] as const)
      .filter((entry): entry is [string, Trade] => entry[1] != null)
      .slice(0, 5000),
  );
  const hidden = Array.isArray(raw.hidden) ? raw.hidden.filter((id) => typeof id === "number").slice(0, 5000) : [];
  return { added, overrides, hidden };
}

function cleanStore(value: unknown): Store {
  if (!value || typeof value !== "object") return emptyStore();
  const raw = value as Partial<Store>;
  const links = Array.isArray(raw.links)
    ? raw.links.filter(
        (link): link is MemberLink =>
          Boolean(link) &&
          typeof link.email === "string" &&
          typeof link.name === "string" &&
          typeof link.linkedAt === "string",
      )
    : [];
  const books = Object.fromEntries(
    Object.entries(raw.books ?? {}).map(([email, book]) => [email, cleanBook(book)]),
  );
  const comments = Array.isArray(raw.comments)
    ? raw.comments.filter(
        (note): note is MentorNote =>
          Boolean(note) &&
          typeof note.id === "string" &&
          typeof note.memberEmail === "string" &&
          typeof note.place === "string" &&
          typeof note.label === "string" &&
          typeof note.body === "string" &&
          typeof note.createdAt === "string",
      )
    : [];
  return { links, books, comments };
}

async function readStore() {
  try {
    return cleanStore(JSON.parse(await readFile(FILE, "utf8")));
  } catch {
    return emptyStore();
  }
}

async function writeStore(store: Store) {
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(store, null, 2));
}

let queue: Promise<unknown> = Promise.resolve();

function update<T>(change: (store: Store) => T) {
  const run = queue.then(async () => {
    const store = await readStore();
    const result = change(store);
    await writeStore(store);
    return result;
  });
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function readPortal() {
  return queue.then(() => readStore());
}

export function updatePortal<T>(change: (store: Store) => T) {
  return update(change);
}

export function bookOf(store: Store, email: string) {
  return store.books[email] ?? emptyJournalBook();
}

export function createNote(memberEmail: string, place: string, label: string, body: string): MentorNote {
  return {
    id: randomUUID(),
    memberEmail,
    place,
    label,
    body,
    createdAt: new Date().toISOString(),
  };
}
