# UltraTech Cement — Concept Guide (Student Project)

An independent, unofficial student concept project built with Next.js App Router, TypeScript, Tailwind CSS, and `next-intl` (English, Hindi, and Marathi). It provides educational home-building cement guidance, an interactive stage-by-stage checklist, a cement bag estimator, and a demo consultation form.

> **Disclaimer:** Student project. Not affiliated with or endorsed by UltraTech Cement. No personal data is collected or stored.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables (copy `.env.example` or create `.env.local`). **No database setup is needed** — all content is static TypeScript/JSON and checklist progress stays in the browser.

   | Variable | Required | Description |
   | --- | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | Optional | Canonical base URL for metadata, `sitemap.xml`, and `robots.txt` (defaults to `https://ultratech-concept.vercel.app`) |
   | `NEXT_PUBLIC_GTM_ID` | Optional | Google Tag Manager container ID; loaded only after explicit user analytics consent |

3. Start the development server:

   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Run the FAQ word-count check (`check:faq`) and build the production app
- `npm run lint` — Run ESLint (`next lint`)
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run check:faq` — Verify every FAQ answer in `src/content/faqs.ts` is strictly `<= 50` words
- `npm run export:seo` — Export SEO metadata and keyword mapping to CSV
- `npm run test` — Run unit tests with Vitest
- `npm run test:e2e` — Run end-to-end tests with Playwright

## Deployment (Vercel)

This app supports standard Vercel SSR/static deployment with zero database or backend provisioning:

1. Connect the repository to Vercel.
2. Optionally set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GTM_ID` in Project Settings → Environment Variables.
3. Deploy with the default Next.js build command (`npm run build`).
