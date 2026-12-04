import { setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { SEO_CONTENT } from "@/content/seo";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbSchema,
  buildItemListSchema,
  buildWebPageSchema,
} from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { KeyTakeaway } from "@/components/ui/KeyTakeaway";
import { AnswerPassages } from "@/components/ui/AnswerPassages";
import { PageHero, StickyChips } from "@/components/ui/PageHero";
import { AboutProject } from "@/components/ui/EditorialTrust";
import { Guide1ChooseCement } from "@/components/guides/Guide1ChooseCement";
import { Guide2OpcVsPpc } from "@/components/guides/Guide2OpcVsPpc";
import { Guide3StructuralStages } from "@/components/guides/Guide3StructuralStages";
import { Guide4CheckAndStore } from "@/components/guides/Guide4CheckAndStore";
import { Guide5Checklist } from "@/components/guides/Guide5Checklist";
import { BeforeYouBuild } from "@/components/guides/BeforeYouBuild";
import { GuidesSearch } from "@/components/guides/GuidesSearch";
import { Link } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata("guides", locale);
}

const GUIDE_LIST = [
  {
    href: "#choose-ultratech-cement",
    label: "01 Choose cement",
    name: "How to Choose the Right UltraTech Cement for Your Home",
  },
  {
    href: "#ultratech-opc-vs-ppc",
    label: "02 OPC vs PPC",
    name: "UltraTech OPC vs PPC Cement: What Home Builders Should Know",
  },
  {
    href: "#ultratech-structural-stages",
    label: "03 Slabs & RCC",
    name: "Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?",
  },
  {
    href: "#check-and-store-ultratech",
    label: "04 Check & store",
    name: "How to Check and Store UltraTech Cement at Your Construction Site",
  },
  {
    href: "#ultratech-construction-checklist",
    label: "05 Checklist",
    name: "The UltraTech Home Construction Checklist: From Planning to Roof",
  },
] as const;

const CHIPS = [
  ...GUIDE_LIST.map(({ href, label }) => ({ href, label })),
  { href: "#before-you-build", label: "Before you build" },
  { href: "#answers", label: "Straight answers" },
];

export default async function GuidesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const { q = "" } = await searchParams;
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
      <JsonLd
        data={buildWebPageSchema({
          name: seo.title,
          description: seo.description,
          path: "/guides",
          type: "CollectionPage",
          image: "/images/concern-slab-curing.jpg",
        })}
      />
      <JsonLd
        data={buildItemListSchema(
          "UltraTech home building guides",
          GUIDE_LIST.map((g) => ({
            name: g.name,
            path: `/guides${g.href}`,
          }))
        )}
      />

      <PageHero
        eyebrow="5 guides · plain language"
        title={seo.h1}
        image="/images/concern-slab-curing.jpg"
        intro={
          <span data-speakable>
            Choose cement, compare OPC and PPC, and check and store bags at
            site. Jump to{" "}
            <Link
              href="/cement-for-your-home#foundation"
              className="underline decoration-brand-yellow underline-offset-4 hover:text-brand-yellow"
            >
              cement for house foundation
            </Link>
            ,{" "}
            <Link
              href="/cement-for-your-home#roof-slab"
              className="underline decoration-brand-yellow underline-offset-4 hover:text-brand-yellow"
            >
              cement for RCC construction
            </Link>
            ,{" "}
            <Link
              href="/guides#ultratech-structural-stages"
              className="underline decoration-brand-yellow underline-offset-4 hover:text-brand-yellow"
            >
              cement for roof slab
            </Link>{" "}
            and{" "}
            <Link
              href="/cement-for-your-home#walls-plastering"
              className="underline decoration-brand-yellow underline-offset-4 hover:text-brand-yellow"
            >
              cement for plastering walls
            </Link>
            .
          </span>
        }
      />

      <StickyChips items={CHIPS} label="Guide sections" />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        <GuidesSearch initialQuery={q} />

        <KeyTakeaway>
          <p>
            Start from your engineer&rsquo;s drawings, buy sealed bags from
            authorised dealers, store cement dry and raised, and cure thoroughly.
          </p>
        </KeyTakeaway>

        <Guide1ChooseCement />
        <Guide2OpcVsPpc />
        <Guide3StructuralStages />
        <Guide4CheckAndStore />
        <Guide5Checklist />
        <BeforeYouBuild />

        <section id="answers" className="scroll-mt-32 border-t border-brand-warm-border py-12">
          <AnswerPassages
            ids={["check-quality", "store-cement", "prevent-dampness", "material-checklist"]}
            title="Straight answers for the site"
            openFirst={false}
          />
          <Link
            href="/#plan"
            className="link-u mt-8 inline-flex items-center gap-2 text-sm"
          >
            <span>Open the checklist &amp; cement bag estimator</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <AboutProject />
      </div>
    </>
  );
}
