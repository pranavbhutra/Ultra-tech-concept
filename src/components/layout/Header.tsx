"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { pushDataLayer } from "@/lib/tracking";

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
        );
      } else {
        setScrollProgress(0);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/cement-for-your-home", label: t("cement") },
    { href: "/guides", label: t("guides") },
    { href: "/faq", label: t("faq") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-brand-warm-border bg-brand-off-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-brand-warm-border/70 bg-brand-off-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 text-left"
          onClick={() => setDrawerOpen(false)}
        >
          <Image
            src="/images/ultratech-official-logo.png"
            alt="UltraTech Cement — The Engineer's Choice"
            width={160}
            height={86}
            priority
            className="h-9 w-auto shrink-0 object-contain sm:h-10"
          />
          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-brand-warm-border xl:inline-block"
          />
          <span className="hidden leading-tight xl:block">
            <span className="block text-[9px] font-extrabold uppercase tracking-[0.16em] text-brand-warm-grey">
              Concept
            </span>
            <span className="mt-0.5 block whitespace-nowrap text-[10px] font-bold tracking-wider text-brand-black">
              {BRAND_CONFIG.campaignLine}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 xl:gap-6 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap py-2 text-[13px] font-semibold tracking-wide transition-colors xl:text-sm ${
                  isActive
                    ? "text-brand-black"
                    : "text-brand-warm-grey hover:text-brand-black"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-[3px] bg-brand-yellow"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <LanguageSwitcher compact />
          <Link
            href="/contact"
            onClick={() =>
              pushDataLayer("cta_click", { location: "header_desktop" })
            }
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-brand-yellow px-3.5 py-2 text-[13px] font-bold tracking-wide text-brand-black transition-all duration-200 hover:bg-brand-yellow-hover active:scale-[0.98] xl:px-4 xl:text-sm"
          >
            <span>{tCommon("ctaPrimary")}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? t("closeMenu") : t("openMenu")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-brand-warm-border bg-brand-surface text-brand-black transition-colors hover:bg-brand-concrete-grey/40"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle architectural scroll progress indicator */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-brand-yellow transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-brand-warm-border bg-brand-off-white px-4 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <p className="mb-3 px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-warm-grey">
            {BRAND_CONFIG.campaignLine}
          </p>
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-brand-warm-border/70"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[52px] items-center justify-between px-2 text-base font-semibold transition-colors ${
                    isActive
                      ? "text-brand-black"
                      : "text-brand-warm-grey hover:text-brand-black"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="h-2 w-2 rounded-full bg-brand-yellow"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            onClick={() => {
              setDrawerOpen(false);
              pushDataLayer("cta_click", { location: "header_mobile_drawer" });
            }}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-brand-yellow px-4 text-sm font-bold tracking-wide text-brand-black"
          >
            <span>{tCommon("ctaPrimary")}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
