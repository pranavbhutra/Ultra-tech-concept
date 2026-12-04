import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { Link } from "@/i18n/routing";
import { GuideShell } from "./GuideShell";

const STAGES = [
  {
    title: "Planning & drawings",
    body: "Soil test, layout and approved structural drawings that name cement type and concrete grade.",
  },
  {
    title: "Foundation & plinth",
    body: "Footing depth, cover blocks, damp-proof course and moist curing before backfilling.",
  },
  {
    title: "RCC work & roof slab",
    body: "Cement grade, water-cement ratio, vibrator compaction and engineer-approved curing days.",
  },
  {
    title: "Masonry, plaster & storage",
    body: "Pre-wet bricks, cohesive mortar, dry raised storage and an up-to-date site log.",
  },
] as const;

export function Guide5Checklist() {
  const articleSchema = buildArticleSchema({
    headline: "The UltraTech Home Construction Checklist: From Planning to Roof",
    description:
      "Complete house construction material checklist covering drawings, foundation, RCC structural work, masonry and plastering walls, roof slab, and storage.",
    anchorPath: "/guides#ultratech-construction-checklist",
    keywords: ["house construction material checklist"],
  });

  return (
    <>
      <JsonLd data={articleSchema} />
      <GuideShell
        id="ultratech-construction-checklist"
        extraAnchors={["avoid-cracks"]}
        num="05"
        kicker="House construction material checklist"
        title="The UltraTech Home Construction Checklist: From Planning to Roof"
        intro={
          <>
            A disciplined house construction material checklist prevents cracks,
            dampness and rework. Pair it with the interactive{" "}
            <Link href="/#plan" className="link-u">
              checklist &amp; cement bag estimator
            </Link>
            .
          </>
        }
      >
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage, idx) => (
            <li key={stage.title} className="card p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-yellow text-sm font-extrabold text-brand-black">
                {idx + 1}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-brand-black">
                {stage.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-warm-grey">
                {stage.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-black p-6 text-brand-off-white">
          <div>
            <p className="eyebrow-light">{BRAND_CONFIG.campaignLine}</p>
            <p className="mt-1.5 text-lg font-extrabold sm:text-xl">
              Review your checklist before pouring.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#plan"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-bold transition-colors hover:border-brand-yellow hover:text-brand-yellow"
            >
              <span>Open interactive checklist</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <TrackedCtaLink href="/contact" location="blog_5_checklist_end">
              <span>{BRAND_CONFIG.requestConsultationCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TrackedCtaLink>
          </div>
        </div>
      </GuideShell>
    </>
  );
}
