import { ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { Link } from "@/i18n/routing";
import { GuideShell } from "./GuideShell";

const STRUCTURAL_ELEMENTS = [
  {
    name: "Foundations",
    role: "Carry the whole house into damp soil.",
    askEngineer: "Which cement, grade and cover suit our soil report?",
    avoid: "Skipping curing or cover in damp soil.",
  },
  {
    name: "Columns",
    role: "Vertical RCC members carrying load to footings.",
    askEngineer: "What mix ratio and de-shuttering schedule apply?",
    avoid: "Poor compaction around dense steel.",
  },
  {
    name: "Beams",
    role: "Horizontal RCC spans supporting slabs and walls.",
    askEngineer: "Confirm grade, bar lapping and prop duration.",
    avoid: "Adding water to ease pouring around stirrups.",
  },
  {
    name: "RCC construction",
    role: "Steel resists tension, concrete resists compression.",
    askEngineer: "Is OPC 43/53 or PPC specified in the RCC drawings?",
    avoid: "Switching cement types without approval.",
  },
  {
    name: "Roof slabs",
    role: "Exposed to sun and monsoon across the full span.",
    askEngineer: "Confirm cement, vibration plan and ponding days.",
    avoid: "Rushing formwork removal or stopping curing early.",
  },
  {
    name: "Plastering walls",
    role: "Protective mortar layer that blocks dampness.",
    askEngineer: "Confirm mortar ratio and whether PPC is specified.",
    avoid: "Plastering dry bricks or silty sand.",
  },
] as const;

export function Guide3StructuralStages() {
  const articleSchema = buildArticleSchema({
    headline:
      "Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?",
    description:
      "Understand how foundation drawings, RCC specifications, mix design, and curing govern UltraTech cement selection for columns, beams, and roof slabs.",
    anchorPath: "/guides#ultratech-structural-stages",
    imagePath: "/images/concern-slab-curing.jpg",
    keywords: [
      "cement for roof slab",
      "cement for RCC construction",
      "cement for house foundation",
    ],
  });

  return (
    <>
      <JsonLd data={articleSchema} />
      <GuideShell
        id="ultratech-structural-stages"
        num="03"
        kicker="Cement for roof slab & RCC construction"
        title="Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?"
        intro="Cement for roof slab, foundation and RCC construction must match your engineer's mix design and curing plan, never guesswork."
        image="/images/concern-slab-curing.jpg"
        imageAlt="Residential RCC roof slab under water ponding curing"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STRUCTURAL_ELEMENTS.map((el) => (
            <section key={el.name} className="card flex flex-col p-5">
              <h3 className="text-lg font-extrabold text-brand-black">
                {el.name}
              </h3>
              <p className="mt-1 text-sm text-brand-warm-grey">{el.role}</p>
              <dl className="mt-4 space-y-2 border-t border-brand-warm-border pt-3 text-sm">
                <div>
                  <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-warm-grey">
                    Ask your engineer
                  </dt>
                  <dd className="text-brand-black/85">{el.askEngineer}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-warm-grey">
                    Avoid
                  </dt>
                  <dd className="text-brand-black/85">{el.avoid}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-concrete-grey/60 p-5">
          <p className="text-sm text-brand-black/85">
            Preparing to pour?{" "}
            <Link href="/faq" className="link-u">
              Read structural FAQs
            </Link>
          </p>
          <TrackedCtaLink href="/contact" location="blog_3_structural_stages">
            <span>{BRAND_CONFIG.requestConsultationCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TrackedCtaLink>
        </div>
      </GuideShell>
    </>
  );
}
