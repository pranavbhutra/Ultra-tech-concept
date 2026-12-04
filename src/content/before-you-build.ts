export interface BeforeYouBuildItem {
  num: string;
  question: string;
  answer: string;
  linkText: string;
  linkHref: string;
}

export const BEFORE_YOU_BUILD_QA: BeforeYouBuildItem[] = [
  {
    num: "01",
    question: "What should I ask my structural engineer before selecting cement?",
    answer:
      "Ask your structural engineer which cement type—such as UltraTech OPC (43 or 53 grade) or UltraTech PPC—is specified in your approved structural drawings for foundations, columns, beams, and roof slabs. Confirm the required concrete grade, water-cement ratio, reinforcement cover block size, and minimum water-curing duration so you do not switch products independently on site.",
    linkText: "Compare UltraTech OPC vs PPC",
    linkHref: "/cement-for-your-home#ppc-vs-opc",
  },
  {
    num: "02",
    question: "What details should I check on an UltraTech cement bag?",
    answer:
      "Inspect every UltraTech cement bag for intact stitching, clear brand and product naming, applicable BIS standard markings, and the printed manufacturing week, month, and batch details. Confirm the product matches your invoice and structural specification. Avoid accepting torn, damp, or caked bags, and report suspicious packaging through UltraTech's official contact channel.",
    linkText: "Read site quality checks",
    linkHref: "/guides#check-and-store-ultratech",
  },
  {
    num: "03",
    question: "How should I verify that my cement purchase matches the specified product?",
    answer:
      "Cross-check the exact product name and grade on your structural engineer's specification sheet against both the dealer's tax invoice and the printing on the delivered UltraTech bags. Because UltraTech offers multiple products including OPC, PPC, Weather Plus, Super, and Premium, verifying the exact designation before unloading prevents accidental mix-ups between RCC and plastering stock.",
    linkText: "See product selection guide",
    linkHref: "/guides#choose-ultratech-cement",
  },
  {
    num: "04",
    question: "What should I check before a roof slab is poured?",
    answer:
      "Before concreting a roof slab, confirm that shuttering props are rigid and leak-proof, steel reinforcement spacing and cover blocks match structural drawings, and fresh UltraTech bags are staged cleanly. Verify that a mechanical needle vibrator is ready on site, water-cement control is supervised, and ponding water curing will begin promptly after initial set.",
    linkText: "Review roof slab guidance",
    linkHref: "/guides#ultratech-structural-stages",
  },
  {
    num: "05",
    question: "What construction details should I understand before foundation work begins?",
    answer:
      "Before excavating for foundations, understand your site's soil bearing capacity, groundwater level, and footing depth from approved structural drawings. Footings sit in continuous contact with soil moisture, so confirm the specified UltraTech cement, concrete mix, steel cover, and curing period with your engineer before backfilling around concrete.",
    linkText: "See Foundation stage guide",
    linkHref: "/cement-for-your-home#foundation",
  },
  {
    num: "06",
    question: "How can I keep cement protected from moisture at my site?",
    answer:
      "Store UltraTech cement bags inside a dry, covered shed on raised wooden planks or pallets roughly 6 to 8 inches (150 mm) above the floor, keeping stacks away from exterior walls. Avoid stacking more than 10 bags high (IS 4082:1996), cover stacks with waterproof tarpaulin during rain or humidity, and follow first-in, first-out rotation.",
    linkText: "View storage guidelines",
    linkHref: "/guides#check-and-store-ultratech",
  },
  {
    num: "07",
    question: "What should I ask my contractor about concrete mix specifications?",
    answer:
      "Ask your contractor how concrete ingredients will be measured—by volume boxes or weigh-batching—and how excess water will be prevented on pour day. Confirm that sand is clean and silt-free, aggregates are properly graded, mechanical vibration will be used for RCC columns and slabs, and curing responsibilities are clearly assigned.",
    linkText: "Open Home Builder Checklist",
    linkHref: "/#plan",
  },
  {
    num: "08",
    question: "Why should cement selection not be based only on price?",
    answer:
      "Choosing cement solely on a lower bag price can lead to mismatches with structural drawings, older or poorly stored stock, or unverified sourcing. Foundations, RCC frames, and roof slabs are permanent structural elements; confirming genuine UltraTech cement from an authorised dealer and following proper curing protects long-term structural durability.",
    linkText: "Read Article 01",
    linkHref: "/guides#choose-ultratech-cement",
  },
  {
    num: "09",
    question: "What information should I have ready before contacting an UltraTech dealer?",
    answer:
      "Before contacting an authorised dealer found via UltraTech's official Store Locator, keep your site PIN code or locality, current construction stage (foundation, RCC slab, or plastering), the exact UltraTech product specified by your engineer, an indicative bag count from our estimator, and your required delivery date ready.",
    linkText: "Try Cement Bag Estimator",
    linkHref: "/#plan",
  },
  {
    num: "10",
    question: "Which documents should I keep during home construction?",
    answer:
      "Maintain a dedicated site folder containing approved architectural and structural drawings, soil test reports, cement purchase invoices with UltraTech product names and batch dates, curing logs, and engineer inspection notes. Keeping these records helps verify material traceability and supports informed discussions if any technical question arises later.",
    linkText: "See full construction checklist",
    linkHref: "/guides#ultratech-construction-checklist",
  },
];
