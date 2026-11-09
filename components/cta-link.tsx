import Link from "next/link";
import type { ReactNode } from "react";

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "text";
  tone?: "on-dark" | "on-light";
  className?: string;
  onClick?: () => void;
};

const styles = {
  "solid-on-dark":
    "bg-ivory text-ink hover:bg-burgundy hover:text-ivory",
  "solid-on-light": "bg-ink text-ivory hover:bg-burgundy",
  "text-on-dark": "link-line text-mist hover:text-ivory",
  "text-on-light": "link-line text-muted hover:text-ink",
} as const;

export function CtaLink({
  href,
  children,
  variant = "solid",
  tone = "on-dark",
  className = "",
  onClick,
}: CtaLinkProps) {
  const shape =
    variant === "text"
      ? "inline-flex min-h-11 items-center py-2 text-[0.72rem] uppercase tracking-[0.18em]"
      : "inline-flex min-h-11 items-center justify-center px-5 py-3 text-[0.68rem] uppercase tracking-[0.18em] whitespace-nowrap";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${shape} transition-colors duration-300 ${styles[`${variant}-${tone}`]} ${className}`}
    >
      {children}
    </Link>
  );
}
