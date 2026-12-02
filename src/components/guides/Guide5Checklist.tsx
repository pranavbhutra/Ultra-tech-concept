import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleMetaBar } from "@/components/ui/EditorialTrust";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { Link } from "@/i18n/routing";

export function Guide5Checklist() {
  const articleSchema = buildArticleSchema({
    headline: "The UltraTech Home Construction Checklist: From Planning to Roof",
    description:
      "Complete house construction material checklist covering drawings, foundation, RCC structural work, masonry and plastering walls, roof slab, and storage.",
    anchorPath: "/guides#ultratech-construction-checklist",
  });

  const stages = [
    {
      title: "1. Planning & Structural Drawings",
      body: "Finalise soil testing, architectural layout, and approved structural drawings specifying UltraTech cement type and concrete grades.",
    },
    {
      title: "2. Foundation & Plinth",
      body: "Verify footing depth, reinforcement cover blocks, damp-proof course (DPC) at plinth, and moist curing before backfilling.",
    },
    {
      title: "3. Structural RCC Work & Roof Slab",
      body: "Confirm cement grade, water-cement ratio, vibrator compaction, and 10–14 days of slab ponding curing without rushing shuttering removal.",
    },
    {
      title: "4. Masonry, Plastering Walls & Material Storage",
      body: "Pre-wet bricks, use cohesive mortar for plastering walls, store UltraTech bags on dry pallets, and keep site checklists updated.",
    },
  ];

  return (
    <article
      id="ultratech-construction-checklist"
      className="scroll-mt-24 py-12"
    >
      <span id="avoid-cracks" className="scroll-mt-24" />
      <JsonLd data={articleSchema} />

      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
        Article 05 · House Construction Material Checklist
      </p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
        The UltraTech Home Construction Checklist: From Planning to Roof
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-warm-grey">
        A disciplined house construction material checklist helps prevent
        cracks, dampness, and costly rework. Use this stage-by-stage reference
        alongside our interactive{" "}
        <Link
          href="/#plan"
          className="font-bold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4"
        >
          Home Builder Checklist &amp; Cement Bag Estimator
        </Link>
        .
      </p>
      <ArticleMetaBar sourceLabel="ultratechcement.com home-building resources" />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {stages.map((stage) => (
          <div
            key={stage.title}
            className="border border-brand-warm-border bg-brand-surface p-6"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-black"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-lg font-extrabold text-brand-black">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
                  {stage.body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-brand-black p-8 text-brand-off-white">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
            {BRAND_CONFIG.campaignLine}
          </p>
          <p className="mt-2 text-xl font-extrabold text-brand-off-white sm:text-2xl">
            Want to review your checklist before pouring?
          </p>
          <p className="mt-1 text-sm text-white/75">
            Track your readiness on the Home page or preview our consultation request.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/#plan"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-bold text-brand-off-white transition-colors hover:border-brand-yellow hover:text-brand-yellow"
          >
            <span>Open Interactive Checklist</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <TrackedCtaLink href="/contact" location="blog_5_checklist_end">
            <span>{BRAND_CONFIG.requestConsultationCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TrackedCtaLink>
        </div>
      </div>
    </article>
  );
}
