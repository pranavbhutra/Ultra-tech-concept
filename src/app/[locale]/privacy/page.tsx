import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";

const TITLE = "Privacy Policy & Terms: Pehle Poochho Cement Guide";
const DESCRIPTION =
  "Privacy policy and terms of use for Pehle Poochho, an independent student guide to cement for house construction in India: what is stored, what is not, and how to ask a question.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const base = BRAND_CONFIG.siteUrl.replace(/\/$/, "");
  const url = locale === "en" ? `${base}/privacy` : `${base}/${locale}/privacy`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: { title: TITLE, description: DESCRIPTION, url, type: "website" },
  };
}

export default async function PrivacyPage({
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
          path: "/privacy",
          type: "AboutPage",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy & terms", path: "/privacy" },
        ])}
      />
      <PageHero
        eyebrow="Privacy & terms"
        title="Privacy policy and terms of use"
        intro="Short and plain: what this site stores, what it does not, and what you can rely on."
      />
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6">
        <section className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight">Privacy policy</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-black/85">
            We do not ask for accounts, payment details or personal data. Your
            checklist progress and estimator inputs stay in your own browser
            and are never sent to a server. Basic analytics load only after you
            give consent in the cookie banner, and you can decline. The contact
            page collects only what you type into it, to answer your question.
          </p>
        </section>
        <section className="card p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight">Terms of use</h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-black/85">
            This guide is educational and compiled from official UltraTech
            Cement pages and Indian Standards. Estimates are indicative, not
            engineering calculations, and prices are never shown. Always confirm
            cement grade, mix and curing with your structural engineer. This is an
            independent student project and is not affiliated with UltraTech
            Cement.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/contact" className="link-u inline-flex items-center gap-1.5">
              Ask a question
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
