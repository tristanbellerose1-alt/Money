export const brand = "MONEY";

export const frame =
  "mx-auto w-full max-w-[1920px] px-5 sm:px-10 lg:px-12 xl:px-16 2xl:px-20";

export const description =
  "A private club for traders who want to trade better, build relationships and meet people who share their ambition.";

export const waitlistHref = "/#waitlist";
export const clubHref = "/#club";

export const navLinks = [
  { label: "The Club", href: "/#club" },
  { label: "Trading", href: "/#trading" },
  { label: "Network", href: "/#network" },
  { label: "Events", href: "/#events" },
  { label: "Membership", href: "/#membership" },
] as const;

export const railSections = [
  { id: "manifesto", label: "Manifesto" },
  { id: "club", label: "The Club" },
  { id: "trader", label: "The Trader" },
  { id: "trading", label: "Trading" },
  { id: "network", label: "Network" },
  { id: "business", label: "Business" },
  { id: "events", label: "Events" },
  { id: "membership", label: "Membership" },
  { id: "founding", label: "Founding 100" },
  { id: "founders", label: "Founders" },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "X", href: "https://x.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
  { label: "Discord", href: "https://discord.com/" },
] as const;

export const footerLinks = [
  ...socialLinks,
  { label: "Contact", href: "/contact" },
] as const;
