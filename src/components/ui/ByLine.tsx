import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";

/**
 * One muted, labelled line (Author / Published / Last updated) replacing the
 * old multi-line author, affiliation and review block. Labelled text with full
 * month names is what readers, search engines and AI models parse best.
 * Hide everywhere with BRAND_CONFIG.showByline = false.
 */
export function ByLine({ tone = "dark" }: { tone?: "dark" | "light" }) {
  if (!BRAND_CONFIG.showByline) return null;
  const muted = tone === "dark" ? "text-white/60" : "text-brand-warm-grey";
  const strong = tone === "dark" ? "text-white/90" : "text-brand-black";
  return (
    <p className={`byline mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs ${muted}`}>
      <span>
        Author:{" "}
        <Link
          href="/about"
          rel="author"
          className={`author font-bold underline decoration-brand-yellow underline-offset-4 ${strong}`}
        >
          {BRAND_CONFIG.bylineName}
        </Link>
      </span>
      <span>Credentials: {BRAND_CONFIG.bylineCredentials}</span>
      <span>
        Published:{" "}
        <time dateTime={BRAND_CONFIG.publishedISO}>
          {BRAND_CONFIG.publishedLabel}
        </time>
      </span>
      <span>
        Last updated:{" "}
        <time dateTime={BRAND_CONFIG.modifiedISO}>
          {BRAND_CONFIG.modifiedLabel}
        </time>
      </span>
    </p>
  );
}
