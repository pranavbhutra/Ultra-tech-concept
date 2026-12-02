import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import { VERIFIED_ULTRATECH_STATS } from "@/content/verified-stats";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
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

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tCommon = await getTranslations("common");

  const engineerItems = t.raw("engineerStripItems") as Array<{
    label: string;
    detail: string;
  }>;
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

  const worry0 = worries[0];
  const worry1 = worries[1];
  const worry2 = worries[2];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }])} />

      {/* A. Full-Bleed Cinematic Campaign Hero */}
      <section className="relative flex min-h-[580px] flex-col justify-between overflow-hidden bg-brand-black text-brand-off-white lg:min-h-[680px]">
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
          className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/80 to-brand-black/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-brand-black/35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-block bg-brand-yellow px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-black">
                {BRAND_CONFIG.campaignLine}
              </span>
              <span className="text-xs font-medium tracking-wide text-white/65">
                {tCommon("lastUpdated")}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.04] tracking-tight text-brand-off-white sm:text-5xl lg:text-[4rem]">
              {t("heroTitle")}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-xl">
              {t("heroSubtitle")}
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65">
              {SEO_CONTENT.home.directAnswer}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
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
          </div>
        </div>

        {/* Bottom Architectural Anchor Strip */}
        <div className="relative z-10 border-t border-white/15 bg-brand-black/75 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white/75 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/cement-for-your-home#foundation"
                className="transition-colors hover:text-brand-yellow"
              >
                01 Foundation &amp; Plinth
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
              <span>Plan Your Site</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* B. Engineering Credibility — Editorial Manifesto */}
      <section className="border-b border-brand-warm-border bg-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-6">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-warm-grey">
                Engineering Authority
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-black sm:text-4xl">
                {t("engineerStripTitle")}
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-6" delayMs={80}>
              <p className="font-serif text-2xl italic leading-snug text-brand-black/85 sm:text-3xl">
                &ldquo;A home&rsquo;s strength is decided before the first bag
                is opened on site.&rdquo;
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {engineerItems.map((item, idx) => (
              <Reveal key={item.label} delayMs={idx * 80}>
                <div className="border-t-2 border-brand-black pt-6">
                  <span className="text-xs font-extrabold tracking-[0.2em] text-brand-warm-grey">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold tracking-tight text-brand-black">
                    {item.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-warm-grey">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Verified UltraTech Scale Strip */}
          <div className="mt-16 border border-brand-warm-border bg-brand-surface p-6 sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-brand-warm-border pb-5">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-warm-grey">
                  Verified Company Facts
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl">
                  The Scale Behind UltraTech
                </h2>
              </div>
              <a
                href="https://www.ultratechcement.com/about-us/overview"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
              >
                <span>Source: ultratechcement.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {VERIFIED_ULTRATECH_STATS.map((stat) => (
                <div key={stat.id} className="border-l-4 border-brand-yellow pl-5">
                  <p className="text-3xl font-extrabold tracking-tight tabular-nums text-brand-black sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-brand-black">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-warm-grey">
                    {stat.detail}
                  </p>
                  <p className="mt-2 text-[11px] text-brand-warm-grey/80">
                    {stat.sourceName} · Accessed {stat.accessedDate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Homeowner Concerns — Three Distinct Architectural Compositions */}
      <section className="bg-brand-black text-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
              Why Questions Come First
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-brand-off-white sm:text-5xl">
              {t("worriesTitle")}
            </h2>
          </Reveal>

          {/* Concern 01: Overlapping Split Composition */}
          {worry0 && (
            <Reveal className="mt-14">
              <article className="relative grid items-center lg:grid-cols-12">
                <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-start-1 lg:col-end-9 lg:row-start-1">
                  <Image
                    src="/images/concern-plaster-walls.jpg"
                    alt="Newly plastered and cured residential wall meeting a concrete column corner"
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="relative z-10 border-l-4 border-brand-yellow bg-brand-off-white p-7 text-brand-black shadow-2xl sm:p-10 lg:col-start-8 lg:col-end-13 lg:row-start-1">
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                    01 / Masonry &amp; Plaster
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {worry0.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-brand-warm-grey">
                    {worry0.reassurance}
                  </p>
                  <Link
                    href={worry0.href}
                    className="mt-6 inline-flex items-center gap-2 border-b-2 border-brand-yellow pb-1 text-sm font-extrabold text-brand-black transition-colors hover:text-brand-warm-grey"
                  >
                    <span>{worry0.linkText}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          )}

          {/* Concern 02: Full-Width Panoramic Feature */}
          {worry1 && (
            <Reveal className="mt-12 lg:mt-16">
              <article className="relative min-h-[380px] overflow-hidden border border-white/15 sm:min-h-[440px]">
                <Image
                  src="/images/concern-slab-curing.jpg"
                  alt="Residential RCC roof slab under water ponding curing"
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/65 to-transparent"
                />
                <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-end p-6 sm:min-h-[440px] sm:p-10 lg:max-w-2xl">
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-yellow">
                    02 / Roof Slab &amp; Curing
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-off-white sm:text-4xl">
                    {worry1.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/80">
                    {worry1.reassurance}
                  </p>
                  <div>
                    <Link
                      href={worry1.href}
                      className="mt-5 inline-flex items-center gap-2 border-b-2 border-brand-yellow pb-1 text-sm font-extrabold text-brand-off-white transition-colors hover:text-brand-yellow"
                    >
                      <span>{worry1.linkText}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Concern 03: Reversed Asymmetric Split */}
          {worry2 && (
            <Reveal className="mt-12 lg:mt-16">
              <article className="grid items-center gap-8 border border-white/15 bg-neutral-950 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-yellow">
                    03 / Structural Longevity
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-off-white sm:text-3xl">
                    {worry2.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/75">
                    {worry2.reassurance}
                  </p>
                  <Link
                    href={worry2.href}
                    className="mt-6 inline-flex items-center gap-2 border-b-2 border-brand-yellow pb-1 text-sm font-extrabold text-brand-off-white transition-colors hover:text-brand-yellow"
                  >
                    <span>{worry2.linkText}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <div className="relative aspect-[16/9] overflow-hidden lg:col-span-7">
                  <Image
                    src="/images/hero-architecture.jpg"
                    alt="Contemporary Indian concrete residence built for long-term durability"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-bottom transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </section>

      {/* D. Audience Section — Architectural Blueprint Mosaic */}
      <section className="border-b border-brand-warm-border bg-brand-concrete-grey/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-warm-grey">
                  Every Role on Site
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
                  {t("personasTitle")}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-warm-grey sm:text-base">
                  Whether you are building your family&rsquo;s first home or
                  supervising concrete pours on site, clear material questions
                  keep everyone aligned.
                </p>
              </div>
            </Reveal>

            <div className="space-y-6 lg:col-span-8">
              <div className="grid gap-6 sm:grid-cols-2">
                {personas.slice(0, 2).map((persona, idx) => (
                  <Reveal key={persona.role} delayMs={idx * 70}>
                    <div
                      className={`flex h-full flex-col justify-between border border-brand-warm-border p-7 ${
                        idx === 0
                          ? "bg-brand-black text-brand-off-white"
                          : "bg-brand-surface text-brand-black"
                      }`}
                    >
                      <span
                        className={`text-xs font-extrabold uppercase tracking-[0.18em] ${
                          idx === 0
                            ? "text-brand-yellow"
                            : "text-brand-warm-grey"
                        }`}
                      >
                        0{idx + 1} / Homeowner
                      </span>
                      <div className="mt-10">
                        <h3 className="text-xl font-extrabold tracking-tight">
                          {persona.role}
                        </h3>
                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            idx === 0
                              ? "text-white/75"
                              : "text-brand-warm-grey"
                          }`}
                        >
                          {persona.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="divide-y divide-brand-warm-border border border-brand-warm-border bg-brand-surface px-6 sm:px-8">
                {personas.slice(2).map((persona, idx) => (
                  <div
                    key={persona.role}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="text-xs font-extrabold tabular-nums text-brand-warm-grey sm:col-span-1">
                      0{idx + 3}
                    </span>
                    <h3 className="text-base font-extrabold text-brand-black sm:col-span-5">
                      {persona.role}
                    </h3>
                    <p className="text-sm text-brand-warm-grey sm:col-span-6">
                      {persona.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Interactive Planning Suite (#plan) */}
      <section
        id="plan"
        className="scroll-mt-20 border-b border-brand-warm-border bg-brand-off-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-warm-grey">
              Interactive Planning Instruments
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
              {t("planTitle")}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BuilderChecklist />
            </div>
            <div className="lg:col-span-5">
              <CementEstimator />
            </div>
          </div>
        </div>
      </section>

      {/* F. Home-Building Guides — Magazine Spread */}
      <section className="border-b border-brand-warm-border bg-brand-concrete-grey/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-warm-grey">
                Editorial Knowledge Library
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
                Home Building Guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold tracking-wide text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
            >
              <span>Open full reading room</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <article className="group flex flex-col border border-brand-warm-border bg-brand-surface">
              <div className="relative h-64 overflow-hidden bg-brand-concrete-grey sm:h-72">
                <Image
                  src="/images/concern-plaster-walls.jpg"
                  alt="Smooth plastered residential wall and concrete column corner"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                  Article 01 · Best Cement Selection
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black">
                  How to Choose the Right UltraTech Cement for Your Home
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-warm-grey sm:text-base">
                  Learn how to choose cement for house construction using your
                  structural engineer&rsquo;s drawings, UltraTech product
                  specifications, and authorised dealer checks.
                </p>
                <div className="mt-auto pt-6">
                  <Link
                    href="/guides#choose-ultratech-cement"
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4"
                  >
                    <span>Read Article 01</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            <article className="group flex flex-col border border-brand-warm-border bg-brand-surface">
              <div className="relative h-64 overflow-hidden bg-brand-concrete-grey sm:h-72">
                <Image
                  src="/images/concern-slab-curing.jpg"
                  alt="Residential RCC roof slab under water ponding curing"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                  Articles 02–05 · OPC vs PPC, Slabs &amp; Site Checks
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black">
                  UltraTech OPC vs PPC, Roof Slabs &amp; Site Quality Guides
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-warm-grey sm:text-base">
                  Explore all five UltraTech home-building articles covering
                  foundation and RCC slabs, site packaging verification,
                  storage, and a complete construction checklist.
                </p>
                <div className="mt-auto pt-6">
                  <Link
                    href="/guides#check-and-store-ultratech"
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4"
                  >
                    <span>Explore all 5 guides</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* G. How It Works — Architectural Timeline */}
      <section className="border-b border-brand-warm-border bg-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-warm-grey">
              3-Step Consultation Flow
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
              {t("howItWorksTitle")}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {howItWorksSteps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80}>
                <div className="relative border-t-2 border-brand-black pt-6">
                  <span
                    aria-hidden="true"
                    className="block text-5xl font-extrabold tracking-tighter text-brand-black/15"
                  >
                    0{item.step}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight text-brand-black">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-warm-grey">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. Dramatic Final Consultation CTA */}
      <section className="relative overflow-hidden bg-brand-black text-brand-off-white">
        <Image
          src="/images/final-cta-monolith.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-brand-black/50"
        />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand-yellow">
              {BRAND_CONFIG.campaignLine}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-off-white sm:text-5xl">
              {t("finalCtaTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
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
