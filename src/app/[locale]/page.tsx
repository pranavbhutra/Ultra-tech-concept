import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Droplets,
  Layers,
  Hammer,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { VERIFIED_ULTRATECH_STATS } from "@/content/verified-stats";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildEstimatorSchema,
  buildWebPageSchema,
} from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { AnswerPassages } from "@/components/ui/AnswerPassages";
import { Reveal } from "@/components/ui/Reveal";
import { ByLine } from "@/components/ui/ByLine";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { BuilderChecklist } from "@/components/home/BuilderChecklist";
import { CementEstimator } from "@/components/home/CementEstimator";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return buildPageMetadata("home", locale);
}

const STAGES = [
  {
    icon: Layers,
    title: "Foundation & plinth",
    focus: "Soil moisture and cover over steel",
    ask: "Which UltraTech OPC or PPC matches our soil test?",
    href: "/cement-for-your-home#foundation",
  },
  {
    icon: Building2,
    title: "Columns, beams & roof slab",
    focus: "Load, compaction and curing days",
    ask: "What grade, mix ratio and curing period are in the RCC schedule?",
    href: "/cement-for-your-home#roof-slab",
  },
  {
    icon: Hammer,
    title: "Masonry & plastering",
    focus: "Workability and crack control",
    ask: "Is PPC specified for mortar and plaster?",
    href: "/cement-for-your-home#walls-plastering",
  },
  {
    icon: Droplets,
    title: "G+1 and later floors",
    focus: "Design both floors from day one",
    ask: "Are footings and columns sized for the first floor?",
    href: "/cement-for-your-home#g-plus-1",
  },
] as const;

const QUICK_REF = [
  {
    stage: "Foundation & plinth",
    cement: "OPC 43/53 or PPC, as per soil report",
    rule: "IS 456:2000: 50 mm minimum cover for footings",
    curing: "7 days (OPC), 10 days (PPC)",
  },
  {
    stage: "Columns, beams & roof slab",
    cement: "OPC 43/53 (IS 269) or PPC (IS 1489), as per RCC drawings",
    rule: "Needle vibrator, controlled water-cement ratio",
    curing: "7 days (OPC), 10 days (PPC); longer in hot, dry weather",
  },
  {
    stage: "Masonry & plastering",
    cement: "PPC commonly specified for mortar and plaster",
    rule: "Pre-wet bricks, clean silt-free sand, set mix ratio",
    curing: "Gentle water curing for the period set on site",
  },
  {
    stage: "Storage on site",
    cement: "Any bag, dry and sealed until use",
    rule: "IS 4082:1996: 150 to 200 mm above floor, max 10 bags high",
    curing: "Not applicable",
  },
] as const;

const WORRY_IMAGES = [
  {
    src: "/images/concern-plaster-walls.jpg",
    alt: "Newly plastered and cured residential wall meeting a concrete column corner",
  },
  {
    src: "/images/concern-slab-curing.jpg",
    alt: "Residential RCC roof slab under water ponding curing",
  },
  {
    src: "/images/hero-architecture.jpg",
    alt: "Contemporary Indian concrete residence built for long-term durability",
  },
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tCommon = await getTranslations("common");

  const worries = t.raw("worries") as Array<{
    title: string;
    reassurance: string;
    linkText: string;
    href: string;
  }>;
  const personas = t.raw("personas") as Array<{
    role: string;
    detail: string;
  }>;
  const howItWorksSteps = t.raw("howItWorksSteps") as Array<{
    step: string;
    title: string;
    detail: string;
  }>;

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }])} />
      <JsonLd
        data={buildWebPageSchema({
          name: SEO_CONTENT.home.title,
          description: SEO_CONTENT.home.description,
          path: "/",
        })}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "Best cement for house construction in India",
          description: SEO_CONTENT.home.description,
          anchorPath: "/",
          keywords: [
            "best cement for house construction",
            "best cement for home construction in India",
            "house construction material checklist",
            "home construction cost calculator",
          ],
        })}
      />
      <JsonLd data={buildEstimatorSchema()} />

      {/* 1. Hero */}
      <section className="relative isolate flex min-h-[560px] flex-col justify-between overflow-hidden bg-brand-black text-brand-off-white lg:min-h-[640px]">
        <Image
          src="/images/hero-architecture.jpg"
          alt="Modern Indian G+1 family home nearing completion at golden hour with exposed concrete and natural stone"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/75 to-brand-black/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-brand-black/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-24">
          <div className="max-w-3xl">
            <span className="pill">{BRAND_CONFIG.campaignLine}</span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.04] tracking-tight text-brand-off-white sm:text-5xl lg:text-[3.75rem]">
              {t("heroTitle")}
            </h1>
            <p
              data-speakable
              className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-xl"
            >
              {t("heroSubtitle")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <TrackedCtaLink href="/contact" location="home_hero">
                <span>{tCommon("ctaPrimary")}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TrackedCtaLink>
              <Link
                href="/guides"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/30 bg-brand-black/40 px-5 py-3 text-sm font-bold tracking-wide text-brand-off-white backdrop-blur-sm transition-colors hover:border-brand-yellow hover:text-brand-yellow"
              >
                <span>{t("heroSecondary")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ByLine />
          </div>
        </div>

        <div className="relative z-10 border-t border-white/15 bg-brand-black/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white/75 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/cement-for-your-home#foundation"
                className="transition-colors hover:text-brand-yellow"
              >
                01 Foundation
              </Link>
              <Link
                href="/cement-for-your-home#roof-slab"
                className="transition-colors hover:text-brand-yellow"
              >
                02 RCC Roof Slab
              </Link>
              <Link
                href="/cement-for-your-home#walls-plastering"
                className="hidden transition-colors hover:text-brand-yellow sm:inline"
              >
                03 Masonry &amp; Plaster
              </Link>
            </div>
            <a
              href="#plan"
              className="inline-flex items-center gap-1.5 text-brand-yellow transition-opacity hover:opacity-80"
            >
              <span>Plan your site</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Quick answer + verified scale */}
      <section
        id="about-campaign"
        className="section-y border-b border-brand-warm-border bg-brand-off-white"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Quick answer</p>
            <h2 className="h2 mt-2">
              Best cement for house construction in India?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-black/85 sm:text-lg">
              The best cement for home construction in India is the type and
              grade your structural engineer specifies for each stage. Most
              homes use{" "}
              <strong className="font-extrabold">OPC 43/53</strong> for RCC and{" "}
              <strong className="font-extrabold">PPC</strong> for masonry and
              plaster. IS 456:2000 sets minimum moist curing at 7 days for OPC
              and 10 days for PPC, and IS 4082:1996 limits cement stacks to 10
              bags high.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/cement-for-your-home#ppc-vs-opc" className="link-u">
                Compare OPC vs PPC
              </Link>
              <Link href="/guides#choose-ultratech-cement" className="link-u">
                How to choose cement
              </Link>
              <a href="#answers" className="link-u">
                Read straight answers
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={80}>
            <div className="card p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <p className="eyebrow">UltraTech at a glance</p>
                <a
                  href="https://www.ultratechcement.com/about-us/overview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
                >
                  Official source
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                {VERIFIED_ULTRATECH_STATS.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-xl bg-brand-off-white p-3 sm:p-4"
                  >
                    <dd className="text-xl font-extrabold tracking-tight tabular-nums text-brand-black sm:text-3xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-[11px] font-semibold leading-snug text-brand-warm-grey sm:text-xs">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-brand-warm-grey">
                Across India, UAE, Bahrain and Sri Lanka; RMC plants operate in
                179 cities. Figures from ultratechcement.com, accessed 2
                December 2026.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="rounded-2xl border border-brand-warm-border bg-brand-concrete-grey/50 px-5 py-3 text-xs leading-relaxed text-brand-black/75 sm:text-sm">
            <strong className="text-brand-black">Credentials:</strong>{" "}
            university business students, not engineers. We compiled this guide
            from UltraTech Cement&rsquo;s official pages and the Indian Standards
            named in each answer, and we built the bag estimator from the
            thumb-rules shown in the planner below.{" "}
            <strong className="text-brand-black">Independent student concept.</strong>{" "}
            {BRAND_CONFIG.footerDisclaimer}{" "}
            <Link href="/about" className="link-u">
              About us
            </Link>
          </p>
        </div>
      </section>

      {/* 3. Cement by stage */}
      <section className="section-y border-b border-brand-warm-border bg-brand-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Stage by stage</p>
              <h2 className="h2 mt-2">One question per stage</h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-brand-black/80">
                Cement for house construction changes with each stage, so one cement question per stage works better than one answer for the whole house. Foundations sit in soil moisture and need 50 mm of cover over steel (IS 456:2000). RCC columns, beams and roof slabs need a specified grade and 7 days of moist curing with OPC or 10 days with PPC. Plaster and masonry need workable mortar. A G+1 home needs footings sized for both floors from day one. Take each question to your structural engineer.
              </p>
            </div>
            <Link href="/cement-for-your-home" className="link-u text-sm">
              Full stage guide
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <Reveal key={stage.title} delayMs={idx * 60}>
                  <Link
                    href={stage.href}
                    className="card card-hover group flex h-full flex-col p-5"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow text-brand-black">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold tracking-tight text-brand-black">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-sm text-brand-warm-grey">
                      {stage.focus}
                    </p>
                    <p className="mt-4 border-t border-brand-warm-border pt-3 text-sm font-semibold leading-snug text-brand-black">
                      <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-warm-grey">
                        Ask your engineer
                      </span>
                      {stage.ask}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-extrabold text-brand-black">
                      See guidance
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="card mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="border-b border-brand-warm-border px-5 py-3 text-left text-sm font-extrabold text-brand-black">
                Cement quick reference by stage (always confirm with your structural engineer)
              </caption>
              <thead>
                <tr className="bg-brand-off-white text-xs uppercase tracking-[0.12em] text-brand-warm-grey">
                  <th scope="col" className="px-5 py-3 font-extrabold">Stage</th>
                  <th scope="col" className="px-5 py-3 font-extrabold">Typically specified</th>
                  <th scope="col" className="px-5 py-3 font-extrabold">Standard or rule</th>
                  <th scope="col" className="px-5 py-3 font-extrabold">Minimum moist curing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-warm-border">
                {QUICK_REF.map((row) => (
                  <tr key={row.stage} className="align-top">
                    <th scope="row" className="px-5 py-3 font-bold text-brand-black">{row.stage}</th>
                    <td className="px-5 py-3 text-brand-black/85">{row.cement}</td>
                    <td className="px-5 py-3 text-brand-black/85">{row.rule}</td>
                    <td className="px-5 py-3 text-brand-black/85">{row.curing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Worries */}
      <section className="section-y bg-brand-black text-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow-light">Why questions come first</p>
            <h2 className="h2 mt-2 max-w-2xl !text-brand-off-white">
              {t("worriesTitle")}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {worries.slice(0, 3).map((worry, idx) => (
              <Reveal key={worry.title} delayMs={idx * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={WORRY_IMAGES[idx]?.src ?? WORRY_IMAGES[0].src}
                      alt={WORRY_IMAGES[idx]?.alt ?? WORRY_IMAGES[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-brand-yellow px-2.5 py-1 text-[11px] font-extrabold tabular-nums text-brand-black">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-extrabold tracking-tight text-brand-off-white">
                      {worry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">
                      {worry.reassurance}
                    </p>
                    <Link
                      href={worry.href}
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-extrabold text-brand-yellow hover:underline"
                    >
                      <span>{worry.linkText}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Planner */}
      <section
        id="plan"
        className="section-y scroll-mt-20 border-b border-brand-warm-border bg-brand-off-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Free planning tools</p>
            <h2 className="h2 mt-2">
              House construction material checklist &amp; cement bag estimator
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-warm-grey">
              Looking for a home construction cost calculator? This tool
              estimates{" "}
              <strong className="text-brand-black">cement bags only</strong>, not
              the total cost of building a house. It applies an indicative
              thumb-rule of 0.38 to 0.45 fifty-kilogram bags per square foot for
              a new home and multiplies plot area by 1.95 for G+1 or 2.9 for
              G+2. A 1,000 sq ft plot with G+1 therefore shows roughly 740 to 880
              bags. Steel, sand, labour and foundation depth are not included, so
              confirm final quantities with your structural engineer.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BuilderChecklist />
            </div>
            <div className="lg:col-span-5">
              <CementEstimator />
            </div>
          </div>

          <details className="group card mt-6">
            <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-brand-black">
              How to read your estimate
              <span
                aria-hidden="true"
                className="text-lg leading-none transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="grid gap-4 border-t border-brand-warm-border p-5 text-sm sm:grid-cols-3">
              <div>
                <p className="font-bold text-brand-black">It helps with</p>
                <p className="mt-1 text-brand-warm-grey">
                  Early bag-count planning from built-up area and floors.
                </p>
              </div>
              <div>
                <p className="font-bold text-brand-black">It does not cover</p>
                <p className="mt-1 text-brand-warm-grey">
                  Rupee cost, soil depth, steel tonnage or concrete mix design.
                </p>
              </div>
              <div>
                <p className="font-bold text-brand-black">Confirm with your engineer</p>
                <p className="mt-1 text-brand-warm-grey">
                  Exact OPC/PPC grade, mix ratio and bill of quantities.
                </p>
              </div>
            </div>
          </details>
        </div>
      </section>

      {/* 6. Straight answers (collapsed, crawlable) */}
      <section
        id="answers"
        className="section-y scroll-mt-20 border-b border-brand-warm-border bg-brand-concrete-grey/50"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <AnswerPassages
            ids={[
              "best-cement",
              "choose-cement",
              "cost-calculator",
              "material-checklist",
              "ultratech-scale",
            ]}
            title="Straight answers for first-time builders"
            intro="Tap a question for a complete, source-linked answer."
          />
        </div>
      </section>

      {/* 7. Audience chips */}
      <section className="section-y border-b border-brand-warm-border bg-brand-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Every role on site</p>
            <h2 className="h2 mt-2">{t("personasTitle")}</h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-brand-black/80">
                This cement guide is written for five groups: first-time builders planning a G or G+1 family home, families renovating or extending (adding a floor, repairing damp walls), engineers, contractors and masons who advise on stage-wise cement choice and curing, building-material dealers who help customers pick and store the right bag, and architects and supervisors who align structural durability with finishing quality. Each group gets plain-language answers backed by IS 269, IS 1489, IS 456:2000 and IS 4082:1996.
              </p>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {personas.map((persona, idx) => (
              <li
                key={persona.role}
                className={`rounded-2xl border p-4 ${
                  idx === 0
                    ? "border-brand-black bg-brand-black text-brand-off-white"
                    : "border-brand-warm-border bg-brand-off-white"
                }`}
              >
                <p className="text-sm font-extrabold leading-snug">
                  {persona.role}
                </p>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    idx === 0 ? "text-white/70" : "text-brand-warm-grey"
                  }`}
                >
                  {persona.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Guides */}
      <section className="section-y border-b border-brand-warm-border bg-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Home building guides</p>
              <h2 className="h2 mt-2">Read before you pour</h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-brand-black/80">
                The five home building guides cover how to choose cement against your drawings, how OPC and PPC differ under IS 269 and IS 1489, which cement suits foundations and roof slabs, how to check and store bags under IS 4082:1996 (raised 150 to 200 mm, no more than 10 bags high), and a 22-item material checklist. Read guide 01 first, then the one for your current stage.
              </p>
            </div>
            <Link href="/guides" className="link-u text-sm">
              All 5 guides
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {
                img: "/images/concern-plaster-walls.jpg",
                alt: "Smooth plastered residential wall and concrete column corner",
                tag: "Guide 01",
                title: "How to Choose the Right UltraTech Cement for Your Home",
                body: "Match cement to drawings, stage and site, then verify at the dealer.",
                href: "/guides#choose-ultratech-cement",
                cta: "Read guide 01",
              },
              {
                img: "/images/concern-slab-curing.jpg",
                alt: "Residential RCC roof slab under water ponding curing",
                tag: "Guides 02–05",
                title: "OPC vs PPC, Roof Slabs & Site Quality Checks",
                body: "Foundation and RCC, bag checks, storage and a full checklist.",
                href: "/guides#check-and-store-ultratech",
                cta: "Explore all 5 guides",
              },
            ].map((g) => (
              <article
                key={g.title}
                className="card card-hover group flex flex-col overflow-hidden"
              >
                <div className="relative h-52 overflow-hidden bg-brand-concrete-grey sm:h-60">
                  <Image
                    src={g.img}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="eyebrow">{g.tag}</span>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight text-brand-black sm:text-2xl">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-warm-grey">{g.body}</p>
                  <Link
                    href={g.href}
                    className="link-u mt-auto inline-flex items-center gap-2 pt-5 text-sm"
                  >
                    <span>{g.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. How it works */}
      <section className="section-y border-b border-brand-warm-border bg-brand-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow">Three steps</p>
            <h2 className="h2 mt-2">{t("howItWorksTitle")}</h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-brand-black/80">
                Using this guide takes three steps: learn which cement fits your current construction stage, plan your material with the checklist and bag estimator (about 0.38 to 0.45 bags per sq ft for a new build), then take your questions to your engineer and dealer before ordering. The guide never shows prices and never replaces an engineer.
              </p>
          </Reveal>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {howItWorksSteps.map((item, idx) => (
              <li key={item.step}>
                <Reveal delayMs={idx * 80}>
                  <div className="card h-full p-6">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-black text-sm font-extrabold text-brand-yellow"
                    >
                      {item.step}
                    </span>
                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-brand-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="relative isolate overflow-hidden bg-brand-black text-brand-off-white">
        <Image
          src="/images/final-cta-monolith.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-brand-black/40"
        />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow-light">{BRAND_CONFIG.campaignLine}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-off-white sm:text-5xl">
              {t("finalCtaTitle")}
            </h2>
            <p className="mt-4 text-base text-white/80 sm:text-lg">
              {t("finalCtaBody")}
            </p>
          </div>
          <TrackedCtaLink href="/contact" location="home_final_cta">
            <span>{tCommon("ctaPrimary")}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TrackedCtaLink>
        </div>
      </section>
    </>
  );
}
