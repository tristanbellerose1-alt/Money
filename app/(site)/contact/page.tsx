import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";
import { copy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Contact",
  description: copy.fr.meta.contactDescription,
};

export default function ContactPage() {
  return <ContactView />;
}
