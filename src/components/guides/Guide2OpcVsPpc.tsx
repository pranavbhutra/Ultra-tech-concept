import { ArrowRight } from "lucide-react";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { Link } from "@/i18n/routing";
import { GuideShell } from "./GuideShell";

export function Guide2OpcVsPpc() {
  const articleSchema = buildArticleSchema({
    headline: "UltraTech OPC vs PPC Cement: What Home Builders Should Know",
    description:
      "Plain-language comparison of UltraTech OPC and PPC cement for house construction, properties, applications, and why engineer specifications govern selection.",
    anchorPath: "/guides#ultratech-opc-vs-ppc",
    imagePath: "/images/concern-slab-curing.jpg",
    keywords: ["OPC vs PPC cement for house construction"],
  });

  return (
    <>
      <JsonLd data={articleSchema} />
      <GuideShell
        id="ultratech-opc-vs-ppc"
        num="02"
        kicker="OPC vs PPC cement for house construction"
        title="UltraTech OPC vs PPC Cement: What Home Builders Should Know"
        intro="Advice on OPC vs PPC cement for house construction often conflicts. Neither wins everywhere; each is built for different structural and site needs."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6">
            <span className="pill">OPC · IS 269</span>
            <h3 className="mt-3 text-lg font-extrabold text-brand-black">
              Ordinary Portland Cement
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
              Ground from clinker and gypsum, offered in 43 and 53 grades. Gains
              strength faster, so it suits RCC schedules when specified.
            </p>
          </div>
          <div className="card p-6">
            <span className="pill">PPC · IS 1489</span>
            <h3 className="mt-3 text-lg font-extrabold text-brand-black">
              Portland Pozzolana Cement
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-black/85">
              Blended with pozzolanic material. Lower heat, smooth workability for
              plaster, and a dense matrix that resists dampness when cured well.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border-l-4 border-brand-yellow bg-brand-concrete-grey/60 p-5 text-sm leading-relaxed text-brand-black/85">
          <strong className="text-brand-black">Golden rule:</strong> never switch
          between OPC and PPC on site. Follow the drawings and see the{" "}
          <Link href="/cement-for-your-home#ppc-vs-opc" className="link-u">
            full comparison table
          </Link>
          .
        </div>

        <Link
          href="/faq#faq-trigger-ultratech-opc-vs-ppc"
          className="link-u mt-5 inline-flex items-center gap-1.5 text-sm"
        >
          <span>FAQ: Is UltraTech OPC or PPC better?</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </GuideShell>
    </>
  );
}
