import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { KeyTakeaway } from "@/components/ui/KeyTakeaway";
import { AboutAndEditorialPolicy } from "@/components/ui/EditorialTrust";
import { Guide1ChooseCement } from "@/components/guides/Guide1ChooseCement";
import { Guide2OpcVsPpc } from "@/components/guides/Guide2OpcVsPpc";
import { Guide3StructuralStages } from "@/components/guides/Guide3StructuralStages";
import { Guide4CheckAndStore } from "@/components/guides/Guide4CheckAndStore";
import { Guide5Checklist } from "@/components/guides/Guide5Checklist";
import { Link } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata("guides", locale);
}

const TOC_ITEMS = [
  {
    num: "01",
    href: "#choose-ultratech-cement",
    label: "How to Choose the Right UltraTech Cement for Your Home",
  },
  {
    num: "02",
    href: "#ultratech-opc-vs-ppc",
    label: "UltraTech OPC vs PPC Cement: What Home Builders Should Know",
  },
  {
    num: "03",
    href: "#ultratech-structural-stages",
    label: "Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?",
  },
  {
    num: "04",
    href: "#check-and-store-ultratech",
    label: "How to Check and Store UltraTech Cement at Your Construction Site",
  },
  {
    num: "05",
    href: "#ultratech-construction-checklist",
    label: "The UltraTech Home Construction Checklist: From Planning to Roof",
  },
] as const;

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const seo = SEO_CONTENT.guides;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Home Building Guides", path: "/guides" },
        ])}
      />

      {/* Editorial Resource Centre Header */}
      <section className="relative overflow-hidden bg-brand-black text-brand-off-white">
        <Image
          src="/images/concern-slab-curing.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/60"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-brand-yellow px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-black">
              Editorial Resource Centre · 5 Guides
            </span>
            <span className="text-xs text-white/65">
              Last updated: {BRAND_CONFIG.lastUpdated}
            </span>
          </div>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-off-white sm:text-5xl">
            {seo.h1}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
            {seo.directAnswer}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        <KeyTakeaway>
          <p>
            Always start with your structural engineer&rsquo;s drawings, buy
            intact bags from authorised UltraTech dealers, store cement off the
            ground in dry conditions, and cure concrete and plaster thoroughly.
          </p>
        </KeyTakeaway>

        <nav
          aria-label="Table of contents"
          className="mb-8 border border-brand-warm-border bg-brand-surface p-6"
        >
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
            All 5 UltraTech Home Building Articles
          </p>
          <ul className="mt-4 space-y-2.5">
            {TOC_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex items-baseline gap-3 text-sm font-bold text-brand-black hover:text-brand-warm-grey"
                >
                  <span className="text-xs font-extrabold tabular-nums text-brand-warm-grey">
                    {item.num}
                  </span>
                  <span className="underline decoration-brand-yellow decoration-2 underline-offset-4">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-brand-warm-border pt-4">
            <Link
              href="/#plan"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
            >
              <span>Open Home Builder Checklist &amp; Cement Bag Estimator</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>

        <Guide1ChooseCement />
        <Guide2OpcVsPpc />
        <Guide3StructuralStages />
        <Guide4CheckAndStore />
        <Guide5Checklist />
      </div>
      <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-6">
        <AboutAndEditorialPolicy />
      </div>
    </>
  );
}
