import fs from "node:fs";
import path from "node:path";
import { SEO_CONTENT } from "../src/content/seo";
import { FINALIZED_KEYWORDS, KEYWORD_MAP, type PageKey } from "../src/content/keywords";

function csvEscape(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

const pageHeaders = [
  "pageKey",
  "route",
  "primaryKeyword",
  "title",
  "titleLength",
  "description",
  "descriptionLength",
  "h1",
];

const pageRows = (Object.keys(SEO_CONTENT) as PageKey[]).map((key) => {
  const seo = SEO_CONTENT[key];
  const kw = KEYWORD_MAP[key];
  return [
    key,
    seo.route,
    kw.primaryKeyword,
    seo.title,
    String(seo.title.length),
    seo.description,
    String(seo.description.length),
    seo.h1,
  ]
    .map(csvEscape)
    .join(",");
});

const kwHeaders = [
  "no",
  "keyword",
  "priority",
  "targetPage",
  "targetUrl",
  "searchIntent",
  "placement",
  "internalLink",
  "status",
];

const kwRows = FINALIZED_KEYWORDS.map((k) =>
  [
    String(k.no),
    k.keyword,
    k.priority,
    k.targetPage,
    k.targetUrl,
    k.searchIntent,
    k.placement,
    k.internalLink,
    k.status,
  ]
    .map(csvEscape)
    .join(",")
);

const output = [
  "# PAGES SEO",
  pageHeaders.join(","),
  ...pageRows,
  "",
  "# FINALIZED 15 KEYWORDS",
  kwHeaders.join(","),
  ...kwRows,
].join("\n");

const outPath = path.join(process.cwd(), "seo-export.csv");
fs.writeFileSync(outPath, output, "utf8");
console.log(`Exported SEO & 15-keyword table to ${outPath}`);
