"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link, usePathname } from "@/i18n/routing";
import { pushDataLayer } from "@/lib/tracking";

export function MobileStickyCta() {
  const pathname = usePathname();
  const tCommon = useTranslations("common");

  if (pathname === "/contact") {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-warm-border bg-brand-off-white/95 p-3 shadow-[0_-4px_20px_rgba(17,17,17,0.08)] backdrop-blur-md md:hidden">
      <Link
        href="/contact"
        onClick={() =>
          pushDataLayer("cta_click", { location: "mobile_sticky_bar" })
        }
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-brand-yellow px-4 text-sm font-bold tracking-wide text-brand-black"
      >
        <span>{tCommon("ctaPrimary")}</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
