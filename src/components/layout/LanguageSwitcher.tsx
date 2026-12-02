"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";

const LOCALES = [
  { code: "en", label: "EN", aria: "Switch language to English" },
  { code: "hi", label: "हिं", aria: "भाषा हिंदी में बदलें" },
  { code: "mr", label: "मराठी", aria: "भाषा मराठीत बदला" },
] as const;

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (nextLocale: string) => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-lg border border-brand-warm-border bg-brand-surface p-0.5"
    >
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => handleChange(item.code)}
            aria-label={item.aria}
            aria-pressed={active}
            className={`min-h-[36px] rounded-md px-2.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-brand-yellow text-brand-black"
                : "text-brand-warm-grey hover:text-brand-black"
            } ${compact ? "px-2 text-xs" : ""}`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
