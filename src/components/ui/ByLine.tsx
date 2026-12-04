import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";

/**
 * One muted line replacing the old multi-line author/affiliation/review block.
 * Gives readers and AI models an author, a publish date and an update date.
 * Hide everywhere with BRAND_CONFIG.showByline = false.
 */
export function ByLine({ tone = "dark" }: { tone?: "dark" | "light" }) {
  if (!BRAND_CONFIG.showByline) return null;
  const muted = tone === "dark" ? "text-white/60" : "text-brand-warm-grey";
  const strong = tone === "dark" ? "text-white/85" : "text-brand-black";
  return (
    <p className={`mt-5 text-xs ${muted}`}>
      By{" "}
      <Link
        href="/about"
        rel="author"
        className={`font-bold underline decoration-brand-yellow underline-offset-4 ${strong}`}
      >
        {BRAND_CONFIG.bylineName}
      </Link>
      <span aria-hidden="true"> · </span>
      Published{" "}
      <time dateTime={BRAND_CONFIG.publishedISO}>
        {BRAND_CONFIG.publishedLabel}
      </time>
      <span aria-hidden="true"> · </span>
      Updated{" "}
      <time dateTime={BRAND_CONFIG.modifiedISO}>
        {BRAND_CONFIG.modifiedLabel}
      </time>
    </p>
  );
}
