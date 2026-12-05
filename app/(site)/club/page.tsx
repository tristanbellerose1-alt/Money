import type { Metadata } from "next";
import { ClubView } from "@/components/club-view";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Le club",
  description: copy.fr.meta.clubDescription,
};

export default function ClubPage() {
  return <ClubView />;
}
