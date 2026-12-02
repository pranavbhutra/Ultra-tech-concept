import { OFFICIAL_ULTRATECH_LINKS } from "./verified-stats";

export interface FaqCategory {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  categoryId: string;
  question: string;
  /** Target ~50–90 words per answer, checked by scripts/check-faq-words.ts */
  answer: string;
  linkText: string;
  linkHref: string;
  externalLinkText?: string;
  externalLinkHref?: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "choosing-ultratech-cement",
    number: "01",
    title: "Choosing the Right UltraTech Cement",
    description:
      "How to start from structural drawings, compare UltraTech products, and inspect bags before buying.",
  },
  {
    id: "types-and-applications",
    number: "02",
    title: "UltraTech Cement Types and Construction Applications",
    description:
      "Understanding UltraTech OPC vs PPC across foundations, RCC framing, roof slabs, and wall plastering.",
  },
  {
    id: "quality-authenticity-storage",
    number: "03",
    title: "UltraTech Cement Quality, Authenticity and Storage",
    description:
      "Site inspection checks, authorised purchasing, safe storage height, and shelf-life discipline.",
  },
  {
    id: "home-construction-planning",
    number: "04",
    title: "UltraTech Home Construction Planning",
    description:
      "Estimating indicative cement bag quantities and organising your stage-by-stage material checklist.",
  },
  {
    id: "guidance-and-support",
    number: "05",
    title: "UltraTech Guidance and Support",
    description:
      "Locating authorised UltraTech dealers and reaching official technical and home-building support channels.",
  },
];

export const FAQS: FaqItem[] = [
  // Category 1 — Choosing the Right UltraTech Cement
  {
    id: "choose-best-ultratech-cement",
    categoryId: "choosing-ultratech-cement",
    question: "How do I choose the best UltraTech cement for house construction?",
    answer:
      "Begin with your structural engineer's drawings and concrete specifications rather than guessing on site. UltraTech offers grey cement options including UltraTech OPC (43 and 53 grades), UltraTech PPC, UltraTech Weather Plus, UltraTech Super, and UltraTech Premium for varied construction needs. Because foundation, RCC, and plastering stages face different loads and moisture exposure, review UltraTech's official product information and confirm the exact specified product with your structural engineer before purchasing.",
    linkText: "Compare UltraTech cement by home stage",
    linkHref: "/cement-for-your-home",
    externalLinkText: "Visit UltraTech Cement official website",
    externalLinkHref: "https://www.ultratechcement.com/",
  },
  {
    id: "best-ultratech-cement-india",
    categoryId: "choosing-ultratech-cement",
    question: "Which is the best UltraTech cement for home construction in India?",
    answer:
      "No single UltraTech cement is universally best for every house in India. The right choice depends on your structural design, whether the work involves load-bearing RCC or masonry and plastering, local climate such as coastal humidity or heavy rainfall, and curing discipline. Compare verified UltraTech variants—such as OPC, PPC, Weather Plus, Super, or Premium—against your engineer's specifications instead of choosing based only on price or popularity.",
    linkText: "Explore Cement for Your Home",
    linkHref: "/cement-for-your-home",
  },
  {
    id: "suitable-ultratech-cement-grade",
    categoryId: "choosing-ultratech-cement",
    question: "Which UltraTech cement grade is suitable for house construction?",
    answer:
      "In India, UltraTech Ordinary Portland Cement is commonly offered in OPC 43 and OPC 53 grades, while blended cements such as UltraTech PPC follow separate Indian Standard classifications without a 43/53 grade number. Because structural strength depends on mix design, water-cement ratio, and curing, always follow your structural engineer's drawing specification and verify the exact product name and grade printed on the UltraTech bag.",
    linkText: "Read how to choose UltraTech cement",
    linkHref: "/guides#choose-ultratech-cement",
  },
  {
    id: "check-before-buying-ultratech",
    categoryId: "choosing-ultratech-cement",
    question: "What should I check before buying UltraTech cement for my home?",
    answer:
      "Before paying for a delivery, inspect the UltraTech bag for intact stitching, clear brand printing, exact product name, applicable grade or specification, and the printed manufacturing date or batch details. Avoid torn, damp, or hardened bags, and buy only through an authorised UltraTech dealer. If packaging or printed details look suspicious or tampered with, do not accept the stock and contact UltraTech through official channels.",
    linkText: "See site quality & purchasing guide",
    linkHref: "/guides#check-and-store-ultratech",
    externalLinkText: "Official UltraTech Store Locator",
    externalLinkHref: OFFICIAL_ULTRATECH_LINKS.storeLocator,
  },

  // Category 2 — UltraTech Cement Types and Construction Applications
  {
    id: "ultratech-opc-vs-ppc",
    categoryId: "types-and-applications",
    question: "Is UltraTech OPC or PPC cement better for house construction?",
    answer:
      "Neither UltraTech OPC nor UltraTech PPC is universally better—each serves distinct engineering requirements. UltraTech OPC (43 and 53 grades) gains early compressive strength faster, supporting structural RCC schedules where specified. UltraTech PPC uses reactive pozzolanic material for lower heat of hydration, smoother workability, and strong long-term durability against moisture. Always follow your structural engineer's approved specification rather than switching cement types independently on site.",
    linkText: "Read UltraTech OPC vs PPC guide",
    linkHref: "/guides#ultratech-opc-vs-ppc",
  },
  {
    id: "ultratech-foundation-cement",
    categoryId: "types-and-applications",
    question: "Which UltraTech cement should I use for a house foundation?",
    answer:
      "Foundation cement selection depends on your structural design, soil bearing capacity, groundwater level, and concrete mix specification. In damp soils or coastal conditions, engineers may specify blended cement such as UltraTech PPC for moisture and chemical resistance, or OPC where structural drawings require it. Ask your structural engineer which UltraTech product, concrete grade, and cover block thickness your footings require before ordering bags.",
    linkText: "See Foundation stage guidance",
    linkHref: "/cement-for-your-home#foundation",
  },
  {
    id: "ultratech-rcc-construction",
    categoryId: "types-and-applications",
    question: "Which UltraTech cement is suitable for RCC construction?",
    answer:
      "Reinforced Cement Concrete (RCC) combines concrete and steel bars to carry structural loads in columns, beams, and slabs. Depending on your structural drawings and shuttering schedule, engineers may specify UltraTech OPC (43 or 53 grade) or blended UltraTech variants such as PPC or UltraTech Super. However, RCC durability depends equally on mix proportions, vibrator compaction, steel cover, and thorough water curing—confirm every detail with your engineer.",
    linkText: "Review RCC construction stages",
    linkHref: "/cement-for-your-home#roof-slab",
  },
  {
    id: "ultratech-roof-slab-cement",
    categoryId: "types-and-applications",
    question: "Which UltraTech cement should I use for roof slab construction?",
    answer:
      "A roof slab carries structural loads while enduring sun and monsoon rain, so it requires strict adherence to structural drawings. Engineers may specify UltraTech OPC, UltraTech PPC, or UltraTech Weather Plus depending on exposure and design—never choose by habit alone. Slab performance also relies on controlled water-cement ratio, mechanical vibration, and continuous ponding curing. Confirm the exact UltraTech product and curing duration with your structural engineer.",
    linkText: "Read roof slab & RCC guide",
    linkHref: "/guides#ultratech-structural-stages",
  },
  {
    id: "same-ultratech-cement-all-stages",
    categoryId: "types-and-applications",
    question:
      "Can I use the same UltraTech cement for foundations, columns, beams and roof slabs?",
    answer:
      "Do not assume one UltraTech product automatically fits every structural element. Foundations face soil moisture, RCC columns and roof slabs carry primary structural loads, and brickwork or plastering prioritise workability and crack control. Discuss UltraTech's product specifications with your structural engineer and ask whether your project drawings specify a single cement across stages or separate products for structural RCC and finishing work.",
    linkText: "Compare stages in our construction guide",
    linkHref: "/guides#ultratech-structural-stages",
  },
  {
    id: "ultratech-plastering-walls",
    categoryId: "types-and-applications",
    question: "Which UltraTech cement is suitable for plastering walls?",
    answer:
      "Cement in plaster binds sand into a smooth, weather-resistant coat that protects masonry and prepares walls for painting. Official UltraTech guidance highlights UltraTech PPC for masonry and plastering because its finer particles support cohesive workability and lower shrinkage. However, crack-free plaster also depends on pre-wetting bricks, silt-free sand, proper mix ratios, and gentle water curing—confirm the mix with your engineer.",
    linkText: "See Walls & Plastering guidance",
    linkHref: "/cement-for-your-home#walls-plastering",
  },

  // Category 3 — UltraTech Cement Quality, Authenticity and Storage
  {
    id: "check-ultratech-quality-at-site",
    categoryId: "quality-authenticity-storage",
    question: "How can I check UltraTech cement quality at a construction site?",
    answer:
      "When UltraTech bags arrive, check for intact packaging, clear product identification, recent manufacturing batch dates, and free-flowing powder without hard moisture lumps. Note that basic visual checks only screen for obvious handling or moisture damage—they do not replace laboratory quality testing. Quarantine any damp or hardened bags, and contact UltraTech through its official Get In Touch channel if you have quality concerns.",
    linkText: "Read site quality & storage guide",
    linkHref: "/guides#check-and-store-ultratech",
    externalLinkText: "UltraTech Official Contact",
    externalLinkHref: OFFICIAL_ULTRATECH_LINKS.getInTouch,
  },
  {
    id: "identify-genuine-ultratech-bags",
    categoryId: "quality-authenticity-storage",
    question: "How can I identify genuine UltraTech cement bags?",
    answer:
      "Inspect the bag for sharp, authentic UltraTech branding, accurate product naming, BIS standard markings, and legible batch or manufacturing date details without signs of re-stitching. The most reliable safeguard is purchasing directly through authorised UltraTech dealers rather than unverified resellers. If you suspect counterfeit or misrepresented stock, avoid using it and report the batch and dealer details via UltraTech's official website.",
    linkText: "Check packaging details in Guide 04",
    linkHref: "/guides#check-and-store-ultratech",
    externalLinkText: "Verify authorised dealers on UltraTech",
    externalLinkHref: OFFICIAL_ULTRATECH_LINKS.storeLocator,
  },
  {
    id: "store-ultratech-cement-at-site",
    categoryId: "quality-authenticity-storage",
    question: "How should I store UltraTech cement at my construction site?",
    answer:
      "Cement absorbs atmospheric moisture quickly, so dry storage is essential. Following official UltraTech site-storage guidance, keep bags inside a covered, dry shed on raised wooden planks or pallets about 6 to 8 inches (150 mm) above the floor, away from exterior walls. Avoid stacking more than 14 to 15 bags high, cover stacks with waterproof tarpaulin in damp weather, and use older stock first.",
    linkText: "See full storage checklist",
    linkHref: "/guides#check-and-store-ultratech",
  },
  {
    id: "ultratech-cement-storage-duration",
    categoryId: "quality-authenticity-storage",
    question:
      "How long can UltraTech cement be stored before it loses its quality?",
    answer:
      "There is no universal guaranteed shelf life because cement condition depends on packaging integrity, humidity, and storage discipline. Official UltraTech guidance recommends using cement within 3 months (90 days) of its manufacturing date for optimum performance, as strength gradually declines with moisture exposure. If bags are stored beyond 3 months or show hard lumps, have a qualified engineer evaluate or test them before structural use.",
    linkText: "Read storage & freshness rules",
    linkHref: "/guides#check-and-store-ultratech",
  },
  {
    id: "check-ultratech-delivery-at-home",
    categoryId: "quality-authenticity-storage",
    question:
      "What should I check when an UltraTech cement delivery arrives at my home?",
    answer:
      "Use a quick receiving checklist before unloading: verify the exact UltraTech product name and quantity against your order, check the printed manufacturing week and batch details, and inspect bags for tears, damp patches, or hardened lumps. Reject moisture-damaged bags immediately and raise the issue with your authorised UltraTech dealer, keeping your invoice and batch details for reference.",
    linkText: "View delivery inspection steps",
    linkHref: "/guides#check-and-store-ultratech",
  },

  // Category 4 — UltraTech Home Construction Planning
  {
    id: "how-much-ultratech-cement-required",
    categoryId: "home-construction-planning",
    question: "How much UltraTech cement is required to build a house?",
    answer:
      "The number of UltraTech cement bags required varies widely by built-up area, number of floors, foundation depth, RCC beam and column design, concrete mix ratios, and wall plastering thickness—so no single universal figure fits every home. Use our website's Cement Bag Estimator as an indicative planning tool to get a rough bag range, and confirm final UltraTech product quantities from your structural drawings and contractor's bill of quantities.",
    linkText: "Open the Cement Bag Estimator",
    linkHref: "/#plan",
  },
  {
    id: "estimate-ultratech-cement-requirements",
    categoryId: "home-construction-planning",
    question:
      "How can I estimate UltraTech cement requirements for my house construction project?",
    answer:
      "Start with your plot's built-up area per floor, total storeys (such as G or G+1), and whether you are building a new home, extending a floor, or renovating. Foundation, RCC slabs, brickwork, and plastering each consume different proportions. Try our indicative Cement Bag Estimator alongside UltraTech's stage guides, keeping in mind it is a planning range—not a substitute for an engineer's detailed quantity estimate.",
    linkText: "Use the Cement Bag Estimator",
    linkHref: "/#plan",
  },
  {
    id: "ultratech-home-construction-checklist-materials",
    categoryId: "home-construction-planning",
    question:
      "What materials should I include in my UltraTech home construction checklist?",
    answer:
      "A complete house construction material checklist covers UltraTech cement for concrete and masonry alongside steel reinforcement bars, clean river or M-sand, coarse aggregates, bricks or blocks, waterproofing compounds, and curing water—remembering that UltraTech supplies cement and concrete solutions rather than every building material. Use our interactive Home Builder Checklist to track stage readiness and confirm exact material specifications with your contractor and engineer.",
    linkText: "Open Home Builder Checklist",
    linkHref: "/#plan",
  },

  // Category 5 — UltraTech Guidance and Support
  {
    id: "find-authorised-ultratech-dealer",
    categoryId: "guidance-and-support",
    question: "Where can I find an authorised UltraTech cement dealer near me?",
    answer:
      "To find an authorised UltraTech cement dealer near you, use UltraTech's official Store Locator on ultratechcement.com, where you can search by state, city, or location details. Before visiting, confirm the dealer's address and check whether your required UltraTech product—such as OPC, PPC, Weather Plus, or Super—is in fresh stock. This student concept site does not list local dealer addresses directly.",
    linkText: "View dealer & consultation info",
    linkHref: "/contact",
    externalLinkText: "Open Official UltraTech Store Locator",
    externalLinkHref: OFFICIAL_ULTRATECH_LINKS.storeLocator,
  },
  {
    id: "get-expert-guidance-from-ultratech",
    categoryId: "guidance-and-support",
    question:
      "Can I get expert guidance from UltraTech before building my home?",
    answer:
      "UltraTech shares home-building resources and handles enquiries through its official Get In Touch page on ultratechcement.com. Before reaching out, keep your city or PIN code, construction stage, and specific cement specification questions ready; service availability depends on your location. Please note that our website's consultation form is a student project demonstration only—use UltraTech's official channel for real enquiries.",
    linkText: "Go to Consultation & Official Links",
    linkHref: "/contact",
    externalLinkText: "Visit Official UltraTech Get In Touch",
    externalLinkHref: OFFICIAL_ULTRATECH_LINKS.getInTouch,
  },
];

export function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0).length;
}
