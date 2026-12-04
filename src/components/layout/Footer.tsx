"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import {
  OFFICIAL_ULTRATECH_LINKS,
  OFFICIAL_ULTRATECH_SOCIALS,
} from "@/content/verified-stats";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Footer() {
  const t = useTranslations("nav");

  const links = [
    { href: "/", label: t("home") },
    { href: "/cement-for-your-home", label: t("cement") },
    { href: "/guides", label: t("guides") },
    { href: "/faq", label: t("faq") },
    { href: "/contact", label: t("contact") },
    { href: "/about", label: "About us" },
    { href: "/press", label: "Press & media" },
    { href: "/privacy", label: "Privacy & terms" },
  ];

  return (
    <footer className="border-t border-white/10 bg-brand-black text-brand-off-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 sm:flex-row sm:items-end">
          <div className="flex items-center gap-5">
            <Image
              src="/images/ultratech-official-logo.png"
              alt="UltraTech Cement — The Engineer's Choice"
              width={200}
              height={108}
              className="h-14 w-auto shrink-0 object-contain"
            />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
                {BRAND_CONFIG.campaignLine}
              </p>
              <p className="mt-1.5 text-lg font-bold tracking-tight text-brand-off-white sm:text-xl">
                {BRAND_CONFIG.siteName}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-10 pt-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/75">
              Disclaimer &amp; Privacy
            </p>
            <p className="text-sm leading-relaxed text-brand-off-white/95">
              {BRAND_CONFIG.footerDisclaimer}
            </p>
            <p className="text-sm leading-relaxed text-brand-off-white/80">
              {BRAND_CONFIG.footerPrivacyNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/75">
              Campaign Pages
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-2"
            >
              {links.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-brand-off-white/85 transition-colors hover:text-brand-yellow"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/75">
              Official UltraTech Resources
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-off-white/85 transition-colors hover:text-brand-yellow"
                >
                  UltraTech Website
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.overview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-off-white/85 transition-colors hover:text-brand-yellow"
                >
                  Corporate Overview
                </a>
              </li>
              <li>
                <a
                  href="https://www.ultratechcement.com/for-homebuilders/home-building-explained-single/descriptive-articles/building-foundations-for-a-house"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-off-white/85 transition-colors hover:text-brand-yellow"
                >
                  Home-Building Resources
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.storeLocator}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-off-white/85 transition-colors hover:text-brand-yellow"
                >
                  Dealer Locator
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.getInTouch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-off-white/85 transition-colors hover:text-brand-yellow"
                >
                  Contact UltraTech
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 md:flex md:flex-col md:items-end">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/75">
              Language
            </p>
            <div className="mt-4">
              <LanguageSwitcher compact />
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-[0.14em] text-white/75">
              Follow UltraTech Cement
            </p>
            <p className="mt-1 text-[11px] text-white/70 md:text-right">
              External official brand accounts
            </p>
            <ul className="mt-3 flex flex-wrap gap-2 md:justify-end">
              {OFFICIAL_ULTRATECH_SOCIALS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-block border border-white/25 px-2.5 py-1 text-xs font-semibold text-brand-off-white/90 transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                  >
                    {social.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
