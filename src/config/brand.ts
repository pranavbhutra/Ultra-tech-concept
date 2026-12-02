export const BRAND_CONFIG = {
  siteName: "UltraTech Cement — Concept Guide",
  shortName: "UltraTech Concept",
  /** Campaign identity line */
  campaignLine: "PEHLE POOCHHO. PHIR BANAAO.",
  /** [VERIFY FACT] Confirm official tagline on ultratechcement.com */
  officialTaglinePlaceholder: "Ghar Ek, Mauka Ek",
  /** Matches the real UltraTech consultation flow wording when verified */
  consultationCta: "Get Expert Consultation",
  requestConsultationCta: "Request Free Expert Consultation",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://ultratech-concept.vercel.app",
  lastUpdated: "December 2026",
  footerDisclaimer:
    "Student project. Not affiliated with or endorsed by UltraTech Cement.",
  footerPrivacyNote:
    "This demo site does not collect or store personal data. Checklist progress stays only in your browser.",
  demoFormNotice:
    "This is a demo form for a student project. Nothing you enter is stored or sent anywhere.",
} as const;
