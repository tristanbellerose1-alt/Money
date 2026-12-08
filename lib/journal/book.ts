import type { Trade } from "@/lib/journal/types";

export type JournalBook = {
  added: Trade[];
  overrides: Record<string, Trade>;
  hidden: number[];
};

export function emptyJournalBook(): JournalBook {
  return { added: [], overrides: {}, hidden: [] };
}
