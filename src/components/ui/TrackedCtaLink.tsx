"use client";

import type { ReactNode } from "react";
import { CtaLink } from "@/components/ui/Button";
import { pushDataLayer } from "@/lib/tracking";

export function TrackedCtaLink({
  href,
  location,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  location: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  children: ReactNode;
}) {
  return (
    <CtaLink
      href={href}
      variant={variant}
      className={className}
      onClick={() => pushDataLayer("cta_click", { location })}
    >
      {children}
    </CtaLink>
  );
}
