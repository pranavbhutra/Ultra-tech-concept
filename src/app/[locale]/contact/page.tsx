import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { AboutAndEditorialPolicy } from "@/components/ui/EditorialTrust";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata("contact", locale);
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");
  const tCommon = await getTranslations("common");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-black text-brand-off-white">
        <Image
          src="/images/final-cta-monolith.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/55"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-brand-yellow px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-black">
              {BRAND_CONFIG.campaignLine}
            </span>
            <span className="text-xs text-white/65">
              {tCommon("lastUpdated")}
            </span>
          </div>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-off-white sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            {t("subtitle")}
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/65">
            {SEO_CONTENT.contact.directAnswer}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ConsultationForm />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border-l-4 border-brand-yellow bg-brand-surface p-6 ring-1 ring-brand-warm-border sm:p-7">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                <MapPin className="h-3.5 w-3.5 text-brand-black" aria-hidden="true" />
                <span>Official Locator &amp; Support</span>
              </div>
              <h2 className="mt-2 text-xl font-extrabold text-brand-black">
                Find an authorised UltraTech cement dealer near you
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
                To locate verified stockists and authorised dealers in your city
                or submit an official enquiry, use UltraTech&rsquo;s official
                channels directly.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.storeLocator}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between border border-brand-black bg-brand-black px-4 py-2.5 text-sm font-bold text-brand-yellow transition-colors hover:bg-neutral-800"
                >
                  <span>Official UltraTech Store Locator</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.getInTouch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between border border-brand-warm-border bg-brand-off-white px-4 py-2.5 text-sm font-bold text-brand-black transition-colors hover:border-brand-black"
                >
                  <span>Official UltraTech Get In Touch</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="border border-brand-warm-border bg-brand-surface p-6 sm:p-7">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                Quick Answers
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-brand-black">
                {t("beforeTitle")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
                {t("beforeBody")}
              </p>
              <Link
                href="/faq"
                className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
              >
                <span>{t("beforeLink")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="border border-brand-warm-border bg-brand-concrete-grey/50 p-6 sm:p-7">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                Privacy Guarantee
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
                {BRAND_CONFIG.footerPrivacyNote}
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-14">
          <AboutAndEditorialPolicy />
        </div>
      </div>
    </>
  );
}
