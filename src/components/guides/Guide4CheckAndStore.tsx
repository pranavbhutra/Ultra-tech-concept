import { ArrowUpRight, Check } from "lucide-react";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { buildArticleSchema, buildHowToSchema } from "@/lib/seo-schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { Link } from "@/i18n/routing";
import { GuideShell } from "./GuideShell";

const CHECK_STEPS = [
  {
    name: "Match product and grade",
    text: "Confirm the product name and grade on the bag match the engineer's specification and the dealer's invoice.",
  },
  {
    name: "Inspect the bag",
    text: "Check that the bag is sealed with intact stitching and no tears or damp patches.",
  },
  {
    name: "Look for the BIS mark",
    text: "Find the BIS standard mark printed on the bag.",
  },
  {
    name: "Read the batch date",
    text: "Check the printed manufacturing week or month and prefer fresh stock.",
  },
  {
    name: "Test the powder",
    text: "Open one bag and confirm the cement is free-flowing with no hard lumps.",
  },
];

const STORE_STEPS = [
  {
    name: "Raise the stack",
    text: "Stack bags on a wooden platform about 150 to 200 mm above the floor, away from external walls.",
  },
  {
    name: "Limit the height",
    text: "Stack no more than 10 bags high, as recommended by IS 4082:1996.",
  },
  {
    name: "Cover and seal",
    text: "Cover stacks with waterproof tarpaulin in rain or humid weather in a dry, closed shed.",
  },
  {
    name: "Rotate stock",
    text: "Use first-in, first-out rotation so the oldest cement is used first.",
  },
];

function Steps({ items }: { items: ReadonlyArray<{ name: string; text: string }> }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((s) => (
        <li key={s.name} className="flex gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-yellow">
            <Check className="h-3 w-3 text-brand-black" aria-hidden="true" />
          </span>
          <p className="text-sm leading-relaxed text-brand-black/85">
            <strong className="text-brand-black">{s.name}.</strong> {s.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Guide4CheckAndStore() {
  const articleSchema = buildArticleSchema({
    headline:
      "How to Check and Store UltraTech Cement at Your Construction Site",
    description:
      "Learn how to check cement quality at site, verify authentic UltraTech packaging and batch details, buy from authorised dealers, and store bags safely.",
    anchorPath: "/guides#check-and-store-ultratech",
    imagePath: "/images/concern-plaster-walls.jpg",
    keywords: [
      "how to check cement quality at site",
      "how to store cement at construction site",
    ],
  });

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={buildHowToSchema({
          name: "How to check cement quality at site",
          description:
            "Five visual checks to run on delivered cement bags before accepting them.",
          path: "/guides#quality-check",
          steps: CHECK_STEPS,
        })}
      />
      <JsonLd
        data={buildHowToSchema({
          name: "How to store cement at a construction site",
          description:
            "Four rules for keeping cement dry and usable on site, based on IS 4082:1996.",
          path: "/guides#store-cement",
          steps: STORE_STEPS,
        })}
      />
      <GuideShell
        id="check-and-store-ultratech"
        extraAnchors={["quality-check"]}
        num="04"
        kicker="Site quality & storage"
        title="How to Check and Store UltraTech Cement at Your Construction Site"
        intro="Knowing how to check cement quality at site and how to store cement at construction site protects strength from moisture damage and counterfeit risk."
        image="/images/concern-plaster-walls.jpg"
        imageAlt="Cleanly finished residential masonry and concrete column corner"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <section className="card p-6">
            <h3 className="text-xl font-extrabold text-brand-black">
              How to check cement quality at site
            </h3>
            <p className="mt-1 text-xs text-brand-warm-grey">
              Visual checks only. They do not replace lab testing.
            </p>
            <Steps items={CHECK_STEPS} />
          </section>

          <section id="store-cement" className="card scroll-mt-32 p-6">
            <h3 className="text-xl font-extrabold text-brand-black">
              How to store cement at construction site
            </h3>
            <p className="mt-1 text-xs text-brand-warm-grey">
              Moisture is the enemy. Keep bags dry and raised.
            </p>
            <Steps items={STORE_STEPS} />
          </section>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="card p-5 text-sm leading-relaxed text-brand-black/85">
            <p className="font-extrabold text-brand-black">
              Authorised purchasing
            </p>
            <p className="mt-1">
              Searching for an UltraTech cement dealer near me? Use the{" "}
              <a
                href={OFFICIAL_ULTRATECH_LINKS.storeLocator}
                target="_blank"
                rel="noopener noreferrer"
                className="link-u"
              >
                official Store Locator
              </a>
              .
            </p>
          </div>
          <div className="card p-5 text-sm leading-relaxed text-brand-black/85">
            <p className="font-extrabold text-brand-black">
              Damaged bags &amp; support
            </p>
            <p className="mt-1">
              Never use damp, torn or hardened bags. Report concerns through{" "}
              <a
                href={OFFICIAL_ULTRATECH_LINKS.getInTouch}
                target="_blank"
                rel="noopener noreferrer"
                className="link-u inline-flex items-center gap-1"
              >
                UltraTech Get In Touch
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>{" "}
              or see the{" "}
              <Link href="/faq" className="link-u">
                FAQs
              </Link>
              .
            </p>
          </div>
        </div>
      </GuideShell>
    </>
  );
}
