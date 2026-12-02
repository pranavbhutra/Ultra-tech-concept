import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleMetaBar } from "@/components/ui/EditorialTrust";

export function Guide4CheckAndStore() {
  const articleSchema = buildArticleSchema({
    headline:
      "How to Check and Store UltraTech Cement at Your Construction Site",
    description:
      "Learn how to check cement quality at site, verify authentic UltraTech packaging and batch details, buy from authorised dealers, and store bags safely.",
    anchorPath: "/guides#check-and-store-ultratech",
  });

  return (
    <article
      id="check-and-store-ultratech"
      className="scroll-mt-24 border-b border-brand-warm-border py-12"
    >
      <span id="quality-check" className="scroll-mt-24" />
      <JsonLd data={articleSchema} />

      <div className="grid items-center gap-8 border-b border-brand-warm-border pb-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
            Article 04 · How to Check Cement Quality at Site
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
            How to Check and Store UltraTech Cement at Your Construction Site
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-warm-grey">
            Knowing how to check cement quality at site and how to store cement
            at construction site protects your concrete strength from moisture
            damage and counterfeit risks.
          </p>
          <ArticleMetaBar sourceLabel="ultratechcement.com storage, Store Locator & Get In Touch" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden border border-brand-warm-border lg:col-span-5">
          <Image
            src="/images/concern-plaster-walls.jpg"
            alt="Cleanly finished residential masonry and concrete column corner"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            Genuine product, packaging &amp; batch details
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brand-black/85">
            <li>Inspect that the UltraTech bag stitching and packaging are intact.</li>
            <li>Verify product name, BIS mark, and printed week/month batch details.</li>
            <li>Check that the powder is free-flowing and free of hard lumps.</li>
          </ul>
        </section>

        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            Authorised purchasing channels
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            Always purchase through authorised UltraTech dealers. You can
            locate verified stockists using the{" "}
            <a
              href={OFFICIAL_ULTRATECH_LINKS.storeLocator}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline decoration-brand-yellow decoration-2 underline-offset-4"
            >
              official UltraTech Store Locator
            </a>
            .
          </p>
        </section>

        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            How to store cement at construction site
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-brand-black/85">
            <li>Stack bags on raised wooden pallets away from damp floors and exterior walls.</li>
            <li>Cover stacks with waterproof tarpaulin during rain or humid weather.</li>
            <li>Follow first-in, first-out (FIFO) rotation so older bags are used first.</li>
          </ul>
        </section>

        <section className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            Damaged bags &amp; official support
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            Do not use damp, torn, or hardened bags in structural concrete. If
            you have any product or quality concern, contact UltraTech through
            its{" "}
            <a
              href={OFFICIAL_ULTRATECH_LINKS.getInTouch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold underline decoration-brand-yellow decoration-2 underline-offset-4"
            >
              <span>official Get In Touch channel</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
