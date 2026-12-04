import type { PageKey } from "./keywords";

export interface PageSeoMeta {
  route: string;
  title: string; // Concise, < 60 chars
  description: string; // Concise, < 155 chars
  h1: string;
  h2s: string[];
  h3s: string[];
  directAnswer: string;
}

export const SEO_CONTENT: Record<PageKey, PageSeoMeta> = {
  home: {
    route: "/",
    title: "Best Cement for House Construction in India | UltraTech Guide",
    description:
      "Best cement for home construction in India by stage, plus a house construction material checklist and home construction cost calculator for cement bags.",
    h1: "Ghar banane se pehle, sahi sawaal poochhiye.",
    h2s: [
      "The Scale Behind UltraTech",
      "Backed by engineers, built for peace of mind",
      "Three worries every home builder faces",
      "Who this guide is for",
      "Plan your home stage by stage",
      "UltraTech Home Building Guides",
      "How it works",
      "Plan before you pour the slab",
    ],
    h3s: [
      "Preventing cracks before they start",
      "Stopping dampness and water leakage",
      "Long-term structural strength",
      "Home Builder Checklist",
      "Cement Bag Estimator",
    ],
    directAnswer:
      "Choosing the best cement for home construction in India starts with your structural engineer's drawings. UltraTech Cement — The Engineer's Choice — offers product guidance across foundation, RCC roof slab, and plastering stages so homeowners can verify specifications before buying.",
  },
  cementForYourHome: {
    route: "/cement-for-your-home",
    title: "OPC vs PPC Cement for House Construction | Foundation to Slab",
    description:
      "Cement for house foundation, RCC construction, roof slab and plastering walls. Compare OPC vs PPC and pick the cement grade for house construction.",
    h1: "Which UltraTech Cement for Which Part of Your Home?",
    h2s: [
      "Foundation",
      "RCC construction and roof slab",
      "Walls and plastering",
      "G+1 homes",
      "UltraTech OPC vs PPC cement for house construction",
    ],
    h3s: [
      "Plain-language comparison",
      "What to ask your engineer",
      "Local conditions guidance",
    ],
    directAnswer:
      "Foundation, RCC columns, roof slabs, and wall plastering carry different structural demands. UltraTech OPC and PPC products serve distinct engineering specifications—confirm cement grade, mix design, and curing with your structural engineer rather than switching types independently.",
  },
  guides: {
    route: "/guides",
    title: "How to Check & Store Cement at Site | UltraTech Home Guides",
    description:
      "How to check cement quality at site, how to store cement at construction site, and a house construction material checklist. 5 plain-language guides.",
    h1: "UltraTech Home Building Guides",
    h2s: [
      "How to Choose the Right UltraTech Cement for Your Home",
      "UltraTech OPC vs PPC Cement: What Home Builders Should Know",
      "Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?",
      "How to Check and Store UltraTech Cement at Your Construction Site",
      "The UltraTech Home Construction Checklist: From Planning to Roof",
    ],
    h3s: [
      "Understanding structural drawings",
      "How to check cement quality at site",
      "How to store cement at construction site",
      "Planning and drawings",
      "Foundation and RCC specifications",
    ],
    directAnswer:
      "These five UltraTech home-building guides explain how to choose cement for house construction, compare UltraTech OPC vs PPC, inspect packaging and batch details at site, store bags safely, and follow a complete house construction material checklist.",
  },
  faq: {
    route: "/faq",
    title: "Cement FAQs: How to Choose Cement for House Construction",
    description:
      "20 answers on how to choose cement for house construction, OPC vs PPC, cement grade, quality checks and storage, linked to official UltraTech sources.",
    h1: "Frequently Asked Questions About UltraTech Cement & Home Construction",
    h2s: [
      "Choosing the Right UltraTech Cement",
      "UltraTech Cement Types and Construction Applications",
      "UltraTech Cement Quality, Authenticity and Storage",
      "UltraTech Home Construction Planning",
      "UltraTech Guidance and Support",
    ],
    h3s: [],
    directAnswer:
      "Find clear, UltraTech-specific answers across five home-building categories: choosing the right UltraTech cement, comparing OPC vs PPC for foundations and roof slabs, checking bag quality and storage on site, estimating quantities, and reaching authorised dealers or official UltraTech support.",
  },
  contact: {
    route: "/contact",
    title: "UltraTech Cement Dealer Near Me & Expert Consultation",
    description:
      "Find an UltraTech cement dealer near me via the official Store Locator, and preview an UltraTech cement expert consultation request (demo form).",
    h1: "UltraTech Cement Expert Consultation",
    h2s: [
      "Tell us about your home project",
      "Find an authorised UltraTech cement dealer near you",
      "Before you write to us",
      "What happens next",
    ],
    h3s: [
      "1. Share your stage",
      "2. Review with an expert",
      "3. Build with confidence",
    ],
    directAnswer:
      "Looking for UltraTech cement expert consultation or an authorised UltraTech cement dealer near you? Use our student demo form below to frame your stage-specific engineering questions, or visit UltraTech's official Store Locator and Get In Touch channels.",
  },
};
