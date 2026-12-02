import { ArrowRight } from "lucide-react";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArticleMetaBar } from "@/components/ui/EditorialTrust";
import { Link } from "@/i18n/routing";

export function Guide2OpcVsPpc() {
  const articleSchema = buildArticleSchema({
    headline: "UltraTech OPC vs PPC Cement: What Home Builders Should Know",
    description:
      "Plain-language comparison of UltraTech OPC and PPC cement for house construction, properties, applications, and why engineer specifications govern selection.",
    anchorPath: "/guides#ultratech-opc-vs-ppc",
  });

  return (
    <article
      id="ultratech-opc-vs-ppc"
      className="scroll-mt-24 border-b border-brand-warm-border py-12"
    >
      <JsonLd data={articleSchema} />

      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
        Article 02 · OPC vs PPC Cement for House Construction
      </p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-4xl">
        UltraTech OPC vs PPC Cement: What Home Builders Should Know
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-warm-grey">
        Home builders often hear conflicting advice about OPC vs PPC cement for
        house construction. Neither is universally better—each UltraTech product
        is engineered for specific structural and site requirements.
      </p>
      <ArticleMetaBar sourceLabel="ultratechcement.com OPC & PPC guides" />

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            UltraTech OPC (Ordinary Portland Cement)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            Produced by grinding limestone clinker and gypsum, UltraTech OPC
            (commonly 43 and 53 grades) is known for faster early compressive
            strength gain and supports structural RCC schedules when specified
            by your engineer.
          </p>
        </div>
        <div className="border border-brand-warm-border bg-brand-surface p-6">
          <h3 className="text-lg font-extrabold text-brand-black">
            UltraTech PPC (Portland Pozzolana Cement)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
            Manufactured with reactive pozzolanic material, UltraTech PPC
            generates lower heat of hydration, offers smooth workability for
            plastering and masonry, and builds a dense matrix that resists
            dampness when cured well.
          </p>
        </div>
      </div>

      <div className="mt-6 border-l-4 border-brand-yellow bg-brand-concrete-grey/50 p-5">
        <h3 className="text-base font-extrabold text-brand-black">
          Why the engineer&rsquo;s specification matters
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-brand-black/85">
          Never switch between OPC and PPC independently on site. Follow your
          approved structural drawings, and compare full properties in our{" "}
          <Link
            href="/cement-for-your-home#ppc-vs-opc"
            className="font-bold underline decoration-brand-yellow decoration-2 underline-offset-4"
          >
            UltraTech OPC vs PPC comparison table
          </Link>
          .
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2 text-sm font-bold text-brand-black">
        <Link
          href="/faq#faq-trigger-ultratech-opc-vs-ppc"
          className="inline-flex items-center gap-1.5 underline decoration-brand-yellow decoration-2 underline-offset-4"
        >
          <span>See FAQ: Is UltraTech OPC or PPC better?</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
