import { z } from "zod";

export const PREFERRED_LANGUAGES = ["English", "Hindi", "Marathi"] as const;
export const CONSTRUCTION_STAGES = [
  "Planning",
  "Foundation",
  "Slab",
  "Walls",
  "Finishing",
  "Renovation",
] as const;

export const consultationFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city or town.")
    .max(60, "City name must be 60 characters or fewer."),
  language: z.enum(PREFERRED_LANGUAGES, {
    errorMap: () => ({ message: "Please select a preferred language." }),
  }),
  stage: z.enum(CONSTRUCTION_STAGES, {
    errorMap: () => ({ message: "Please select your construction stage." }),
  }),
  question: z
    .string()
    .trim()
    .min(5, "Please describe your question in at least 5 characters.")
    .max(500, "Question must be 500 characters or fewer."),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you understand this is a student demo form.",
    }),
  }),
});

export type ConsultationFormValues = z.infer<typeof consultationFormSchema>;

export const estimatorInputSchema = z.object({
  areaSqFt: z
    .number({ invalid_type_error: "Enter a valid built-up area." })
    .min(100, "Minimum area is 100 sq ft.")
    .max(20000, "Maximum area is 20,000 sq ft."),
  floors: z.enum(["G", "G+1", "G+2"]),
  constructionType: z.enum(["New Home", "Extension", "Renovation"]),
});
