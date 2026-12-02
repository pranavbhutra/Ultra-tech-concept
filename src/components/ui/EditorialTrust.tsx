import { ArrowUpRight, ShieldCheck, BookOpenCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_POLICY, SOURCE_REGISTER } from "@/content/eeat";

export function ArticleMetaBar({ sourceLabel }: { sourceLabel: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-brand-warm-border bg-brand-off-white/70 px-4 py-2.5 text-xs text-brand-warm-grey">
      <span>
        <strong className="text-brand-black">Author:</strong>{" "}
        {EDITORIAL_POLICY.contentOwner}
      </span>
      <span>
        <strong className="text-brand-black">Status:</strong>{" "}
        {EDITORIAL_POLICY.reviewRecord.status}
      </span>
      <span>
        <strong className="text-brand-black">Published / Updated:</strong>{" "}
        {EDITORIAL_POLICY.lastUpdatedDate}
      </span>
      <span>
        <strong className="text-brand-black">Sources:</strong> {sourceLabel}
      </span>
    </div>
  );
}

export function AboutAndEditorialPolicy() {
  return (
    <section
      id="editorial-policy"
      aria-labelledby="about-editorial-heading"
      className="border-t border-brand-warm-border bg-brand-surface p-6 sm:p-10"
    >
      <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
        <ShieldCheck className="h-4 w-4 text-brand-black" aria-hidden="true" />
        <span>Transparency &amp; Editorial Standards</span>
      </div>
      <h2
        id="about-editorial-heading"
        className="mt-2 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl"
      >
        About This Project &amp; Editorial Policy
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-black/85 sm:text-base">
        {BRAND_CONFIG.siteName} is an independent student digital marketing
        concept designed to help first-time Indian homeowners ask informed
        construction questions before buying cement. It is{" "}
        <strong>not</strong> an official corporate website of UltraTech Cement
        Limited.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {EDITORIAL_POLICY.principles.map((item) => (
          <div
            key={item.heading}
            className="border border-brand-warm-border bg-brand-off-white p-5"
          >
            <h3 className="text-base font-extrabold text-brand-black">
              {item.heading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
              {item.body}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-brand-warm-grey">
        <strong>Review Status:</strong> {EDITORIAL_POLICY.reviewRecord.status} ·{" "}
        <strong>Published:</strong> {EDITORIAL_POLICY.publishedDate} ·{" "}
        <strong>Last Updated:</strong> {EDITORIAL_POLICY.lastUpdatedDate}
      </p>
    </section>
  );
}

export function FaqSourceRegister() {
  return (
    <section
      aria-labelledby="source-register-heading"
      className="mt-14 border border-brand-warm-border bg-brand-surface p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
        <BookOpenCheck className="h-4 w-4 text-brand-black" aria-hidden="true" />
        <span>Verification &amp; Citations</span>
      </div>
      <h2
        id="source-register-heading"
        className="mt-2 text-xl font-extrabold tracking-tight text-brand-black sm:text-2xl"
      >
        Official Source Register &amp; Review Status
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-brand-warm-grey">
        All 20 FAQ answers are educational summaries grounded in the verified
        official UltraTech Cement sources below.{" "}
        <strong className="text-brand-black">
          {EDITORIAL_POLICY.reviewRecord.status}.
        </strong>
      </p>

      <div className="mt-5 divide-y divide-brand-warm-border border-y border-brand-warm-border">
        {SOURCE_REGISTER.map((src) => (
          <div
            key={src.id}
            className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
          >
            <div className="sm:col-span-4">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-bold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
              >
                <span>{src.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-0.5 text-xs text-brand-warm-grey">
                {src.publisher} · Accessed {src.accessedDate}
              </p>
            </div>
            <p className="text-sm text-brand-black/85 sm:col-span-8">
              {src.supports}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
