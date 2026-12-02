import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";

type Variant = "primary" | "secondary" | "outline" | "dark-outline";

interface ButtonStyleProps {
  variant?: Variant;
  className?: string;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-brand-yellow text-brand-black hover:bg-brand-yellow-hover border border-brand-yellow shadow-sm",
  secondary:
    "bg-brand-black text-brand-off-white hover:bg-neutral-800 border border-brand-black",
  outline:
    "bg-transparent text-brand-black border border-brand-black/30 hover:border-brand-black hover:bg-brand-black/5",
  "dark-outline":
    "bg-transparent text-brand-off-white border border-brand-off-white/30 hover:border-brand-yellow hover:text-brand-yellow",
};

const BASE_CLASS =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold tracking-wide transition-all duration-200 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black disabled:cursor-not-allowed disabled:opacity-60 sm:text-base";

export function buttonClasses({
  variant = "primary",
  className = "",
}: ButtonStyleProps): string {
  return `${BASE_CLASS} ${VARIANT_CLASSES[variant]} ${className}`.trim();
}

export function CtaLink({
  href,
  variant = "primary",
  className = "",
  onClick,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={buttonClasses({ variant, className })}
    >
      {children}
    </Link>
  );
}
