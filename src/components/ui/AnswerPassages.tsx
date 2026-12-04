import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Link } from "@/i18n/routing";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildPassageFaqSchema } from "@/lib/seo-schema";
import { getPassages, type PassageId } from "@/content/passages";

/**
 * Accordion of self-contained answer passages. Native <details>, so it works
 * without JavaScript, and every answer stays in the server-rendered HTML for
 * search engines and AI crawlers while the page stays short for humans.
 */
export function AnswerPassages({
  ids,
  eyebrow = "Straight answers",
  title,
  intro,
  openFirst = true,
  tone = "light",
  withSchema = true,
}: {
  ids: PassageId[];
  eyebrow?: string;
  title: string;
  intro?: string;
  openFirst?: boolean;
  tone?: "light" | "dark";
  withSchema?: boolean;
}) {
  const passages = getPassages(ids);
  const dark = tone === "dark";

  return (
    <div>
      {withSchema && <JsonLd data={buildPassageFaqSchema(passages)} />}
      <p className={dark ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>
      <h2 className={`h2 mt-2 ${dark ? "!text-brand-off-white" : ""}`}>{title}</h2>
      {intro && (
        <p
          className={`mt-3 max-w-2xl text-base ${
            dark ? "text-white/75" : "text-brand-warm-grey"
          }`}
        >
          {intro}
        </p>
      )}

      <div className="mt-8 space-y-3">
        {passages.map((p, idx) => {
          const internal = p.sourceUrl.startsWith("/");
          return (
            <details
              key={p.id}
              id={`answer-${p.id}`}
              open={openFirst && idx === 0}
              className={`group scroll-mt-28 rounded-2xl border transition-colors ${
                dark
                  ? "border-white/15 bg-white/5 open:bg-white/10"
                  : "border-brand-warm-border bg-brand-surface open:border-brand-black/30 open:shadow-sm"
              }`}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5">
                <h3
                  className={`text-base font-extrabold tracking-tight sm:text-lg ${
                    dark ? "text-brand-off-white" : "text-brand-black"
                  }`}
                >
                  {p.question}
                </h3>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform group-open:rotate-180 ${
                    dark ? "text-brand-yellow" : "text-brand-black"
                  }`}
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <p
                  className={`max-w-3xl text-[15px] leading-relaxed ${
                    dark ? "text-white/80" : "text-brand-black/85"
                  }`}
                >
                  {p.answer}
                </p>
                <p className="mt-3 text-xs">
                  <span className={dark ? "text-white/60" : "text-brand-warm-grey"}>
                    Source:{" "}
                  </span>
                  {internal ? (
                    <Link
                      href={p.sourceUrl}
                      className={`font-bold underline decoration-brand-yellow underline-offset-4 ${
                        dark ? "text-brand-off-white" : "text-brand-black"
                      }`}
                    >
                      {p.sourceLabel}
                    </Link>
                  ) : (
                    <a
                      href={p.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 font-bold underline decoration-brand-yellow underline-offset-4 ${
                        dark ? "text-brand-off-white" : "text-brand-black"
                      }`}
                    >
                      {p.sourceLabel}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </p>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
