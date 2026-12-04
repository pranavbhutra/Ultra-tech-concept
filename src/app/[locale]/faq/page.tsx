import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { SEO_CONTENT } from "@/content/seo";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildWebPageSchema,
} from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { SourcesAndReferences } from "@/components/ui/EditorialTrust";
import { FaqAccordion } from "@/components/faq/FaqAccordion";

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
  const seo = SEO_CONTENT.faq;

  return (
    <>
      <JsonLd data={buildFaqPageSchema()} />
      <JsonLd
        data={buildWebPageSchema({
          name: seo.title,
          description: seo.description,
          path: "/faq",
          type: "FAQPage",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />

      <PageHero
        eyebrow="20 answers · 5 topics"
        title={t("title")}
        intro={<span data-speakable>{t("subtitle")}</span>}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FaqAccordion />
            <SourcesAndReferences />
          </div>

          <aside
            aria-labelledby="faq-bottom-cta"
            className="lg:col-span-4"
          >
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl bg-brand-black p-7 text-brand-off-white">
                <p className="eyebrow-light">Ask before you pour</p>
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

              <div className="card p-5">
                <p className="eyebrow">Official UltraTech resources</p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={OFFICIAL_ULTRATECH_LINKS.storeLocator}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-warm-border bg-brand-off-white px-4 py-3 text-sm font-bold text-brand-black transition-colors hover:border-brand-black"
                  >
                    <span>Official Store Locator</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={OFFICIAL_ULTRATECH_LINKS.getInTouch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-warm-border bg-brand-off-white px-4 py-3 text-sm font-bold text-brand-black transition-colors hover:border-brand-black"
                  >
                    <span>Official Get In Touch</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/contact#about"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-warm-border bg-brand-off-white px-4 py-3 text-sm font-bold text-brand-black transition-colors hover:border-brand-black"
                  >
                    <span>About this project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
