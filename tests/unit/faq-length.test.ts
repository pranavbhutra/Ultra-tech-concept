import { describe, expect, it } from "vitest";
import { FAQ_CATEGORIES, FAQS, countWords } from "@/content/faqs";

describe("FAQs editorial & AEO validation", () => {
  it("contains exactly 5 categories and 20 UltraTech-specific FAQs", () => {
    expect(FAQ_CATEGORIES).toHaveLength(5);
    expect(FAQS).toHaveLength(20);
  });

  it("keeps every FAQ answer concise (45 to 100 words) and UltraTech-specific", () => {
    for (const faq of FAQS) {
      const words = countWords(faq.answer);
      expect(words, `${faq.id} has ${words} words`).toBeGreaterThanOrEqual(45);
      expect(words, `${faq.id} has ${words} words`).toBeLessThanOrEqual(100);
      expect(faq.answer).toContain("UltraTech");
    }
  });
});
