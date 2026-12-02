import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleMetaBar } from "@/components/ui/EditorialTrust";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";

export function Guide3StructuralStages() {
  const articleSchema = buildArticleSchema({
    headline:
      "Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?",
    description:
      "Understand how foundation drawings, RCC specifications, mix design, and curing govern UltraTech cement selection for columns, beams, and roof slabs.",
    anchorPath: "/guides#ultratech-structural-stages",
  });

  return (
    <article
      id="ultratech-structural-stages"
      className="scroll-mt-24 border-b border-brand-warm-border py-12"
    >
      <JsonLd data={articleSchema} />

      <div className="grid items-center gap-8 border-b border-brand-warm-border pb-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
            Article 03 · Cement for Roof Slab &amp; RCC Construction
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
            Which UltraTech Cement for Foundations, Columns, Beams and Roof
            Slabs?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-warm-grey">
            Structural elements cannot be chosen by guesswork. Cement for roof
            slab, foundation, and RCC construction must always match your
            engineer&rsquo;s mix design and site curing plan.
          </p>
          <ArticleMetaBar sourceLabel="ultratechcement.com structural & curing guidance" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden border border-brand-warm-border lg:col-span-5">
          <Image
            src="/images/concern-slab-curing.jpg"
            alt="Residential RCC roof slab under water ponding curing"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            Foundation drawings &amp; soil exposure
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            Foundations sit in direct contact with soil moisture. Confirm
            concrete grade, reinforcement cover blocks, and approved UltraTech
            cement type with your structural engineer before excavation.
          </p>
        </section>

        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            Columns, beams &amp; roof slab requirements
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            RCC framing carries bending and compression loads. Whether your
            engineer specifies UltraTech OPC or PPC depends on shuttering
            timelines, weather, and structural design—never prescribe a grade
            independently.
          </p>
        </section>

        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            Mix design &amp; workmanship
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            Even the right cement underperforms if excess water is added on site
            or if mechanical vibration is skipped during slab and column pours.
          </p>
        </section>

        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            Curing &amp; site discipline
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            Start water ponding on roof slabs promptly after initial set and
            maintain wet curing for the full duration specified by your
            engineer.
          </p>
        </section>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-brand-warm-border bg-brand-concrete-grey/50 p-6">
        <p className="text-base font-extrabold text-brand-black">
          Preparing for foundation or roof slab concreting?
        </p>
        <TrackedCtaLink href="/contact" location="blog_3_structural_stages">
          <span>{BRAND_CONFIG.requestConsultationCta}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </TrackedCtaLink>
      </div>
    </article>
  );
}
