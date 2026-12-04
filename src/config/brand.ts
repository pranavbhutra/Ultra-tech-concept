export const BRAND_CONFIG = {
  siteName: "UltraTech Cement — Concept Guide",
  shortName: "UltraTech Concept",
  /** Campaign identity line */
  campaignLine: "PEHLE POOCHHO. PHIR BANAAO.",
  /** [VERIFY FACT] Confirm official tagline on ultratechcement.com */
  officialTaglinePlaceholder: "Ghar Ek, Mauka Ek",
  /** Matches the real UltraTech consultation flow wording when verified */
  consultationCta: "Explore Official Guidance",
  requestConsultationCta: "Preview Consultation Request Concept",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://ultratechconcept.vercel.app",
  lastUpdated: "December 2026",
  /** Machine-readable dates used only in JSON-LD (never shown as a byline) */
  /** One muted line ("By the student team · Updated ...") under each page hero. Set false to hide. */
  showByline: true,
  bylineName: "Pehle Poochho Student Team",
  bylineCredentials: "BBA students, Atlas SkillTech University, Mumbai",
  publishedLabel: "2 December 2026",
  modifiedLabel: "4 December 2026",
  publishedISO: "2026-12-02",
  modifiedISO: "2026-12-04",
  /** Short entity name used consistently across schema, metadata and llms.txt */
  entityName: "Pehle Poochho. Phir Banaao.",
  entityAlternateNames: [
    "Pehle Poochho Phir Banaao",
    "UltraTech Cement Concept Guide",
    "UltraTech Concept",
  ],
  /**
   * Profiles that belong to THIS student project (LinkedIn, Instagram, GitHub,
   * YouTube...). Add them here and they flow into Organization.sameAs and the
   * footer automatically. Leave empty until real profiles exist — never put
   * UltraTech's own accounts here.
   */
  projectProfiles: ["https://github.com/pranavbhutra"] as readonly string[],
  footerDisclaimer:
    "Student project. Not affiliated with or endorsed by UltraTech Cement.",
  footerPrivacyNote:
    "This demo site does not collect or store personal data. Checklist progress stays only in your browser.",
  demoFormNotice:
    "This is a demo form for a student project. Nothing you enter is stored or sent anywhere.",
} as const;
