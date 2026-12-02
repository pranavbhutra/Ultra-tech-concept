import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { KeyTakeaway } from "@/components/ui/KeyTakeaway";
import { ArticleMetaBar } from "@/components/ui/EditorialTrust";
import { Reveal } from "@/components/ui/Reveal";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { Link } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata("cementForYourHome", locale);
}

const TOC_ITEMS = [
  { id: "foundation", num: "01", label: "Foundation" },
  { id: "roof-slab", num: "02", label: "RCC and roof slab" },
  { id: "walls-plastering", num: "03", label: "Walls and plastering" },
  { id: "g-plus-1", num: "04", label: "G+1 homes" },
  { id: "ppc-vs-opc", num: "05", label: "PPC vs OPC: which is right for your home?" },
] as const;

const PPC_OPC_ROWS = [
  {
    aspect: "Best suited for",
    ppc: "General residential masonry, plastering walls, and applications where lower heat of hydration and moisture resistance are specified by your engineer.",
    opc: "Primary structural RCC construction (columns, beams, roof slabs, foundations) where structural drawings specify OPC 43 or 53 grade for early strength gain.",
  },
  {
    aspect: "Strength gain & curing",
    ppc: "Gradual strength gain that achieves strong ultimate durability when cured thoroughly.",
    opc: "Faster early compressive strength gain, supporting planned formwork/shuttering schedules when cured carefully.",
  },
  {
    aspect: "Heat & crack risk",
    ppc: "Lower heat of hydration during setting, helping reduce thermal micro-cracking risk.",
    opc: "Higher heat of hydration during initial setting; requires strict water-cement control and timely curing.",
  },
  {
    aspect: "Moisture & soil resistance",
    ppc: "Denser concrete matrix with higher resistance to dampness, chloride/sulphate exposure, and coastal humidity.",
    opc: "Standard resistance; requires adequate concrete cover and waterproofing as detailed in structural drawings.",
  },
  {
    aspect: "Engineering rule",
    ppc: "Never switch from OPC to PPC (or vice versa) independently—follow your structural engineer's approved specification.",
    opc: "Available in OPC grades such as 43 and 53; always verify the specified cement grade for house construction with your engineer.",
  },
] as const;

export default async function CementForYourHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const seo = SEO_CONTENT.cementForYourHome;

  const webPageServiceSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.h1,
    description: seo.description,
    url: `${BRAND_CONFIG.siteUrl}/cement-for-your-home`,
    dateModified: "2026-12-02",
    mainEntity: {
      "@type": "Service",
      name: "Home Construction Cement Guidance & Consultation",
      provider: {
        "@type": "Organization",
        name: BRAND_CONFIG.siteName,
        url: BRAND_CONFIG.siteUrl,
      },
      areaServed: "IN",
      serviceType: "Home Building Advisory",
    },
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cement for Your Home", path: "/cement-for-your-home" },
        ])}
      />
      <JsonLd data={webPageServiceSchema} />

      {/* Editorial Dark Header */}
      <section className="bg-brand-black text-brand-off-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-brand-yellow px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-black">
                Material Selection
              </span>
              <span className="text-xs text-white/60">
                Last updated: {BRAND_CONFIG.lastUpdated}
              </span>
            </div>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-off-white sm:text-5xl">
              {seo.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {seo.directAnswer}
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden border border-white/15 lg:col-span-5">
            <Image
              src="/images/hero-architecture.jpg"
              alt="Modern Indian G+1 concrete home structure"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        <ArticleMetaBar sourceLabel="ultratechcement.com OPC & PPC product guidance" />
        <KeyTakeaway>
          <p>
            No single cement choice fits every site blindly. Match the cement
            type to the structural load, soil moisture, and curing schedule—and
            always confirm the final grade and concrete mix ratio with your
            structural or site engineer before ordering bags.
          </p>
        </KeyTakeaway>

        {/* Architectural TOC */}
        <nav
          aria-label="Table of contents"
          className="mb-12 border border-brand-warm-border bg-brand-surface p-6"
        >
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
            Stage-by-Stage Index
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOC_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="group flex items-baseline gap-2.5 text-sm font-bold text-brand-black transition-colors hover:text-brand-warm-grey"
                >
                  <span className="text-xs font-extrabold text-brand-warm-grey group-hover:text-brand-black">
                    {item.num}
                  </span>
                  <span className="underline decoration-brand-yellow decoration-2 underline-offset-4">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Section 1: Foundation */}
        <Reveal>
          <section
            id="foundation"
            className="scroll-mt-24 border-b border-brand-warm-border py-10"
          >
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
              Stage 01
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl">
              Foundation
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-black/85">
              Selecting the right cement for house foundation work is critical
              because footings transfer the entire load of your home into the
              soil and sit in constant contact with ground moisture. UltraTech
              offers both OPC and PPC products; confirm which specification your
              structural engineer has approved based on soil bearing capacity
              and groundwater conditions.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                "Check soil condition and groundwater level before selecting the concrete mix and waterproofing additive.",
                "Ensure proper concrete cover around steel reinforcement bars so groundwater does not cause rusting.",
                "Never compromise on curing in the foundation trench—keep concrete moist as advised by your engineer.",
              ].map((point) => (
                <li
                  key={point}
                  className="border border-brand-warm-border bg-brand-surface p-4 text-sm leading-relaxed text-brand-black/85"
                >
                  {point}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Section 2: RCC and roof slab */}
        <Reveal>
          <section
            id="roof-slab"
            className="scroll-mt-24 border-b border-brand-warm-border py-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                  Stage 02
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl">
                  RCC construction and roof slab
                </h2>
                <p className="mt-4 text-base leading-relaxed text-brand-black/85">
                  Columns, beams, and the roof slab form the load-bearing
                  framework of your home. When choosing cement for RCC
                  construction or cement for roof slab pouring, follow your
                  structural drawings—engineers may specify UltraTech OPC (43 or
                  53 grade) for early strength or UltraTech PPC for dense
                  long-term durability and lower heat of hydration.
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brand-black/85 sm:text-base">
                  <li>
                    Use a mechanical vibrator during slab pouring to avoid
                    honeycombing and air pockets.
                  </li>
                  <li>
                    Start ponding (water curing) on the roof slab promptly after
                    initial setting and maintain it for the engineer-recommended
                    duration.
                  </li>
                  <li>
                    Plan slab pouring in cooler hours of the day in hot weather
                    to reduce plastic shrinkage cracks.
                  </li>
                </ul>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-brand-warm-border lg:col-span-5">
                <Image
                  src="/images/concern-slab-curing.jpg"
                  alt="Residential RCC roof slab under water ponding curing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </section>
        </Reveal>

        {/* Mid-page CTA */}
        <div className="my-10 flex flex-col items-start justify-between gap-6 border border-brand-warm-border bg-brand-concrete-grey/70 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-lg font-extrabold text-brand-black sm:text-xl">
              Not sure which cement suits your slab or soil?
            </p>
            <p className="mt-1 text-sm text-brand-warm-grey">
              Talk through your construction stage before you place your next
              bag order.
            </p>
          </div>
          <TrackedCtaLink
            href="/contact"
            location="cement_page_mid"
            className="shrink-0"
          >
            <span>{BRAND_CONFIG.requestConsultationCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TrackedCtaLink>
        </div>

        {/* Section 3: Walls and plastering */}
        <Reveal>
          <section
            id="walls-plastering"
            className="scroll-mt-24 border-b border-brand-warm-border py-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="relative aspect-[4/3] overflow-hidden border border-brand-warm-border lg:order-1 lg:col-span-5">
                <Image
                  src="/images/concern-plaster-walls.jpg"
                  alt="Smooth plastered residential wall and concrete column corner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:order-2 lg:col-span-7">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                  Stage 03
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl">
                  Walls and plastering
                </h2>
                <p className="mt-4 text-base leading-relaxed text-brand-black/85">
                  Brick or block masonry and cement for plastering walls require
                  smooth workability, good cohesion, and low shrinkage to reduce
                  hairline cracks before painting. UltraTech PPC is widely used
                  for brickwork and plastering because finer pozzolanic
                  particles improve finish and water retention.
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brand-black/85 sm:text-base">
                  <li>
                    Soak bricks thoroughly before laying so they do not pull
                    water out of the mortar.
                  </li>
                  <li>
                    Use clean, silt-free sand and keep mortar mixing ratios
                    consistent across the wall.
                  </li>
                  <li>
                    Cure plastered walls with gentle water spraying so the
                    surface hardens evenly without flaking.
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Section 4: G+1 homes */}
        <Reveal>
          <section
            id="g-plus-1"
            className="scroll-mt-24 border-b border-brand-warm-border py-10"
          >
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
              Stage 04
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl">
              G+1 homes
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-black/85">
              For a Ground + 1 (two-storey) independent house, columns and
              footings must be designed for both floors from day one—even if you
              plan to build the first floor later. Always follow your
              engineer&rsquo;s approved cement grade for house construction and
              curing schedule across both levels.
            </p>
            <p className="mt-4 text-base text-brand-black/85">
              Need a rough bag count for your plot size?{" "}
              <Link
                href="/#plan"
                className="inline-flex items-center gap-1.5 font-extrabold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
              >
                <span>Open Home Builder Checklist &amp; Cement Bag Estimator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </section>
        </Reveal>

        {/* Section 5: PPC vs OPC */}
        <Reveal>
          <section id="ppc-vs-opc" className="scroll-mt-24 py-10">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
              Comparison
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl">
              UltraTech OPC vs PPC cement for house construction
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-black/85">
              Home builders often hear conflicting advice about PPC (Portland
              Pozzolana Cement) and OPC (Ordinary Portland Cement). Here is a
              plain-language breakdown to help you discuss the choice clearly
              with your contractor and engineer.
            </p>

            <h3 className="mt-8 text-lg font-extrabold text-brand-black">
              Plain-language comparison
            </h3>
            <div className="mt-4 overflow-x-auto border border-brand-warm-border bg-brand-surface">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-brand-black text-brand-off-white">
                    <th className="px-5 py-3.5 font-bold">Factor</th>
                    <th className="px-5 py-3.5 font-bold text-brand-yellow">
                      PPC Cement
                    </th>
                    <th className="px-5 py-3.5 font-bold">OPC Cement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-warm-border">
                  {PPC_OPC_ROWS.map((row) => (
                    <tr key={row.aspect} className="align-top odd:bg-brand-off-white/40">
                      <th
                        scope="row"
                        className="px-5 py-4 font-bold text-brand-black"
                      >
                        {row.aspect}
                      </th>
                      <td className="px-5 py-4 leading-relaxed text-brand-black/85">
                        {row.ppc}
                      </td>
                      <td className="px-5 py-4 leading-relaxed text-brand-black/85">
                        {row.opc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 text-lg font-extrabold text-brand-black">
              What to ask your engineer
            </h3>
            <div className="mt-4 border-l-4 border-brand-yellow bg-brand-surface p-6 ring-1 ring-brand-warm-border">
              <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-brand-black/85 sm:text-base">
                <li>
                  Which cement type (PPC or OPC grade) is specified in our
                  structural drawings for footings, columns, and the roof slab?
                </li>
                <li>
                  How many days should we keep slab formwork in place and
                  continue water curing with the chosen cement?
                </li>
                <li>
                  Do we need any waterproofing admixture for the foundation,
                  bathrooms, or terrace slab?
                </li>
                <li>
                  What concrete mix ratio and water-cement control should the
                  mason follow on pour day?
                </li>
              </ul>
            </div>

            <h3 className="mt-10 text-lg font-extrabold text-brand-black">
              Local conditions guidance
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div className="border border-brand-warm-border bg-brand-surface p-6">
                <p className="text-base font-extrabold text-brand-black">
                  Coastal, humid, or high-rainfall zones
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
                  Moisture and salty air increase reinforcement corrosion risk.
                  UltraTech PPC&rsquo;s denser matrix, adequate concrete cover,
                  and proper terrace waterproofing are commonly specified by
                  engineers in coastal or wet zones.
                </p>
              </div>
              <div className="border border-brand-warm-border bg-brand-surface p-6">
                <p className="text-base font-extrabold text-brand-black">
                  Hot, dry, or windy climates
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
                  Rapid surface evaporation can trigger plastic shrinkage
                  cracks. Start curing early, protect fresh slabs from direct
                  afternoon wind, and avoid adding extra water on site to make
                  mortar runnier.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* End CTA */}
        <section className="mt-8 bg-brand-black p-8 text-brand-off-white sm:p-10">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
            {BRAND_CONFIG.campaignLine}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-off-white sm:text-3xl">
            Ready to confirm the right cement for your stage?
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Share your construction stage and city to preview an engineer-led
            consultation request in English, Hindi, or Marathi.
          </p>
          <div className="mt-6">
            <TrackedCtaLink href="/contact" location="cement_page_end">
              <span>{BRAND_CONFIG.requestConsultationCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TrackedCtaLink>
          </div>
        </section>
      </article>
    </>
  );
}
