# Project Memory — UltraTech Cement Concept Site

## Overview
Independent, unofficial student concept website for UltraTech Cement ("The Engineer's Choice" / campaign **PEHLE POOCHHO. PHIR BANAAO.**), focused on helping Indian home builders and renovators choose suitable cement by construction stage and submit a demo expert consultation request.
**Zero-storage architecture**: No database, no Prisma, no `/admin`, no `/api/*`. The `/contact` form validates client-side with Zod, fires `dataLayer` events, and displays a demo thank-you state without sending or storing personal data.

## Tech Stack
- Next.js 15 (App Router, `next-intl` with `en`, `hi`, `mr`)
- TypeScript + Tailwind CSS (`#FFD000`, `#111111`, `#FAF8F2`, `#E9E7E1`, `#686868`; `Plus Jakarta Sans` + `Noto Sans Devanagari`)
- Zod client-side validation
- Vitest (unit tests) + Playwright (E2E & responsive viewport checks)

## File & Module Index
- `src/config/brand.ts` — Campaign identity (`PEHLE POOCHHO. PHIR BANAAO.`), CTA wording, demo notices
- `src/content/seo.ts`, `src/content/keywords.ts`, `src/content/faqs.ts`, `src/content/verified-stats.ts`, `src/content/geo.ts`, `src/content/eeat.ts` — SEO metadata, all 15 finalized keywords, 20 categorized UltraTech FAQs, verified `ultratechcement.com` statistics, GEO prompt tracking matrix, and E-E-A-T source register & internal audit matrix
- `public/llms.txt`, `public/llms-full.txt` — AI discovery files with full 20-FAQ corpus and verified links
- `src/lib/estimator.ts`, `src/lib/validation.ts`, `src/lib/tracking.ts`, `src/lib/seo-schema.ts`, `src/lib/metadata.ts` — Estimator, Zod schemas, `dataLayer` + audience flags, JSON-LD builders
- `src/components/ui/Reveal.tsx`, `Button.tsx`, `KeyTakeaway.tsx`, `JsonLd.tsx`, `TrackedCtaLink.tsx` — Design system primitives
- `src/app/[locale]/page.tsx` — Home (`/`) architectural editorial layout: cinematic hero, engineering ledger, alternating concern showcases, varied audience bento, `#plan` (`BuilderChecklist` + `CementEstimator`), guides library, 3-step journey, dusk monolith CTA
- `src/app/[locale]/contact/page.tsx` — Contact (`/contact`) client-side validated demo form
- `src/app/[locale]/cement-for-your-home/page.tsx` — Stage-by-stage cement & PPC vs OPC comparison
- `src/app/[locale]/guides/page.tsx` — Modular `GuideBestCement` (`#best-cement`) & `GuideAvoidCracks` (`#avoid-cracks`)
- `src/app/[locale]/faq/page.tsx` — 5-question numbered ARIA accordion + `FAQPage` JSON-LD
- `public/images/*.jpg` — Realistic architectural photography (`hero-architecture.jpg`, `concern-plaster-walls.jpg`, `concern-slab-curing.jpg`, `final-cta-monolith.jpg`)
- `src/app/sitemap.ts`, `src/app/robots.ts`, `public/llms.txt` — SEO & AI crawler files
- `scripts/check-faq-words.ts`, `scripts/export-seo-csv.ts` — Build-time FAQ word check & SEO CSV export
- `tests/unit/*.test.ts`, `tests/e2e/site.spec.ts` — Unit & E2E tests

## Chronological Change Log
- **2026-12-02**: Initial build completed and moved to `C:\Users\Pranav\OneDrive\Desktop\Ultra tech`.
- **2026-12-02**: Complete SEO, AEO, GEO & UltraTech content implementation: verified official stats (`210.1 MTPA`, `35` integrated units, `485` RMC plants), 5 UltraTech blog articles on `/guides`, all 15 finalized keywords, 20 categorized UltraTech FAQs on `/faq`, `FAQPage` JSON-LD, and `llms.txt` + `llms-full.txt`.

## Active State & Todolist
- All `typecheck`, `lint`, `check:faq`, `vitest`, and `next build` checks passing.
- Content placeholders (`[PASTE COPY]`, `[VERIFY FACT]`, `[PASTE TRANSLATION]`, `[VERIFY FORMULA]`) preserved for final copy/translation review.
