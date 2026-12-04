import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { AnswerPassages } from "@/components/ui/AnswerPassages";
import { PageHero } from "@/components/ui/PageHero";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { AboutProject } from "@/components/ui/EditorialTrust";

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
  const seo = SEO_CONTENT.contact;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <JsonLd
        data={buildWebPageSchema({
          name: seo.title,
          description: seo.description,
          path: "/contact",
          type: "ContactPage",
          image: "/images/final-cta-monolith.jpg",
        })}
      />

      <PageHero
        eyebrow={BRAND_CONFIG.campaignLine}
        title={t("title")}
        image="/images/final-cta-monolith.jpg"
        intro={<span data-speakable>{t("subtitle")}</span>}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ConsultationForm />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="card border-l-4 border-l-brand-yellow p-6">
              <div className="eyebrow flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-brand-black" aria-hidden="true" />
                <span>Official locator &amp; support</span>
              </div>
              <h2 className="mt-2 text-xl font-extrabold text-brand-black">
                Find an UltraTech cement dealer near me
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
                Use UltraTech&rsquo;s official Store Locator to find authorised
                dealers in your city.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.storeLocator}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between rounded-xl bg-brand-black px-4 py-2.5 text-sm font-bold text-brand-yellow transition-colors hover:bg-neutral-800"
                >
                  <span>Official Store Locator</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.getInTouch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between rounded-xl border border-brand-warm-border bg-brand-off-white px-4 py-2.5 text-sm font-bold text-brand-black transition-colors hover:border-brand-black"
                >
                  <span>Official Get In Touch</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="card p-6">
              <p className="eyebrow">Quick answers</p>
              <h2 className="mt-2 text-xl font-extrabold text-brand-black">
                {t("beforeTitle")}
              </h2>
              <p className="mt-2 text-sm text-brand-warm-grey">
                {t("beforeBody")}
              </p>
              <Link
                href="/faq"
                className="link-u mt-4 inline-flex items-center gap-2 text-sm"
              >
                <span>{t("beforeLink")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="rounded-2xl border border-brand-warm-border bg-brand-concrete-grey/50 p-5 text-sm text-brand-black/85">
              <strong className="text-brand-black">Privacy:</strong>{" "}
              {BRAND_CONFIG.footerPrivacyNote}
            </p>
          </aside>
        </div>

        <section className="mt-14">
          <AnswerPassages
            ids={["expert-consultation", "dealer-near-me"]}
            title="UltraTech cement expert consultation, explained"
            openFirst={false}
          />
        </section>

        <div className="mt-12">
          <AboutProject />
        </div>
      </div>
    </>
  );
}
