import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-outfit",
  display: "swap",
});

const description =
  "Discover a different way to talk about money, understand each other and build a future together. A premium physical experience for couples.";

export const metadata: Metadata = {
  title: {
    default: "MONEY — Money is more than money.",
    template: "%s — MONEY",
  },
  description,
  applicationName: "MONEY",
  keywords: [
    "MONEY",
    "couples",
    "relationship",
    "conversation",
    "premium experience",
  ],
  openGraph: {
    title: "MONEY — Money is more than money.",
    description,
    type: "website",
    locale: "en_US",
    siteName: "MONEY",
  },
  twitter: {
    card: "summary_large_image",
    title: "MONEY — Money is more than money.",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#12100e",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} js h-full antialiased`}
    >
      <body className="min-h-full bg-ivory text-ink">
        <noscript>
          <style>
            {`.js .reveal, .js .reveal .study-media { opacity: 1 !important; transform: none !important; clip-path: none !important; }`}
          </style>
        </noscript>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
