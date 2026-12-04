import fs from "node:fs";
import path from "node:path";
import { BRAND_CONFIG } from "../src/config/brand";
import { SOURCE_REGISTER } from "../src/content/eeat";
import { PASSAGES } from "../src/content/passages";
import { FAQ_CATEGORIES, FAQS } from "../src/content/faqs";
import { BEFORE_YOU_BUILD_QA } from "../src/content/before-you-build";
import { FINALIZED_KEYWORDS } from "../src/content/keywords";
import {
  OFFICIAL_ULTRATECH_LINKS,
  OFFICIAL_ULTRATECH_SOCIALS,
  VERIFIED_ULTRATECH_STATS,
} from "../src/content/verified-stats";

const baseUrl = BRAND_CONFIG.siteUrl.replace(/\/$/, "");

const lines: string[] = [
  `# ${BRAND_CONFIG.siteName} — Comprehensive AI Knowledge Reference`,
  "",
  `> Production URL: ${baseUrl}/`,
  `> Campaign Platform: ${BRAND_CONFIG.campaignLine}`,
  `> Disclosure: ${BRAND_CONFIG.footerDisclaimer} ${BRAND_CONFIG.footerPrivacyNote}`,
  "",
  "## 1. Website Overview",
  "This website is an independent, unofficial digital marketing and home-building education concept built around UltraTech Cement. It helps first-time Indian home builders and renovating families understand cement selection by construction stage, site quality and storage checks, indicative material planning, and how to prepare informed questions for a structural engineer.",
  "",
  "## 2. Project and Brand Identity",
  `- **Project Name:** ${BRAND_CONFIG.siteName}, also written ${BRAND_CONFIG.entityName} (independent educational student project; collects zero personal data).`,
  `- **Also Known As:** ${BRAND_CONFIG.entityAlternateNames.join("; ")}.`,
  "- **Referenced Corporate Brand:** UltraTech Cement Limited (\"The Engineer's Choice\"), a flagship cement business of the Aditya Birla Group.",
  `- **Official Corporate Website:** ${OFFICIAL_ULTRATECH_LINKS.home}`,
  "- **Relationship:** This project is not affiliated with, endorsed by, or operated by UltraTech Cement Limited.",
  "",
  "## 3. Campaign Platform: PEHLE POOCHHO. PHIR BANAAO.",
  "\"PEHLE POOCHHO. PHIR BANAAO.\" encourages Indian homeowners to ask the right technical and material questions before concreting foundations, columns, roof slabs, or plastering walls—reducing avoidable cracks, dampness, and rework.",
  "",
  "## 4. Homepage Knowledge",
  `- **URL:** ${baseUrl}/ (localized at ${baseUrl}/hi and ${baseUrl}/mr)`,
  "- **Primary Message:** \"Ghar banane se pehle, sahi sawaal poochhiye.\" Ask informed questions, verify structural drawings, and plan every stage before pouring.",
  "- **Main Sections:** Hero, quick answer with verified UltraTech scale figures, four stage cards (foundation, RCC and roof slab, masonry and plaster, G+1), three homeowner concerns, interactive `#plan` planning tools (checklist and cement bag estimator), straight answers, guides preview, 3-step flow and closing CTA.",
  `- **Supporting Pages:** ${baseUrl}/cement-for-your-home | ${baseUrl}/guides | ${baseUrl}/faq | ${baseUrl}/contact`,
  "",
  "## 5. Cement Information",
  `- **URL:** ${baseUrl}/cement-for-your-home`,
  "- **Topics Covered:** Cement for house foundation, RCC construction and roof slabs, walls and plastering, G+1 independent homes, UltraTech OPC (43 & 53 grades) vs UltraTech PPC comparison, questions to ask an engineer, and local climate/coastal conditions.",
  "- **Core Engineering Rule:** Never prescribe cement grades independently; always follow the structural engineer's approved drawings, concrete mix design, and curing schedule.",
  "",
  "## 6. Home-Building Guides (All 5 Published Articles)",
  `- **Hub URL:** ${baseUrl}/guides`,
  "",
  `### Guide 1: How to Choose the Right UltraTech Cement for Your Home`,
  `- **URL:** ${baseUrl}/guides#choose-ultratech-cement`,
  "- **Primary Keyword:** best cement for house construction",
  "- **Summary:** Explains starting from structural drawings, matching UltraTech OPC/PPC specifications to application stages, questions for your engineer, and purchasing from authorised dealers.",
  "",
  `### Guide 2: UltraTech OPC vs PPC Cement: What Home Builders Should Know`,
  `- **URL:** ${baseUrl}/guides#ultratech-opc-vs-ppc`,
  "- **Primary Keyword:** OPC vs PPC cement for house construction",
  "- **Summary:** Contrasts UltraTech OPC (early compressive strength) and UltraTech PPC (pozzolanic durability, lower heat of hydration, smoother plastering workability) without claiming universal superiority.",
  "",
  `### Guide 3: Which UltraTech Cement for Foundations, Columns, Beams and Roof Slabs?`,
  `- **URL:** ${baseUrl}/guides#ultratech-structural-stages`,
  "- **Primary Keyword:** cement for roof slab",
  "- **Summary:** Covers foundation soil exposure, RCC framing, roof slab requirements, mix proportions, mechanical vibration, and continuous water ponding curing.",
  "",
  `### Guide 4: How to Check and Store UltraTech Cement at Your Construction Site`,
  `- **URL:** ${baseUrl}/guides#check-and-store-ultratech`,
  "- **Primary Keyword:** how to check cement quality at site",
  "- **Summary:** Details inspecting UltraTech packaging, batch dates, authorised dealer sourcing, elevated dry storage on wooden pallets per manufacturer guidance, FIFO rotation, and handling damaged bags.",
  "",
  `### Guide 5: The UltraTech Home Construction Checklist: From Planning to Roof`,
  `- **URL:** ${baseUrl}/guides#ultratech-construction-checklist`,
  "- **Primary Keyword:** house construction material checklist",
  "- **Summary:** Stage-by-stage checklist from structural drawings and foundation through RCC roof slab, brickwork, plastering walls, and material storage.",
  "",
  "## 7. FAQ Knowledge Base (All 20 Published UltraTech FAQs)",
  `- **URL:** ${baseUrl}/faq (localized at ${baseUrl}/hi/faq and ${baseUrl}/mr/faq)`,
  "",
];

for (const cat of FAQ_CATEGORIES) {
  lines.push(`### Category ${cat.number}: ${cat.title}`);
  lines.push(cat.description);
  lines.push("");

  const items = FAQS.filter((f) => f.categoryId === cat.id);
  for (const faq of items) {
    lines.push(`#### ${faq.question}`);
    lines.push(faq.answer);
    lines.push(`- Internal link: [${faq.linkText}](${baseUrl}${faq.linkHref})`);
    if (faq.externalLinkHref && faq.externalLinkText) {
      lines.push(`- Official link: [${faq.externalLinkText}](${faq.externalLinkHref})`);
    }
    lines.push("");
  }
}

lines.push("## 7a. Straight Answers (self-contained answer passages)");
for (const p of Object.values(PASSAGES)) {
  lines.push(`### ${p.question}`);
  lines.push(p.answer);
  lines.push(`- Source: ${p.sourceLabel} (${p.sourceUrl.startsWith("/") ? baseUrl + p.sourceUrl : p.sourceUrl})`);
  lines.push("");
}

lines.push("## 7b. Before You Build: 10 Questions Worth Asking");
for (const item of BEFORE_YOU_BUILD_QA) {
  lines.push(`### ${item.num}. ${item.question}`);
  lines.push(item.answer);
  lines.push(`- Related guide: ${baseUrl}${item.linkHref}`);
  lines.push("");
}

lines.push("## 8. Tools and Interactive Features");
lines.push(
  `- **Home Builder Checklist (${baseUrl}/#plan):** Interactive 7-stage (22-item) readiness checklist saved exclusively in the user's browser \`localStorage\`. Nothing leaves the device.`
);
lines.push(
  `- **Cement Bag Estimator (${baseUrl}/#plan):** Indicative planning calculator accepting built-up area (sq ft), floors (G / G+1 / G+2), and construction type. Outputs an approximate 50 kg bag range with an explicit engineering confirmation disclaimer; never outputs pricing or an engineer-approved quantity.`
);
lines.push(
  `- **Consultation Experience (${baseUrl}/contact):** Client-side Zod-validated demonstration form for framing questions; does not send or store personal data. Links directly to UltraTech's official Store Locator and Get In Touch channels.`
);
lines.push("");

lines.push("## 9. Verified UltraTech Company Information");
lines.push(
  "- **Verified Grey Cement Product Names:** UltraTech OPC (43 & 53 grades), UltraTech PPC, UltraTech Weather Plus, UltraTech Super, UltraTech Premium."
);
for (const s of VERIFIED_ULTRATECH_STATS) {
  lines.push(
    `- **${s.label}:** ${s.value} — ${s.detail} (Source: ${s.sourceUrl}, accessed ${s.accessedDate})`
  );
}
lines.push(
  "- **Storage Guidance:** IS 4082:1996 recommends stacking cement on raised wooden platforms about 150–200 mm above the floor, away from external walls, no more than 10 bags high, covered in wet weather and used first-in, first-out."
);
lines.push("");

lines.push("## 10. Verified Official Resource Directory");
lines.push(`- Official Website: ${OFFICIAL_ULTRATECH_LINKS.home}`);
lines.push(`- Corporate Overview: ${OFFICIAL_ULTRATECH_LINKS.overview}`);
lines.push(`- Official Store / Dealer Locator: ${OFFICIAL_ULTRATECH_LINKS.storeLocator}`);
lines.push(`- Official Get In Touch: ${OFFICIAL_ULTRATECH_LINKS.getInTouch}`);
for (const soc of OFFICIAL_ULTRATECH_SOCIALS) {
  lines.push(`- ${soc.platform} (External Official Profile): ${soc.url}`);
}
lines.push("");

lines.push("## 11. SEO Topic and Keyword Reference (15 Finalized Keywords)");
for (const kw of FINALIZED_KEYWORDS) {
  lines.push(
    `${kw.no}. **${kw.keyword}** (${kw.priority}) → ${baseUrl}${kw.targetUrl} — Intent: ${kw.searchIntent}`
  );
}
lines.push("");

lines.push("## 12. Important Disclaimers");
lines.push(
  "- Construction decisions, cement grades, and concrete mixes must follow a qualified structural engineer's approved drawings."
);
lines.push("- Product suitability depends on structural application and site conditions.");
lines.push("- Website bag estimates are indicative planning ranges only.");
lines.push(
  "- This website is an independent student concept project, not affiliated with or endorsed by UltraTech Cement Limited."
);
lines.push("- Verify current product specifications and consultation availability on ultratechcement.com.");
lines.push("");

lines.push("## 13. Source References");
lines.push(`- **Published:** ${BRAND_CONFIG.publishedISO} — **Last modified:** ${BRAND_CONFIG.modifiedISO}`);
for (const src of SOURCE_REGISTER) {
  lines.push(`- **${src.title}** (${src.url}) — ${src.supports} Accessed ${src.accessedDate}.`);
}

const outPath = path.join(process.cwd(), "public", "llms-full.txt");
fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log(`Generated ${outPath} with ${FAQS.length} FAQs and ${Object.keys(PASSAGES).length} answer passages.`);
