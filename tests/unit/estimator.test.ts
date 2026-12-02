import { describe, expect, it } from "vitest";
import { estimateCementBags } from "@/lib/estimator";

describe("estimateCementBags", () => {
  it("returns a valid bag range and engineer disclaimer without rupee symbols", () => {
    const result = estimateCementBags({
      areaSqFt: 1000,
      floors: "G",
      constructionType: "New Home",
    });

    expect(result.minBags).toBeGreaterThan(0);
    expect(result.maxBags).toBeGreaterThan(result.minBags);
    expect(result.disclaimer).toContain("Confirm with your engineer");

    const serialized = JSON.stringify(result);
    expect(serialized).not.toMatch(/₹|\bRs\.?\b|\bINR\b/i);
  });

  it("scales upward with number of floors", () => {
    const ground = estimateCementBags({
      areaSqFt: 1000,
      floors: "G",
      constructionType: "New Home",
    });
    const gPlus1 = estimateCementBags({
      areaSqFt: 1000,
      floors: "G+1",
      constructionType: "New Home",
    });
    const gPlus2 = estimateCementBags({
      areaSqFt: 1000,
      floors: "G+2",
      constructionType: "New Home",
    });

    expect(gPlus1.minBags).toBeGreaterThan(ground.minBags);
    expect(gPlus1.maxBags).toBeGreaterThan(ground.maxBags);
    expect(gPlus2.minBags).toBeGreaterThan(gPlus1.minBags);
    expect(gPlus2.maxBags).toBeGreaterThan(gPlus1.maxBags);
  });

  it("scales upward with built-up area", () => {
    const small = estimateCementBags({
      areaSqFt: 800,
      floors: "G+1",
      constructionType: "Extension",
    });
    const large = estimateCementBags({
      areaSqFt: 1600,
      floors: "G+1",
      constructionType: "Extension",
    });

    expect(large.minBags).toBeGreaterThan(small.minBags);
    expect(large.maxBags).toBeGreaterThan(small.maxBags);
    expect(large.totalAreaSqFt).toBeGreaterThan(small.totalAreaSqFt);
  });
});
