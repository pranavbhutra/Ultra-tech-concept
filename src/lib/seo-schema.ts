import { BRAND_CONFIG } from "@/config/brand";
import { FAQS } from "@/content/faqs";
import {
  OFFICIAL_ULTRATECH_LINKS,
  OFFICIAL_ULTRATECH_SOCIALS,
} from "@/content/verified-stats";

/**
 * Represents the real corporate brand that this independent student concept
 * project discusses—never conflated with the student project's own Organization entity.
 */
export function buildUltraTechBrandEntity() {
  return {
    "@type": "Organization",
    name: "UltraTech Cement Limited",
    url: OFFICIAL_ULTRATECH_LINKS.home,
    parentOrganization: {
      "@type": "Organization",
      name: "Aditya Birla Group",
    },
    sameAs: OFFICIAL_ULTRATECH_SOCIALS.map((s) => s.url),
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_CONFIG.siteName,
    url: BRAND_CONFIG.siteUrl,
    description:
      "Independent, unofficial student concept project for educational home-building cement guidance. Not affiliated with or endorsed by UltraTech Cement.",
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_CONFIG.siteName,
    url: BRAND_CONFIG.siteUrl,
    inLanguage: ["en", "hi", "mr"],
    about: buildUltraTechBrandEntity(),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  const baseUrl = BRAND_CONFIG.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  anchorPath: string;
  imagePath?: string;
}) {
  const baseUrl = BRAND_CONFIG.siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    url: `${baseUrl}${params.anchorPath}`,
    image: `${baseUrl}${params.imagePath ?? "/images/hero-architecture.jpg"}`,
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    about: buildUltraTechBrandEntity(),
    author: {
      "@type": "Organization",
      name: BRAND_CONFIG.siteName,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_CONFIG.siteName,
    },
  };
}

export function buildFaqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
