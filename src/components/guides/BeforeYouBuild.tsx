import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "@/i18n/routing";
import { OFFICIAL_ULTRATECH_LINKS } from "@/content/verified-stats";
import { BEFORE_YOU_BUILD_QA } from "@/content/before-you-build";

export { BEFORE_YOU_BUILD_QA };
export type { BeforeYouBuildItem } from "@/content/before-you-build";

export function BeforeYouBuild() {
  return (
    <section
      id="before-you-build"
      aria-labelledby="before-you-build-heading"
      className="scroll-mt-32 py-12"
    >
      <p className="eyebrow">Ten questions worth asking</p>
      <h2
        id="before-you-build-heading"
        className="h2 mt-2"
      >
        Before You Build
      </h2>
      <p className="mt-3 max-w-2xl text-base text-brand-warm-grey">
        Practical questions for first-time Indian homeowners to ask their
        engineer, contractor or authorised UltraTech dealer.
      </p>

      <div className="mt-8 space-y-3">
        {BEFORE_YOU_BUILD_QA.map((item, idx) => (
          <details
            key={item.num}
            open={idx === 0}
            className="group card open:border-brand-black/30"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4">
              <span className="flex items-baseline gap-3">
                <span className="text-xs font-extrabold tabular-nums text-brand-warm-grey">
                  {item.num}
                </span>
                <h3 className="text-base font-extrabold tracking-tight text-brand-black sm:text-lg">
                  {item.question}
                </h3>
              </span>
              <ChevronDown
                className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5">
              <p className="max-w-3xl pl-7 text-sm leading-relaxed text-brand-black/85">
                {item.answer}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 pl-7">
                <Link
                  href={item.linkHref}
                  className="link-u inline-flex items-center gap-1.5 text-xs"
                >
                  <span>{item.linkText}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={OFFICIAL_ULTRATECH_LINKS.home}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-warm-grey underline underline-offset-4 hover:text-brand-black"
                >
                  <span>ultratechcement.com</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
