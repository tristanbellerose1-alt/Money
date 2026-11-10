import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { LanguageProvider, SkipLink } from "@/components/language";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { copy } from "@/lib/copy";
import { brand } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-geist",
  display: "swap",
});

const french = copy.fr;

export const metadata: Metadata = {
  title: {
    default: french.meta.homeTitle,
    template: `%s — ${brand}`,
  },
  description: french.meta.description,
  applicationName: brand,
  keywords: [
    brand,
    "club privé",
    "traders",
    "finance personnelle",
    "fiscalité",
    "finance corporative",
    "immobilier",
    "Montréal",
  ],
  openGraph: {
    title: french.meta.homeTitle,
    description: french.meta.description,
    type: "website",
    locale: "fr_CA",
    siteName: brand,
  },
  twitter: {
    card: "summary_large_image",
    title: french.meta.homeTitle,
    description: french.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-ivory text-ink">
        <LanguageProvider>
          <SkipLink />
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
