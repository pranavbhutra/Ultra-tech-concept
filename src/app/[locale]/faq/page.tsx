import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildFaqPageSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { FaqSourceRegister } from "@/components/ui/EditorialTrust";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata("faq", locale);
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faq");
  const tCommon = await getTranslations("common");

  return (
    <>
      <JsonLd data={buildFaqPageSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      {/* Editorial Dark Header */}
      <section className="bg-brand-black text-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-brand-yellow px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-black">
              {BRAND_CONFIG.campaignLine}
            </span>
            <span className="text-xs font-medium text-white/65">
              {tCommon("lastUpdated")}
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-off-white sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            {t("subtitle")}
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/65">
            {SEO_CONTENT.faq.directAnswer}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FaqAccordion />
            <FaqSourceRegister />
          </div>

          <aside
            aria-labelledby="faq-bottom-cta"
            className="space-y-6 lg:col-span-4"
          >
            <div className="sticky top-24 space-y-6">
              <div className="bg-brand-black p-7 text-brand-off-white sm:p-8">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-yellow">
                  Ask Before You Pour
                </p>
                <h2
                  id="faq-bottom-cta"
                  className="mt-3 text-2xl font-extrabold tracking-tight text-brand-off-white"
                >
                  {t("bottomTitle")}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {t("bottomBody")}
                </p>
                <div className="mt-6">
                  <TrackedCtaLink
                    href="/contact"
                    location="faq_bottom"
                    className="w-full"
                  >
                    <span>{tCommon("ctaPrimary")}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedCtaLink>
                </div>
              </div>

              <div className="border border-brand-warm-border bg-brand-surface p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                  Official UltraTech Resources
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={OFFICIAL_ULTRATECH_LINKS.storeLocator}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between border border-brand-warm-border bg-brand-off-white px-4 py-3 text-sm font-bold text-brand-black transition-colors hover:border-brand-black"
                  >
                    <span>Official Store Locator</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={OFFICIAL_ULTRATECH_LINKS.getInTouch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between border border-brand-warm-border bg-brand-off-white px-4 py-3 text-sm font-bold text-brand-black transition-colors hover:border-brand-black"
                  >
                    <span>Official Get In Touch</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
