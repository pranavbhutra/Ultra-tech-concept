import { ArrowUpRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildArticleSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { TrackedCtaLink } from "@/components/ui/TrackedCtaLink";
import { Link } from "@/i18n/routing";
import { GuideShell } from "./GuideShell";

const STEPS = [
  {
    title: "Read the drawings",
    body: "Approved structural drawings name the cement type, concrete grade and cover for each element.",
  },
  {
    title: "Match product to stage",
    body: "UltraTech OPC and PPC suit different work: load-bearing RCC versus masonry and plaster.",
  },
  {
    title: "Weigh the site",
    body: "Soil moisture, rainfall and coastal air all change what your engineer specifies.",
  },
  {
    title: "Buy and verify",
    body: "Use an authorised dealer and check the bag, BIS mark and batch date on delivery.",
  },
] as const;

export function Guide1ChooseCement() {
  const articleSchema = buildArticleSchema({
    headline: "How to Choose the Right UltraTech Cement for Your Home",
    description:
      "Guide to choosing the best cement for house construction using structural drawings, UltraTech product specifications, and authorised dealer checks.",
    anchorPath: "/guides#choose-ultratech-cement",
    keywords: [
      "best cement for house construction",
      "how to choose cement for house construction",
    ],
  });

  return (
    <>
      <JsonLd data={articleSchema} />
      <GuideShell
        id="choose-ultratech-cement"
        extraAnchors={["best-cement"]}
        num="01"
        kicker="Best cement for house construction"
        title="How to Choose the Right UltraTech Cement for Your Home"
        intro="Finding the best cement for house construction in India starts with matching UltraTech products to your engineer's drawings, not contractor habit."
        image="/images/hero-architecture.jpg"
        imageAlt="Modern Indian G+1 home built with engineered concrete"
      >
        <ol className="grid gap-4 sm:grid-cols-2">
          {STEPS.map((step, idx) => (
            <li key={step.title} className="card flex gap-4 p-5">
              <span
                aria-hidden="true"
                className="text-3xl font-extrabold tabular-nums text-brand-black/20"
              >
                {idx + 1}
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-brand-black">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-brand-black/80">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-concrete-grey/60 p-5">
          <p className="text-sm text-brand-black/85">
            See the{" "}
            <Link href="/cement-for-your-home" className="link-u">
              stage-by-stage cement guide
            </Link>{" "}
            or{" "}
            <Link href="/faq" className="link-u">
              browse all 20 FAQs
            </Link>
            .
          </p>
          <TrackedCtaLink href="/contact" location="blog_1_choose_cement">
            <span>{BRAND_CONFIG.consultationCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TrackedCtaLink>
        </div>
      </GuideShell>
    </>
  );
}
