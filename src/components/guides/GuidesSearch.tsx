"use client";

import { useEffect, useState } from "react";
import { Search, ArrowRight, X } from "lucide-react";
import { Link } from "@/i18n/routing";
import { FAQS } from "@/content/faqs";
import { BEFORE_YOU_BUILD_QA } from "@/content/before-you-build";

interface SearchEntry {
  title: string;
  snippet: string;
  href: string;
  type: string;
}

const GUIDE_ENTRIES: SearchEntry[] = [
  {
    title: "How to Choose the Right UltraTech Cement for Your Home",
    snippet: "Best cement for house construction, structural drawings, OPC/PPC portfolio, and authorised dealer checks.",
    href: "/guides#choose-ultratech-cement",
    type: "Article 01",
  },
  {
    title: "UltraTech OPC vs PPC Cement: What Home Builders Should Know",
    snippet: "OPC vs PPC cement for house construction, heat of hydration, early strength, and engineer specification.",
    href: "/guides#ultratech-opc-vs-ppc",
    type: "Article 02",
  },
  {
    title: "Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?",
    snippet: "Cement for house foundation, RCC construction, columns, beams, roof slab, and plastering walls.",
    href: "/guides#ultratech-structural-stages",
    type: "Article 03",
  },
  {
    title: "How to Check and Store UltraTech Cement at Your Construction Site",
    snippet: "How to check cement quality at site, packaging, batch details, and how to store cement at construction site.",
    href: "/guides#check-and-store-ultratech",
    type: "Article 04",
  },
  {
    title: "The UltraTech Home Construction Checklist: From Planning to Roof",
    snippet: "Complete house construction material checklist from drawings to roof slab and curing.",
    href: "/guides#ultratech-construction-checklist",
    type: "Article 05",
  },
  ...BEFORE_YOU_BUILD_QA.map((q) => ({
    title: q.question,
    snippet: q.answer,
    href: "/guides#before-you-build",
    type: "Before You Build",
  })),
  ...FAQS.map((f) => ({
    title: f.question,
    snippet: f.answer,
    href: `/faq#${f.id}`,
    type: "FAQ",
  })),
];

export function GuidesSearch({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (typeof window === "undefined" || initialQuery) return;
    const params = new URLSearchParams(window.location.search);
    const urlQ = params.get("q");
    if (urlQ) setQuery(urlQ);
  }, [initialQuery]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? GUIDE_ENTRIES.filter(
        (entry) =>
          entry.title.toLowerCase().includes(trimmed) ||
          entry.snippet.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : [];

  return (
    <section
      aria-label="Search guides and FAQs"
      className="card mb-6 p-4 sm:p-5"
    >
      <form method="get" action="/guides" role="search" className="flex flex-wrap gap-3">
        <label htmlFor="guides-search-input" className="sr-only">
          Search UltraTech home-building guides and FAQs
        </label>
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-warm-grey"
            aria-hidden="true"
          />
          <input
            id="guides-search-input"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides & FAQs (e.g. roof slab, OPC, storage, dealer)..."
            className="min-h-[44px] w-full rounded-xl border border-brand-warm-border bg-brand-off-white pl-10 pr-9 text-sm text-brand-black focus:border-brand-black focus:bg-brand-surface"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-brand-warm-grey hover:text-brand-black"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="min-h-[44px] rounded-xl bg-brand-black px-5 text-sm font-bold text-brand-yellow transition-colors hover:bg-neutral-800"
        >
          Search
        </button>
      </form>

      {trimmed && (
        <div className="mt-4 border-t border-brand-warm-border pt-4" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-warm-grey">
            {matches.length} result{matches.length === 1 ? "" : "s"} for &ldquo;{query.trim()}&rdquo;
          </p>
          {matches.length > 0 ? (
            <ul className="mt-3 divide-y divide-brand-warm-border">
              {matches.map((m) => (
                <li key={`${m.type}-${m.title}`} className="py-2.5">
                  <Link
                    href={m.href}
                    className="group flex items-center justify-between gap-3 text-sm font-bold text-brand-black hover:text-brand-warm-grey"
                  >
                    <span>
                      <span className="mr-2 rounded bg-brand-yellow/40 px-1.5 py-0.5 text-[10px] font-extrabold uppercase">
                        {m.type}
                      </span>
                      {m.title}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-brand-warm-grey">
              No matching guide or FAQ found. Try terms like &ldquo;OPC&rdquo;,
              &ldquo;foundation&rdquo;, &ldquo;roof slab&rdquo;, or &ldquo;storage&rdquo;.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
