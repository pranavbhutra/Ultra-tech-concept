import { test, expect } from "@playwright/test";

const KEYWORD_TARGETS: Array<{ route: string; keywords: string[] }> = [
  {
    route: "/",
    keywords: [
      "best cement for house construction",
      "best cement for home construction in India",
      "house construction material checklist",
      "home construction cost calculator",
    ],
  },
  {
    route: "/cement-for-your-home",
    keywords: [
      "how to choose cement for house construction",
      "cement grade for house construction",
      "cement for house foundation",
      "cement for RCC construction",
      "cement for roof slab",
      "OPC vs PPC cement for house construction",
      "cement for plastering walls",
    ],
  },
  {
    route: "/guides",
    keywords: [
      "cement for house foundation",
      "cement for RCC construction",
      "cement for roof slab",
      "cement for plastering walls",
      "OPC vs PPC cement for house construction",
      "how to check cement quality at site",
      "how to store cement at construction site",
      "house construction material checklist",
    ],
  },
  {
    route: "/contact",
    keywords: [
      "UltraTech cement dealer near me",
      "UltraTech cement expert consultation",
    ],
  },
];

test.describe("All 15 finalized SEO keywords rendered in visible HTML", () => {
  for (const target of KEYWORD_TARGETS) {
    test(`${target.route} renders all assigned exact keywords`, async ({
      page,
    }) => {
      await page.goto(target.route);
      const visibleText = await page.locator("main").innerText();
      const lower = visibleText.toLowerCase();

      for (const kw of target.keywords) {
        expect(
          lower,
          `Expected "${kw}" to appear in visible text on ${target.route}`
        ).toContain(kw.toLowerCase());
      }
    });
  }
});
