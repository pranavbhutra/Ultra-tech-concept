import { ArrowUpRight, BookOpenCheck } from "lucide-react";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import { SOURCE_REGISTER, type SourceCitation } from "@/content/eeat";

/**
 * Compact, collapsed source list. Citations stay in the HTML for readers and
 * AI crawlers, but take zero vertical space until opened.
 */
export function SourcesAndReferences({
  sources = SOURCE_REGISTER,
  title = "Official sources",
}: {
  sources?: SourceCitation[];
  title?: string;
}) {
  return (
    <details className="group mt-8 rounded-2xl border border-brand-warm-border bg-brand-surface">
      <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-brand-black">
        <span className="inline-flex items-center gap-2">
          <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
          {title}
          <span className="rounded-full bg-brand-concrete-grey px-2 py-0.5 text-[11px] font-bold text-brand-warm-grey">
            {sources.length}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="text-lg leading-none transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <ul className="grid gap-x-6 gap-y-3 border-t border-brand-warm-border px-5 py-4 sm:grid-cols-2">
        {sources.map((src) => (
          <li key={src.id}>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
            >
              <span>{src.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-0.5 text-xs text-brand-warm-grey">{src.publisher}</p>
          </li>
        ))}
      </ul>
    </details>
  );
}

/**
 * One slim line replacing the old author / affiliation / review-status blocks.
 */
export function AboutProject() {
  return (
    <section
      id="about"
      aria-label="About this project"
      className="scroll-mt-24 rounded-2xl border border-brand-warm-border bg-brand-concrete-grey/50 px-5 py-4 text-sm text-brand-black/80"
    >
      <span id="editorial-methodology" className="scroll-mt-24" />
      <p>
        <strong className="text-brand-black">Independent student project.</strong>{" "}
        {BRAND_CONFIG.footerDisclaimer} Information is educational and compiled
        from official UltraTech Cement pages and Indian Standards. Always confirm
        cement grade, mix and curing with your structural engineer.{" "}
        <Link href="/about" className="link-u">
          About us
        </Link>
      </p>
    </section>
  );
}
