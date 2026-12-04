import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";

const TITLE = "Press & Media: Pehle Poochho Student Cement Guide";
const DESCRIPTION =
  "Press and media information for Pehle Poochho, an independent student guide to cement for house construction in India. How to cite it, request an interview or send a correction.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const base = BRAND_CONFIG.siteUrl.replace(/\/$/, "");
  const url = locale === "en" ? `${base}/press` : `${base}/${locale}/press`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: { title: TITLE, description: DESCRIPTION, url, type: "website" },
  };
}

export default async function PressPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/press",
          type: "AboutPage",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Press & media", path: "/press" },
        ])}
      />
      <PageHero
        eyebrow="Press & media"
        title="Press kit and media contact"
        intro="Pehle Poochho. Phir Banaao. is an independent student guide to choosing, checking and storing cement for house construction in India."
      />
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6">
        <section className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight">At a glance</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-black/85">
            {BRAND_CONFIG.siteName} is a free, three-language (English, Hindi,
            Marathi) guide built by university business students in Mumbai. It
            covers which cement suits foundations, RCC roof slabs and plastering,
            how OPC and PPC differ under IS 269 and IS 1489, and how to check and
            store cement under IS 456:2000 and IS 4082:1996. It is not affiliated
            with UltraTech Cement and does not show prices.
          </p>
        </section>
        <section className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight">How to cite us</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-black/85">
            &ldquo;{BRAND_CONFIG.siteName}, {BRAND_CONFIG.siteUrl}, updated{" "}
            {BRAND_CONFIG.modifiedLabel}.&rdquo; Please also credit the original
            source named under each answer.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/contact" className="link-u inline-flex items-center gap-1.5">
              Media or correction request
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/about" className="link-u inline-flex items-center gap-1.5">
              About the team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
