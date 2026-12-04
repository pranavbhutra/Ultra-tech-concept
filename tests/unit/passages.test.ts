import { describe, expect, it } from "vitest";
import { PASSAGES, countWords } from "@/content/passages";

describe("AI-citable answer passages", () => {
  const passages = Object.values(PASSAGES);

  it("defines all 16 passages", () => {
    expect(passages).toHaveLength(16);
  });

  it("keeps every passage in the 130-170 word citation sweet spot", () => {
    for (const p of passages) {
      const words = countWords(p.answer);
      expect(words, `${p.id} has ${words} words`).toBeGreaterThanOrEqual(130);
      expect(words, `${p.id} has ${words} words`).toBeLessThanOrEqual(170);
    }
  });

  it("never opens with a dangling pronoun so each passage stands alone", () => {
    for (const p of passages) {
      expect(p.answer, p.id).not.toMatch(/^(It|This|That|They|These)\b/);
    }
  });

  it("gives every passage a question and a source", () => {
    for (const p of passages) {
      expect(p.question.endsWith("?"), p.id).toBe(true);
      expect(p.sourceUrl.length, p.id).toBeGreaterThan(0);
    }
  });
});
