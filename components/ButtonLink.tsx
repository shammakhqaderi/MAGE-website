import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const variants = {
  primary:
    "border border-mage-green bg-mage-green text-white hover:border-mage-ink hover:bg-mage-ink",
  secondary:
    "border border-mage-ink bg-white text-mage-ink hover:border-mage-green hover:text-mage-green",
  light:
    "border border-white bg-white text-mage-ink hover:border-mage-green hover:bg-mage-green hover:text-white"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = ""
}: ButtonLinkProps) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`;

  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
