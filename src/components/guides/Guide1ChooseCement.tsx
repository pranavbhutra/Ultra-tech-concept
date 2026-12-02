import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleMetaBar } from "@/components/ui/EditorialTrust";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { Link } from "@/i18n/routing";

export function Guide1ChooseCement() {
  const articleSchema = buildArticleSchema({
    headline: "How to Choose the Right UltraTech Cement for Your Home",
    description:
      "Guide to choosing the best cement for house construction using structural drawings, UltraTech product specifications, and authorised dealer checks.",
    anchorPath: "/guides#choose-ultratech-cement",
  });

  return (
    <article
      id="choose-ultratech-cement"
      className="scroll-mt-24 border-b border-brand-warm-border py-12"
    >
      <span id="best-cement" className="scroll-mt-24" />
      <JsonLd data={articleSchema} />

      <div className="grid items-center gap-8 border-b border-brand-warm-border pb-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
            Article 01 · Best Cement for House Construction
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
            How to Choose the Right UltraTech Cement for Your Home
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-warm-grey">
            Finding the best cement for house construction in India is not about
            guessing from contractor habit—it starts with matching UltraTech
            product specifications to your structural engineer&rsquo;s drawings.
          </p>
          <ArticleMetaBar sourceLabel="ultratechcement.com product specifications" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden border border-brand-warm-border lg:col-span-5">
          <Image
            src="/images/hero-architecture.jpg"
            alt="Modern Indian G+1 home built with engineered concrete"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section>
          <h3 className="text-xl font-extrabold text-brand-black">
            Understanding structural drawings
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85 sm:text-base">
            Every residential project should have approved structural drawings
            that specify concrete grades, reinforcement cover, and cement type.
            Review those notes before placing your first bag order.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-extrabold text-brand-black">
            Identifying construction requirements &amp; UltraTech specifications
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85 sm:text-base">
            UltraTech offers both Ordinary Portland Cement (OPC) and Portland
            Pozzolana Cement (PPC). Your choice depends on whether the work is
            load-bearing RCC or masonry and plastering, as well as local soil
            moisture and climate.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-extrabold text-brand-black">
            Cement selection by application
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85 sm:text-base">
            Treat foundations, columns, beams, roof slabs, and wall plastering
            as distinct stages. See our{" "}
            <Link
              href="/cement-for-your-home"
              className="font-bold underline decoration-brand-yellow decoration-2 underline-offset-4"
            >
              stage-by-stage UltraTech cement guide
            </Link>{" "}
            for details.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-extrabold text-brand-black">
            Questions to ask your engineer &amp; purchasing checks
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-brand-black/85 sm:text-base">
            <li>Which UltraTech cement type and grade is specified per stage?</li>
            <li>How many days of water curing are required after casting?</li>
            <li>Always buy fresh, intact bags from an authorised UltraTech dealer.</li>
          </ul>
        </section>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-brand-warm-border bg-brand-surface p-6">
        <div>
          <p className="text-base font-extrabold text-brand-black">
            Need help framing your specification questions?
          </p>
          <p className="mt-1 text-sm text-brand-warm-grey">
            Preview our UltraTech expert consultation flow or check official channels.
          </p>
        </div>
        <TrackedCtaLink href="/contact" location="blog_1_choose_cement">
          <span>{BRAND_CONFIG.consultationCta}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </TrackedCtaLink>
      </div>
    </article>
  );
}
