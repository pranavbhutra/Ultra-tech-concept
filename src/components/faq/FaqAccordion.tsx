"use client";

import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Plus, Minus } from "lucide-react";
import { Link } from "@/i18n/routing";
import { FAQ_CATEGORIES, FAQS } from "@/content/faqs";
import { pushDataLayer } from "@/lib/tracking";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleToggle(id: string, question: string) {
    const willOpen = openId !== id;
    setOpenId(willOpen ? id : null);
    if (willOpen) {
      pushDataLayer("faq_open", {
        faq_id: id,
        question,
      });
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    const count = FAQS.length;
    let nextIdx: number | null = null;

    if (e.key === "ArrowDown") {
      nextIdx = (idx + 1) % count;
    } else if (e.key === "ArrowUp") {
      nextIdx = (idx - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      buttonRefs.current[nextIdx]?.focus();
    }
  }

  let globalIndex = -1;

  return (
    <div className="space-y-10">
      {/* Category Jump Bar */}
      <nav
        aria-label="FAQ categories"
        className="border border-brand-warm-border bg-brand-surface p-5"
      >
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
          Jump to Category (20 Questions)
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <a
                href={`#${cat.id}`}
                className="inline-flex items-center gap-2 border border-brand-warm-border bg-brand-off-white px-3 py-2 text-xs font-bold text-brand-black transition-colors hover:border-brand-black hover:bg-brand-yellow/30"
              >
                <span className="text-brand-warm-grey">{cat.number}</span>
                <span>{cat.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 5 Categorized Sections */}
      {FAQ_CATEGORIES.map((category) => {
        const items = FAQS.filter((f) => f.categoryId === category.id);
        return (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`heading-${category.id}`}
            className="scroll-mt-24"
          >
            <div className="mb-4 border-l-4 border-brand-yellow pl-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
                Category {category.number}
              </p>
              <h2
                id={`heading-${category.id}`}
                className="mt-1 text-xl font-extrabold tracking-tight text-brand-black sm:text-2xl"
              >
                {category.title}
              </h2>
              <p className="mt-1 text-sm text-brand-warm-grey">
                {category.description}
              </p>
            </div>

            <div className="divide-y divide-brand-warm-border border-y border-brand-warm-border bg-brand-surface">
              {items.map((faq) => {
                globalIndex += 1;
                const currentIdx = globalIndex;
                const isOpen = openId === faq.id;
                const buttonId = `faq-trigger-${faq.id}`;
                const panelId = `faq-panel-${faq.id}`;

                return (
                  <div
                    key={faq.id}
                    className={`border-l-4 transition-colors duration-200 ${
                      isOpen
                        ? "border-brand-yellow bg-brand-off-white/40"
                        : "border-transparent"
                    }`}
                  >
                    <h3>
                      <button
                        ref={(el) => {
                          buttonRefs.current[currentIdx] = el;
                        }}
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(faq.id, faq.question)}
                        onKeyDown={(e) => handleKeyDown(e, currentIdx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-brand-off-white/60 sm:px-7"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span className="text-xs font-extrabold tabular-nums text-brand-warm-grey">
                            {String(currentIdx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-base font-extrabold tracking-tight text-brand-black sm:text-lg">
                            {faq.question}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-all duration-200 ${
                            isOpen
                              ? "border-brand-black bg-brand-black text-brand-yellow"
                              : "border-brand-warm-border bg-brand-off-white text-brand-black"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "pointer-events-none grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-6 pl-11 pr-6 text-sm leading-relaxed text-brand-black/85 sm:px-7 sm:pl-14 sm:text-base">
                          <p className="max-w-2xl">{faq.answer}</p>
                          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                            <Link
                              href={faq.linkHref}
                              tabIndex={isOpen ? 0 : -1}
                              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-black underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-warm-grey"
                            >
                              <span>{faq.linkText}</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            {faq.externalLinkHref && faq.externalLinkText && (
                              <a
                                href={faq.externalLinkHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={isOpen ? 0 : -1}
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-warm-grey underline decoration-brand-warm-border underline-offset-4 hover:text-brand-black"
                              >
                                <span>{faq.externalLinkText}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
