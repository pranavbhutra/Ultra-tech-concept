import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SourcesAndReferences } from "@/components/ui/EditorialTrust";

const TITLE = "About Pehle Poochho: Student Cement Guide for Indian Homes";
const DESCRIPTION =
  "Who built this independent student guide to cement for house construction in India, how we compile it from BIS standards and UltraTech sources, and how to cite or correct it.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const base = BRAND_CONFIG.siteUrl.replace(/\/$/, "");
  const url = locale === "en" ? `${base}/about` : `${base}/${locale}/about`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url,
      siteName: BRAND_CONFIG.siteName,
      type: "website",
    },
    other: {
      "article:published_time": BRAND_CONFIG.publishedISO,
      "article:modified_time": BRAND_CONFIG.modifiedISO,
    },
  };
}

const STANDARDS = [
  "IS 269: Ordinary Portland Cement (43 and 53 grades)",
  "IS 1489: Portland Pozzolana Cement",
  "IS 456:2000: Plain and reinforced concrete, cover and curing",
  "IS 4082:1996: Storage of cement on site",
] as const;

const METHOD = [
  "We read UltraTech Cement's official product, home-building and corporate pages.",
  "We note the relevant Indian Standard beside each technical figure so you can check it.",
  "We rewrote each point in plain English, Hindi and Marathi and linked its source.",
  "We removed anything we could not source, and mark all estimates as indicative.",
] as const;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd
        data={buildWebPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/about",
          type: "AboutPage",
        })}
      />

      <PageHero
        eyebrow="About the project"
        title="An independent student guide to cement for Indian homes"
        intro={
          <span data-speakable>
            {BRAND_CONFIG.siteName} is a student campaign project built by{" "}
            {BRAND_CONFIG.bylineName}. We explain which cement suits each stage
            of a house, how to check and store it, and what to ask your
            engineer, using official sources and Indian Standards.
          </span>
        }
      />

      <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
        <section id="who" className="scroll-mt-28">
          <p className="eyebrow">Who we are</p>
          <h2 className="h2 mt-2">University business students, not engineers</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-black/85">
            We are university business students who built this guide as a
            marketing and AI project around the campaign line{" "}
            <strong>{BRAND_CONFIG.entityName}</strong>. First-time home
            builders often hear conflicting cement advice from contractors,
            dealers and relatives. We compiled this guide so that every answer
            names its source and sends the final decision back to a qualified
            structural engineer. We have no
            affiliation with UltraTech Cement Limited and receive nothing from it.
          </p>
        </section>

        <section id="expertise" className="scroll-mt-28 grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <p className="eyebrow">Standards we reference</p>
            <ul className="mt-4 space-y-2.5">
              {STANDARDS.map((s) => (
                <li key={s} className="flex gap-2.5 text-sm text-brand-black/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6" id="editorial-methodology">
            <p className="eyebrow">How we work</p>
            <ol className="mt-4 space-y-2.5">
              {METHOD.map((m, i) => (
                <li key={m} className="flex gap-3 text-sm text-brand-black/85">
                  <span className="font-extrabold tabular-nums text-brand-warm-grey">
                    {i + 1}
                  </span>
                  {m}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="limits" className="scroll-mt-28">
          <p className="eyebrow">What this site is not</p>
          <h2 className="h2 mt-2">Educational, never engineering advice</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-black/85">
            {BRAND_CONFIG.footerDisclaimer} Cement grade, concrete mix, cover and
            curing for your house must follow your structural engineer&rsquo;s
            approved drawings. The cement bag estimator gives an indicative bag
            range only, and the contact form is a client-side demo that sends no
            data anywhere.
          </p>
        </section>

        <section id="press" className="scroll-mt-28 card p-6 sm:p-8">
          <p className="eyebrow">Press, media &amp; citing us</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black">
            Cite this guide or send a correction
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-black/85">
            You are welcome to quote or link to any page. Please cite it as
            &ldquo;{BRAND_CONFIG.siteName}, {BRAND_CONFIG.siteUrl}, updated{" "}
            {BRAND_CONFIG.modifiedLabel}&rdquo; and credit the original source
            named under each answer. Spotted an error or want to ask for an
            interview? Use the contact page and mark it &ldquo;correction&rdquo; or
            &ldquo;media&rdquo;.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link href="/contact" className="link-u inline-flex items-center gap-1.5">
              Contact the team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={OFFICIAL_ULTRATECH_LINKS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="link-u inline-flex items-center gap-1.5"
            >
              Official UltraTech site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <SourcesAndReferences />
      </div>
    </>
  );
}
