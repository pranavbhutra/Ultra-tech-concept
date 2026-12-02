export type PageKey =
  | "home"
  | "contact"
  | "cementForYourHome"
  | "guides"
  | "faq";

export interface FinalizedKeyword {
  no: number;
  keyword: string;
  priority: "High" | "Medium";
  targetPage: PageKey;
  targetUrl: string;
  searchIntent: string;
  placement: string;
  internalLink: string;
  status: "Implemented";
}

export const FINALIZED_KEYWORDS: FinalizedKeyword[] = [
  {
    no: 1,
    keyword: "best cement for house construction",
    priority: "High",
    targetPage: "home",
    targetUrl: "/guides#choose-ultratech-cement",
    searchIntent: "Informational / Brand Consideration",
    placement: "Home intro + Blog 1 H1/H2 & body",
    internalLink: "/guides#choose-ultratech-cement",
    status: "Implemented",
  },
  {
    no: 2,
    keyword: "best cement for home construction in India",
    priority: "High",
    targetPage: "home",
    targetUrl: "/",
    searchIntent: "Informational / Brand Consideration",
    placement: "Home direct answer, engineering section & Blog 1",
    internalLink: "/cement-for-your-home",
    status: "Implemented",
  },
  {
    no: 3,
    keyword: "how to choose cement for house construction",
    priority: "High",
    targetPage: "home",
    targetUrl: "/",
    searchIntent: "Informational / Decision Support",
    placement: "Home hero/intro + FAQ 1 + Blog 1",
    internalLink: "/guides#choose-ultratech-cement",
    status: "Implemented",
  },
  {
    no: 4,
    keyword: "cement for house foundation",
    priority: "High",
    targetPage: "cementForYourHome",
    targetUrl: "/cement-for-your-home#foundation",
    searchIntent: "Commercial Investigation",
    placement: "Cement for Your Home Foundation section + Blog 3",
    internalLink: "/cement-for-your-home#foundation",
    status: "Implemented",
  },
  {
    no: 5,
    keyword: "cement for RCC construction",
    priority: "High",
    targetPage: "cementForYourHome",
    targetUrl: "/cement-for-your-home#roof-slab",
    searchIntent: "Commercial Investigation",
    placement: "Cement for Your Home RCC section + Blog 3",
    internalLink: "/cement-for-your-home#roof-slab",
    status: "Implemented",
  },
  {
    no: 6,
    keyword: "cement for roof slab",
    priority: "High",
    targetPage: "cementForYourHome",
    targetUrl: "/guides#ultratech-structural-stages",
    searchIntent: "Commercial Investigation",
    placement: "Cement for Your Home Roof Slab + Blog 3 primary keyword",
    internalLink: "/guides#ultratech-structural-stages",
    status: "Implemented",
  },
  {
    no: 7,
    keyword: "OPC vs PPC cement for house construction",
    priority: "High",
    targetPage: "cementForYourHome",
    targetUrl: "/cement-for-your-home#ppc-vs-opc",
    searchIntent: "Comparison / Investigation",
    placement: "Cement for Your Home comparison table + FAQ 2 + Blog 2",
    internalLink: "/guides#ultratech-opc-vs-ppc",
    status: "Implemented",
  },
  {
    no: 8,
    keyword: "cement grade for house construction",
    priority: "Medium",
    targetPage: "cementForYourHome",
    targetUrl: "/cement-for-your-home#ppc-vs-opc",
    searchIntent: "Informational / Technical",
    placement: "Cement for Your Home specifications & engineer box",
    internalLink: "/cement-for-your-home#ppc-vs-opc",
    status: "Implemented",
  },
  {
    no: 9,
    keyword: "how to check cement quality at site",
    priority: "Medium",
    targetPage: "guides",
    targetUrl: "/guides#check-and-store-ultratech",
    searchIntent: "Informational / Site Verification",
    placement: "Blog 4 primary keyword + FAQ 4",
    internalLink: "/guides#check-and-store-ultratech",
    status: "Implemented",
  },
  {
    no: 10,
    keyword: "how to store cement at construction site",
    priority: "Medium",
    targetPage: "guides",
    targetUrl: "/guides#check-and-store-ultratech",
    searchIntent: "Informational / Site Practice",
    placement: "Blog 4 storage section + Blog 5",
    internalLink: "/guides#check-and-store-ultratech",
    status: "Implemented",
  },
  {
    no: 11,
    keyword: "cement for plastering walls",
    priority: "Medium",
    targetPage: "cementForYourHome",
    targetUrl: "/cement-for-your-home#walls-plastering",
    searchIntent: "Commercial Investigation",
    placement: "Cement for Your Home Walls & Plastering + Blog 5",
    internalLink: "/cement-for-your-home#walls-plastering",
    status: "Implemented",
  },
  {
    no: 12,
    keyword: "house construction material checklist",
    priority: "Medium",
    targetPage: "guides",
    targetUrl: "/guides#ultratech-construction-checklist",
    searchIntent: "Informational / Planning Tool",
    placement: "Home #plan checklist + Blog 5 primary keyword",
    internalLink: "/#plan",
    status: "Implemented",
  },
  {
    no: 13,
    keyword: "home construction cost calculator",
    priority: "High",
    targetPage: "home",
    targetUrl: "/#plan",
    searchIntent: "Tool / Early Planning",
    placement: "Home #plan Cement Bag Estimator section (bag range only, no ₹)",
    internalLink: "/#plan",
    status: "Implemented",
  },
  {
    no: 14,
    keyword: "UltraTech cement dealer near me",
    priority: "High",
    targetPage: "contact",
    targetUrl: "/contact",
    searchIntent: "Navigational / Local Intent",
    placement: "Contact official UltraTech Store Locator link + Blog 4",
    internalLink: "/contact",
    status: "Implemented",
  },
  {
    no: 15,
    keyword: "UltraTech cement expert consultation",
    priority: "High",
    targetPage: "contact",
    targetUrl: "/contact",
    searchIntent: "Transactional / Consultation",
    placement: "Contact H1, metadata, CTAs across all pages + FAQ 5",
    internalLink: "/contact",
    status: "Implemented",
  },
];

export const KEYWORD_MAP: Record<
  PageKey,
  { route: string; primaryKeyword: string; secondaryKeywords: string[]; searchIntent: string }
> = {
  home: {
    route: "/",
    primaryKeyword: "best cement for house construction",
    secondaryKeywords: [
      "best cement for home construction in India",
      "how to choose cement for house construction",
      "home construction cost calculator",
      "house construction material checklist",
    ],
    searchIntent: "Informational + Planning + Consultation",
  },
  cementForYourHome: {
    route: "/cement-for-your-home",
    primaryKeyword: "OPC vs PPC cement for house construction",
    secondaryKeywords: [
      "cement for house foundation",
      "cement for RCC construction",
      "cement for roof slab",
      "cement grade for house construction",
      "cement for plastering walls",
    ],
    searchIntent: "Commercial Investigation",
  },
  guides: {
    route: "/guides",
    primaryKeyword: "how to check cement quality at site",
    secondaryKeywords: [
      "how to store cement at construction site",
      "house construction material checklist",
      "best cement for house construction",
      "cement for roof slab",
    ],
    searchIntent: "Informational / Editorial Resource Centre",
  },
  faq: {
    route: "/faq",
    primaryKeyword: "how to choose cement for house construction",
    secondaryKeywords: [
      "OPC vs PPC cement for house construction",
      "how to check cement quality at site",
      "UltraTech cement expert consultation",
    ],
    searchIntent: "AEO / Direct Answer",
  },
  contact: {
    route: "/contact",
    primaryKeyword: "UltraTech cement expert consultation",
    secondaryKeywords: ["UltraTech cement dealer near me"],
    searchIntent: "Transactional / Official Channels",
  },
};
