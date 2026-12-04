import { OFFICIAL_ULTRATECH_LINKS } from "./verified-stats";

export interface SourceCitation {
  id: string;
  title: string;
  publisher: string;
  url: string;
  supports: string;
  accessedDate: string;
}

export interface ExpertReviewRecord {
  status: "Awaiting External Civil Engineer Review";
  contentOwner: string;
  reviewerName: string | null;
  reviewerDesignation: string | null;
  reviewDate: string | null;
  scopeNote: string;
}

export interface EeatPageAudit {
  route: string;
  pageName: string;
  experience: number; // 0-5
  expertise: number; // 0-5
  authoritativeness: number; // 0-5
  trustworthiness: number; // 0-5
  totalOutOf20: number;
  percentage: number;
  evidence: string;
  missingElements: string;
  recommendations: string;
  evidenceVerified: boolean;
  professionalReviewRequired: boolean;
}

export const EDITORIAL_POLICY = {
  contentOwner: "UltraTech Concept Student Project Team",
  publishedDate: "2 December 2026",
  lastUpdatedDate: "2 December 2026",
  reviewRecord: {
    status: "Awaiting External Civil Engineer Review",
    contentOwner: "UltraTech Concept Student Project Team",
    reviewerName: null,
    reviewerDesignation: null,
    reviewDate: null,
    scopeNote:
      "Educational guidance compiled from cited official UltraTech Cement pages. No external civil engineer has formally signed off on this text yet.",
  } satisfies ExpertReviewRecord,
  principles: [
    {
      heading: "How information is researched",
      body: "Product names, OPC/PPC distinctions, site storage practices, and company scale figures are researched directly from official UltraTech Cement publications (ultratechcement.com) and dated on every citation.",
    },
    {
      heading: "How technical claims & corrections are handled",
      body: "Unverified claims, fabricated strength numbers, and unconfirmed testimonials are excluded. Where site-specific structural decisions apply, readers are directed to qualified structural engineers. Corrections are applied directly to source files with updated revision dates.",
    },
    {
      heading: "AI assistance & human responsibility",
      body: "AI tooling assisted with structuring, accessibility checks, and code implementation under explicit factual guardrails. AI does not replace qualified civil engineering judgment—always confirm cement grades, concrete mixes, and curing schedules against approved structural drawings.",
    },
  ],
} as const;

export const SOURCE_REGISTER: SourceCitation[] = [
  {
    id: "src-ut-overview",
    title: "UltraTech Cement Corporate Overview",
    publisher: "UltraTech Cement Limited",
    url: OFFICIAL_ULTRATECH_LINKS.overview,
    supports:
      "Consolidated grey cement capacity (210.1 MTPA), 35 integrated units, 36 grinding units, 1 clinkerisation unit, 10 bulk terminals, and 485 RMC plants across 179 cities.",
    accessedDate: "2 December 2026",
  },
  {
    id: "src-ut-home",
    title: "UltraTech Cement Official Website & Product Portfolio",
    publisher: "UltraTech Cement Limited",
    url: OFFICIAL_ULTRATECH_LINKS.home,
    supports:
      "Official corporate logo, verified brand tagline ('The Engineer's Choice'), OPC/PPC/Weather Plus/Super/Premium product naming, and official social media URLs.",
    accessedDate: "2 December 2026",
  },
  {
    id: "src-ut-store-locator",
    title: "UltraTech Official Store & Dealer Locator",
    publisher: "UltraTech Cement Limited",
    url: OFFICIAL_ULTRATECH_LINKS.storeLocator,
    supports:
      "Authorised dealer and stockist discovery by state/city without fabricating local dealer addresses.",
    accessedDate: "2 December 2026",
  },
  {
    id: "src-ut-contact",
    title: "UltraTech Official Get In Touch",
    publisher: "UltraTech Cement Limited",
    url: OFFICIAL_ULTRATECH_LINKS.getInTouch,
    supports:
      "Official product enquiry, quality concern escalation, and home-building guidance channel.",
    accessedDate: "2 December 2026",
  },
  {
    id: "src-ut-foundations",
    title: "Building Foundations for a House — Homebuilding Explained",
    publisher: "UltraTech Cement Limited",
    url: "https://www.ultratechcement.com/for-homebuilders/home-building-explained-single/descriptive-articles/building-foundations-for-a-house",
    supports:
      "Official UltraTech home-building guidance on residential foundations and structural preparation.",
    accessedDate: "2 December 2026",
  },
  {
    id: "src-ut-waterproofing",
    title: "Cement Waterproofing and Its Types — Homebuilding Explained",
    publisher: "UltraTech Cement Limited",
    url: "https://www.ultratechcement.com/for-homebuilders/home-building-explained-single/descriptive-articles/cement-waterproofing-and-its-types",
    supports:
      "Official UltraTech guidance on moisture protection and waterproofing considerations for residential structures.",
    accessedDate: "2 December 2026",
  },
  {
    id: "src-bis-main",
    title: "Bureau of Indian Standards (BIS)",
    publisher: "Bureau of Indian Standards",
    url: "https://www.bis.gov.in/",
    supports:
      "National standards body governing cement classifications, testing, and quality compliance in India.",
    accessedDate: "2 December 2026",
  },
  {
    id: "src-bis-services",
    title: "BIS Standards Information Portal",
    publisher: "Bureau of Indian Standards",
    url: "https://www.services.bis.gov.in/",
    supports:
      "Official portal for verifying Indian Standards and applicable cement standard references.",
    accessedDate: "2 December 2026",
  },
];

/**
 * Internal E-E-A-T Self-Assessment Matrix (0-5 per dimension).
 * Note: This is an internal editorial quality framework—NOT a Google ranking or E-E-A-T score.
 */
export const INTERNAL_EEAT_AUDIT: EeatPageAudit[] = [
  {
    route: "/",
    pageName: "Homepage",
    experience: 3,
    expertise: 3,
    authoritativeness: 4,
    trustworthiness: 4,
    totalOutOf20: 14,
    percentage: 70,
    evidence:
      "Practical stage-wise checklist (localStorage), indicative bag estimator, verified UltraTech scale stats with source links, and transparent student-project disclaimer.",
    missingElements:
      "No verified first-hand homeowner case studies; external civil engineer review pending; estimator formula [VERIFY FORMULA] still requires engineering sign-off.",
    recommendations:
      "Have a licensed civil engineer validate the estimator thumb-rule and review stage checklist items.",
    evidenceVerified: true,
    professionalReviewRequired: true,
  },
  {
    route: "/cement-for-your-home",
    pageName: "Cement for Your Home",
    experience: 3,
    expertise: 3,
    authoritativeness: 4,
    trustworthiness: 4,
    totalOutOf20: 14,
    percentage: 70,
    evidence:
      "Clear OPC vs PPC comparison grounded in UltraTech product guidance, explicit engineering caveats, and visible update date.",
    missingElements:
      "No direct BIS standard clause citations or external civil engineer sign-off yet.",
    recommendations:
      "Add verified BIS IS-code references (e.g. IS 269 / IS 1489) once confirmed with a structural engineer.",
    evidenceVerified: true,
    professionalReviewRequired: true,
  },
  {
    route: "/guides",
    pageName: "Home Building Guides (5 Articles)",
    experience: 3,
    expertise: 3,
    authoritativeness: 4,
    trustworthiness: 4,
    totalOutOf20: 14,
    percentage: 70,
    evidence:
      "All 5 UltraTech articles include explicit content ownership, honest 'awaiting review' status, publication/update dates, and official dealer/storage citations.",
    missingElements:
      "No first-hand site photography from an actual supervised build; awaits qualified civil engineer review.",
    recommendations:
      "Complete external civil engineer review and record reviewer credentials in src/content/eeat.ts.",
    evidenceVerified: true,
    professionalReviewRequired: true,
  },
  {
    route: "/faq",
    pageName: "FAQ (20 Questions)",
    experience: 3,
    expertise: 4,
    authoritativeness: 4,
    trustworthiness: 5,
    totalOutOf20: 16,
    percentage: 80,
    evidence:
      "20 UltraTech-specific answers, zero fabricated claims, explicit Source Register mapping claims to ultratechcement.com, and 100% parity with FAQPage JSON-LD.",
    missingElements:
      "Full Hindi and Marathi translations for the expanded 20-question set are still English-fallback or pending.",
    recommendations:
      "Translate all 20 FAQs into Hindi and Marathi and have a civil engineer review technical caveats.",
    evidenceVerified: true,
    professionalReviewRequired: true,
  },
  {
    route: "/contact",
    pageName: "Contact & Consultation Demo",
    experience: 3,
    expertise: 3,
    authoritativeness: 4,
    trustworthiness: 5,
    totalOutOf20: 15,
    percentage: 75,
    evidence:
      "Honest student-demo disclosure, zero data collection, direct links to official UltraTech Store Locator & Get In Touch, plus About & Editorial Policy.",
    missingElements:
      "Demo form does not connect to a live engineering helpline (by design for student project safety).",
    recommendations:
      "Keep demo disclosure prominent unless replaced with an authorised backend.",
    evidenceVerified: true,
    professionalReviewRequired: false,
  },
];
