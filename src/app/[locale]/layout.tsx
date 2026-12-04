import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari, Instrument_Serif } from "next/font/google";
import { BRAND_CONFIG } from "@/config/brand";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCta } from "@/components/layout/MobileStickyCta";
import { TrackingSuite } from "@/components/tracking/TrackingSuite";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/seo-schema";
import "../globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans-devanagari",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.siteUrl),
  applicationName: BRAND_CONFIG.siteName,
  authors: [{ name: BRAND_CONFIG.bylineName, url: `${BRAND_CONFIG.siteUrl.replace(/\/$/, "")}/about` }],
  creator: BRAND_CONFIG.bylineName,
  publisher: BRAND_CONFIG.siteName,
  category: "Construction",
  formatDetection: { telephone: false },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "hi" | "mr")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${plusJakarta.variable} ${notoDevanagari.variable} ${instrumentSerif.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-brand-off-white font-sans text-brand-black antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-brand-black"
        >
          Skip to main content
        </a>
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebSiteSchema()} />

        <NextIntlClientProvider messages={messages}>
          <Header />
          <main id="main-content" className="flex-1 pb-20 md:pb-0">
            {children}
          </main>
          <Footer />
          <MobileStickyCta />
          <TrackingSuite />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
