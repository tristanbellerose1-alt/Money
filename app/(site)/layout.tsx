import { LanguageProvider, SkipLink } from "@/components/language";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      <SkipLink />
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter />
    </LanguageProvider>
  );
}
