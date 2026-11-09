import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { LanguageProvider, SkipLink } from "@/components/language";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { copy } from "@/lib/copy";
import "./globals.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-source-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

const french = copy.fr;

export const metadata: Metadata = {
  title: {
    default: french.meta.homeTitle,
    template: "%s — MONEY",
  },
  description: french.meta.description,
  applicationName: "MONEY",
  keywords: [
    "MONEY",
    "club de trading privé",
    "traders",
    "marchés",
    "réseau",
  ],
  openGraph: {
    title: french.meta.homeTitle,
    description: french.meta.description,
    type: "website",
    locale: "fr_CA",
    siteName: "MONEY",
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
  themeColor: "#070707",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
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
