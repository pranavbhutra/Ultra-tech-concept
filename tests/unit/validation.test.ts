import { describe, expect, it } from "vitest";
import {
  consultationFormSchema,
  estimatorInputSchema,
} from "@/lib/validation";

const validConsultationPayload = {
  fullName: "Aarav Sharma",
  mobile: "9876543210",
  city: "Pune",
  language: "English" as const,
  stage: "Foundation" as const,
  question: "Which cement type should I discuss with my engineer for footing?",
  consent: true as const,
};

describe("consultationFormSchema", () => {
  it("accepts a valid consultation payload", () => {
    const result = consultationFormSchema.safeParse(validConsultationPayload);
    expect(result.success).toBe(true);
  });

  it("accepts valid 10-digit Indian mobile numbers starting with 6, 7, 8, or 9", () => {
    for (const prefix of ["6", "7", "8", "9"]) {
      const result = consultationFormSchema.safeParse({
        ...validConsultationPayload,
        mobile: `${prefix}123456789`,
      });
      expect(result.success).toBe(true);
    }
  });

  it("rejects invalid Indian mobile numbers", () => {
    const invalidNumbers = [
      "5876543210",
      "0987654321",
      "987654321",
      "98765432101",
      "+919876543210",
      "98765abcde",
      "",
    ];

    for (const mobile of invalidNumbers) {
      const result = consultationFormSchema.safeParse({
        ...validConsultationPayload,
        mobile,
      });
      expect(result.success).toBe(false);
    }
  });

  it("enforces max 500 characters on question", () => {
    const exact500 = "a".repeat(500);
    expect(
      consultationFormSchema.safeParse({
        ...validConsultationPayload,
        question: exact500,
      }).success
    ).toBe(true);

    const over500 = "a".repeat(501);
    expect(
      consultationFormSchema.safeParse({
        ...validConsultationPayload,
        question: over500,
      }).success
    ).toBe(false);

    const tooShort = "abcd";
    expect(
      consultationFormSchema.safeParse({
        ...validConsultationPayload,
        question: tooShort,
      }).success
    ).toBe(false);
  });

  it("requires consent to be true", () => {
    const result = consultationFormSchema.safeParse({
      ...validConsultationPayload,
      consent: false,
    });
    expect(result.success).toBe(false);
  });
});

describe("estimatorInputSchema", () => {
  it("accepts valid estimator inputs", () => {
    const result = estimatorInputSchema.safeParse({
      areaSqFt: 1200,
      floors: "G+1",
      constructionType: "New Home",
    });
    expect(result.success).toBe(true);
  });

  it("rejects out-of-range areas and invalid options", () => {
    expect(
      estimatorInputSchema.safeParse({
        areaSqFt: 99,
        floors: "G",
        constructionType: "New Home",
      }).success
    ).toBe(false);

    expect(
      estimatorInputSchema.safeParse({
        areaSqFt: 20001,
        floors: "G",
        constructionType: "New Home",
      }).success
    ).toBe(false);

    expect(
      estimatorInputSchema.safeParse({
        areaSqFt: 1000,
        floors: "G+3",
        constructionType: "New Home",
      }).success
    ).toBe(false);

    expect(
      estimatorInputSchema.safeParse({
        areaSqFt: 1000,
        floors: "G",
        constructionType: "Commercial",
      }).success
    ).toBe(false);
  });
});
