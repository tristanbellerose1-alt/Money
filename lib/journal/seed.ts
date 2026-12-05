import seed from "@/lib/journal/seed.json";
import strategy from "@/lib/journal/strategy.json";
import targets from "@/lib/journal/targets.json";
import type { ScalingTier, StrategySection, Trade } from "@/lib/journal/types";

export const seedTrades = seed as Trade[];
export const strategySections = strategy as StrategySection[];
export const scalingTiers = targets as ScalingTier[];

export const traderProfile = {
  name: "Tristan Bellerose",
  style: "Day trading — futures indices",
  community: "The Orchestra",
  instruments: "MNQ / MES",
  session: "NY AM — 9h30 à 11h30",
  strategy: "SMT + IFVG + RSI",
};
