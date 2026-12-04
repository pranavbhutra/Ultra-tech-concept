import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildBreadcrumbSchema,
  buildHowToSchema,
  buildWebPageSchema,
} from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { AnswerPassages } from "@/components/ui/AnswerPassages";
import { PageHero, StickyChips } from "@/components/ui/PageHero";
import { SourcesAndReferences } from "@/components/ui/EditorialTrust";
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

const CHIPS = [
  { href: "#foundation", label: "Foundation" },
  { href: "#roof-slab", label: "RCC & roof slab" },
  { href: "#walls-plastering", label: "Walls & plastering" },
  { href: "#g-plus-1", label: "G+1 homes" },
  { href: "#ppc-vs-opc", label: "OPC vs PPC" },
  { href: "#answers", label: "Straight answers" },
] as const;

const PPC_OPC_ROWS = [
  {
    aspect: "Best suited for",
    ppc: "Masonry, plastering, damp or coastal sites when your engineer specifies it",
    opc: "RCC columns, beams, slabs and footings where drawings call for OPC 43 or 53",
  },
  {
    aspect: "Strength gain",
    ppc: "Gradual, strong ultimate durability when well cured",
    opc: "Faster early strength, suits planned formwork schedules",
  },
  {
    aspect: "Heat & cracking",
    ppc: "Lower heat of hydration, lower thermal crack risk",
    opc: "Higher heat; needs strict water control and timely curing",
  },
  {
    aspect: "Moisture resistance",
    ppc: "Denser matrix, better against dampness and sulphates",
    opc: "Standard; relies on cover and waterproofing in drawings",
  },
  {
    aspect: "Minimum curing (IS 456)",
    ppc: "10 days",
    opc: "7 days",
  },
] as const;

const CHOOSE_STEPS = [
  {
    name: "Read your structural drawings",
    text: "Find the cement type, concrete grade and curing period specified for footings, columns, beams, roof slab and plaster.",
  },
  {
    name: "Match each stage to the named product",
    text: "Use OPC 43 or 53 where early strength is specified and PPC where drawings call for lower heat or dampness resistance.",
  },
  {
    name: "Consider site exposure",
    text: "Coastal, humid and high-rainfall sites need dense, well-cured concrete and proper cover over steel.",
  },
  {
    name: "Buy from an authorised dealer",
    text: "Use the official UltraTech Store Locator and buy only sealed bags with a BIS mark and a printed manufacturing date.",
  },
  {
    name: "Check on delivery and confirm in writing",
    text: "Compare the product name and grade on the bag with the invoice and your engineer's specification before unloading.",
  },
];

function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm text-brand-black/85">
          <Check
            className="mt-0.5 h-4 w-4 shrink-0 text-brand-black"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function CementForYourHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const seo = SEO_CONTENT.cementForYourHome;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Home Construction Cement Guidance",
    serviceType: "Home building advisory information",
    areaServed: "IN",
    provider: { "@id": `${BRAND_CONFIG.siteUrl.replace(/\/$/, "")}/#organization` },
    url: `${BRAND_CONFIG.siteUrl.replace(/\/$/, "")}/cement-for-your-home`,
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cement for Your Home", path: "/cement-for-your-home" },
        ])}
      />
      <JsonLd
        data={buildWebPageSchema({
          name: seo.title,
          description: seo.description,
          path: "/cement-for-your-home",
          image: "/images/concern-plaster-walls.jpg",
        })}
      />
      <JsonLd data={serviceSchema} />
      <JsonLd
        data={buildHowToSchema({
          name: "How to choose cement for house construction",
          description:
            "Five steps to choose the right UltraTech cement for each stage of a house, based on structural drawings.",
          path: "/cement-for-your-home#how-to-choose",
          steps: CHOOSE_STEPS,
        })}
      />

      <PageHero
        eyebrow="Material selection"
        title={seo.h1}
        image="/images/hero-architecture.jpg"
        intro={
          <span data-speakable>
            Foundation, RCC, roof slab and plaster each ask different things of
            cement. Confirm grade, mix and curing with your engineer instead of
            switching types yourself.
          </span>
        }
      />

      <StickyChips items={CHIPS} label="Page sections" />

      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        {/* How to choose + grade */}
        <div className="grid gap-5 md:grid-cols-2" id="how-to-choose">
          <section className="card scroll-mt-32 p-6">
            <p className="eyebrow">Selection guide</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black">
              How to choose cement for house construction
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-black/85">
              Start with your engineer&rsquo;s approved drawings, not habit.
              UltraTech offers OPC (43 and 53 grades) and PPC for different
              concrete and masonry work.
            </p>
            <Link
              href="/guides#choose-ultratech-cement"
              className="link-u mt-4 inline-flex items-center gap-1.5 text-sm"
            >
              Read the full guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>

          <section id="cement-grade" className="card scroll-mt-32 p-6">
            <p className="eyebrow">Specifications</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black">
              Cement grade for house construction
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-black/85">
              The right cement grade for house construction depends on the load
              and mix design in your drawings. OPC comes in 43 and 53 grades
              under IS 269; PPC follows IS 1489.
            </p>
            <a
              href="#ppc-vs-opc"
              className="link-u mt-4 inline-flex items-center gap-1.5 text-sm"
            >
              Compare OPC and PPC
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </section>
        </div>

        {/* Foundation */}
        <section id="foundation" className="scroll-mt-32 pt-14">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="pill">Stage 01</span>
              <h2 className="h2 mt-3">Foundation</h2>
              <p className="mt-3 text-base leading-relaxed text-brand-black/85">
                Cement for house foundation work carries the whole home into soil
                that is often damp. Confirm the OPC or PPC your engineer approved
                for your soil and groundwater.
              </p>
            </div>
            <div className="card p-6 lg:col-span-7">
              <p className="eyebrow">On-site checks</p>
              <Checks
                items={[
                  "Check soil condition and groundwater before fixing the mix.",
                  "Keep 50 mm cover around footing steel so it does not rust.",
                  "Cure the footing; do not backfill until your engineer says so.",
                ]}
              />
            </div>
          </div>
        </section>

        {/* RCC and roof slab */}
        <section id="roof-slab" className="scroll-mt-32 pt-14">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="pill">Stage 02</span>
              <h2 className="h2 mt-3">RCC construction &amp; roof slab</h2>
              <p className="mt-3 text-base leading-relaxed text-brand-black/85">
                Choosing cement for RCC construction or cement for roof slab
                pours? Follow the drawings: OPC 43/53 for early strength, or PPC
                for lower heat and long-term durability.
              </p>
              <Checks
                items={[
                  "Use a needle vibrator to avoid honeycombing.",
                  "Start ponding promptly and keep it for the engineer's period.",
                  "Pour in cooler hours in hot or windy weather.",
                ]}
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-warm-border lg:col-span-5">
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

        {/* Mid CTA */}
        <div className="my-14 flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-black p-6 text-brand-off-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-lg font-extrabold sm:text-xl">
              Not sure which cement suits your slab or soil?
            </p>
            <p className="mt-1 text-sm text-white/70">
              Frame your questions before the next bag order.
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

        {/* Walls and plastering */}
        <section id="walls-plastering" className="scroll-mt-32">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-warm-border lg:col-span-5">
              <Image
                src="/images/concern-plaster-walls.jpg"
                alt="Smooth plastered residential wall and concrete column corner"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="pill">Stage 03</span>
              <h2 className="h2 mt-3">Walls &amp; plastering</h2>
              <p className="mt-3 text-base leading-relaxed text-brand-black/85">
                Cement for plastering walls needs smooth workability and low
                shrinkage. UltraTech PPC is widely used for brickwork and plaster
                because finer particles improve finish and water retention.
              </p>
              <Checks
                items={[
                  "Soak bricks before laying.",
                  "Use clean, silt-free sand and a steady mix ratio.",
                  "Cure plaster with gentle water spraying.",
                ]}
              />
            </div>
          </div>
        </section>

        {/* G+1 */}
        <section id="g-plus-1" className="scroll-mt-32 pt-14">
          <div className="card flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <span className="pill">Stage 04</span>
              <h2 className="h2 mt-3">G+1 homes</h2>
              <p className="mt-3 text-base leading-relaxed text-brand-black/85">
                Design footings and columns for both floors from day one, even if
                the first floor comes later.
              </p>
            </div>
            <Link
              href="/#plan"
              className="link-u inline-flex shrink-0 items-center gap-2 text-sm"
            >
              Open the cement bag estimator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* OPC vs PPC */}
        <section id="ppc-vs-opc" className="scroll-mt-32 pt-14">
          <span className="pill">Comparison</span>
          <h2 className="h2 mt-3">OPC vs PPC cement for house construction</h2>
          <p className="mt-3 max-w-2xl text-base text-brand-black/85">
            Neither is universally better. Follow your structural engineer&rsquo;s
            approved specification and never swap types on site.
          </p>

          <div className="card mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-brand-black text-brand-off-white">
                  <th className="rounded-tl-2xl px-5 py-3.5 font-bold">Factor</th>
                  <th className="px-5 py-3.5 font-bold text-brand-yellow">PPC</th>
                  <th className="rounded-tr-2xl px-5 py-3.5 font-bold">OPC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-warm-border">
                {PPC_OPC_ROWS.map((row) => (
                  <tr key={row.aspect} className="align-top odd:bg-brand-off-white/50">
                    <th scope="row" className="px-5 py-3.5 font-bold text-brand-black">
                      {row.aspect}
                    </th>
                    <td className="px-5 py-3.5 leading-relaxed text-brand-black/85">
                      {row.ppc}
                    </td>
                    <td className="px-5 py-3.5 leading-relaxed text-brand-black/85">
                      {row.opc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="card border-l-4 border-l-brand-yellow p-6">
              <h3 className="text-lg font-extrabold text-brand-black">
                What to ask your engineer
              </h3>
              <Checks
                items={[
                  "Which cement type is specified for footings, columns and slab?",
                  "How many days of curing and shuttering support?",
                  "Do we need waterproofing for the terrace or bathrooms?",
                  "What mix ratio and water control apply on pour day?",
                ]}
              />
            </div>
            <div className="grid gap-3">
              <div className="card p-5">
                <p className="font-extrabold text-brand-black">
                  Coastal, humid or high-rainfall
                </p>
                <p className="mt-1 text-sm text-brand-warm-grey">
                  Denser PPC concrete, proper cover and terrace waterproofing are
                  commonly specified.
                </p>
              </div>
              <div className="card p-5">
                <p className="font-extrabold text-brand-black">
                  Hot, dry or windy
                </p>
                <p className="mt-1 text-sm text-brand-warm-grey">
                  Start curing early, shield fresh slabs from afternoon wind, and
                  never add extra water.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Straight answers */}
        <section id="answers" className="scroll-mt-32 pt-16">
          <AnswerPassages
            ids={[
              "opc-vs-ppc",
              "foundation",
              "rcc-roof-slab",
              "slab-casting",
              "plastering",
              "prevent-dampness",
              "cement-grade",
            ]}
            title="Straight answers by stage"
            openFirst={false}
          />
          <SourcesAndReferences />
        </section>

        {/* End CTA */}
        <section className="mt-14 rounded-2xl bg-brand-black p-8 text-brand-off-white sm:p-10">
          <p className="eyebrow-light">{BRAND_CONFIG.campaignLine}</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Ready to confirm the right cement for your stage?
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/75 sm:text-base">
            Preview a consultation request in English, Hindi or Marathi.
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
