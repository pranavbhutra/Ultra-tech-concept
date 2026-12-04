import { BRAND_CONFIG } from "@/config/brand";
import { FAQS } from "@/content/faqs";
import type { Passage } from "@/content/passages";
import {
  OFFICIAL_ULTRATECH_LINKS,
  OFFICIAL_ULTRATECH_SOCIALS,
} from "@/content/verified-stats";

const baseUrl = () => BRAND_CONFIG.siteUrl.replace(/\/$/, "");
const ORG_ID = () => `${baseUrl()}/#organization`;
const SITE_ID = () => `${baseUrl()}/#website`;
const ULTRATECH_ID = "https://www.ultratechcement.com/#organization";

/**
 * The real corporate brand this independent project discusses. Kept as a
 * separate entity and never merged with the student project's own Organization.
 */
export function buildUltraTechBrandEntity() {
  return {
    "@type": "Organization",
    "@id": ULTRATECH_ID,
    name: "UltraTech Cement Limited",
    alternateName: "UltraTech Cement",
    url: OFFICIAL_ULTRATECH_LINKS.home,
    slogan: "The Engineer's Choice",
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl()}/images/ultratech-official-logo.png`,
      width: 1200,
      height: 662,
    },
    image: `${baseUrl()}/images/ultratech-official-logo.png`,
    parentOrganization: {
      "@type": "Organization",
      name: "Aditya Birla Group",
    },
    sameAs: [
      "https://en.wikipedia.org/wiki/UltraTech_Cement",
      ...OFFICIAL_ULTRATECH_SOCIALS.map((s) => s.url),
    ],
  };
}

/** Organization node for this student project, referenced by @id everywhere. */
const AUTHOR_NODE = () => ({
  "@type": "Organization",
  "@id": ORG_ID(),
  name: BRAND_CONFIG.bylineName,
  url: `${baseUrl()}/about`,
  description: `Credentials: ${BRAND_CONFIG.bylineCredentials}`,
});

export function buildOrganizationNode() {
  const base = baseUrl();
  return {
    "@type": "Organization",
    "@id": ORG_ID(),
    name: BRAND_CONFIG.siteName,
    alternateName: [
      BRAND_CONFIG.entityName,
      ...BRAND_CONFIG.entityAlternateNames,
    ],
    slogan: BRAND_CONFIG.entityName,
    url: base,
    logo: {
      "@type": "ImageObject",
      url: `${base}/icon.svg`,
      contentUrl: `${base}/icon.svg`,
      width: 512,
      height: 512,
      caption: BRAND_CONFIG.siteName,
    },
    image: `${base}/images/hero-architecture.jpg`,
    description:
      "Independent, unofficial student concept project that explains cement selection, site quality checks and home-building planning for Indian homeowners. Not affiliated with or endorsed by UltraTech Cement.",
    areaServed: { "@type": "Country", name: "India" },
    knowsLanguage: ["en", "hi", "mr"],
    knowsAbout: [
      "Cement for house construction",
      "OPC vs PPC cement",
      "Cement grade",
      "RCC construction",
      "Roof slab curing",
      "Cement storage and site quality checks",
      "Home construction planning",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${base}/contact`,
      availableLanguage: ["English", "Hindi", "Marathi"],
      areaServed: "IN",
    },
    ...(BRAND_CONFIG.projectProfiles.length > 0
      ? { sameAs: [...BRAND_CONFIG.projectProfiles] }
      : {}),
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    ...buildOrganizationNode(),
  };
}

export function buildWebSiteSchema() {
  const base = baseUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SITE_ID(),
        name: BRAND_CONFIG.siteName,
        alternateName: BRAND_CONFIG.entityName,
        url: base,
        inLanguage: ["en-IN", "hi-IN", "mr-IN"],
        publisher: { "@id": ORG_ID() },
        about: { "@id": ULTRATECH_ID },
        potentialAction: { "@id": `${base}/#searchaction` },
      },
      {
        "@type": "SearchAction",
        "@id": `${base}/#searchaction`,
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${base}/guides?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
      buildUltraTechBrandEntity(),
    ],
  };
}

type PageType =
  | "WebPage"
  | "CollectionPage"
  | "FAQPage"
  | "ContactPage"
  | "AboutPage";

export function buildWebPageSchema(params: {
  name: string;
  description: string;
  path: string;
  type?: PageType;
  image?: string;
}) {
  const base = baseUrl();
  const url = `${base}${params.path}`;
  return {
    "@context": "https://schema.org",
    "@type": params.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: params.name,
    description: params.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_ID() },
    publisher: { "@id": ORG_ID() },
    author: AUTHOR_NODE(),
    about: { "@id": ULTRATECH_ID },
    datePublished: BRAND_CONFIG.publishedISO,
    dateModified: BRAND_CONFIG.modifiedISO,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${base}${params.image ?? "/images/hero-architecture.jpg"}`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-speakable]"],
    },
  };
}

/** Kept for backwards compatibility with earlier imports. */
export function buildHomeWebPageSchema(params: {
  name: string;
  description: string;
}) {
  return buildWebPageSchema({ ...params, path: "/" });
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  const base = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

const ARTICLE_CITATIONS = [
  {
    "@type": "WebPage",
    name: "UltraTech Cement Corporate Overview",
    url: OFFICIAL_ULTRATECH_LINKS.overview,
  },
  {
    "@type": "WebPage",
    name: "Bureau of Indian Standards (BIS)",
    url: "https://www.bis.gov.in/",
  },
];

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  anchorPath: string;
  imagePath?: string;
  keywords?: string[];
}) {
  const base = baseUrl();
  const fullUrl = `${base}${params.anchorPath}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${fullUrl}#article`,
    headline: params.headline,
    description: params.description,
    url: fullUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": fullUrl },
    image: {
      "@type": "ImageObject",
      url: `${base}${params.imagePath ?? "/images/hero-architecture.jpg"}`,
    },
    inLanguage: "en-IN",
    datePublished: BRAND_CONFIG.publishedISO,
    dateModified: BRAND_CONFIG.modifiedISO,
    isPartOf: { "@id": SITE_ID() },
    about: { "@id": ULTRATECH_ID },
    author: AUTHOR_NODE(),
    publisher: { "@id": ORG_ID() },
    citation: ARTICLE_CITATIONS,
    ...(params.keywords ? { keywords: params.keywords.join(", ") } : {}),
  };
}

export function buildPassageFaqSchema(passages: Passage[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: passages.map((p) => ({
      "@type": "Question",
      name: p.question,
      acceptedAnswer: { "@type": "Answer", text: p.answer },
    })),
  };
}

export function buildFaqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${baseUrl()}/faq#faqpage`,
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
        author: AUTHOR_NODE(),
      },
    })),
  };
}

export function buildHowToSchema(params: {
  name: string;
  description: string;
  path: string;
  steps: Array<{ name: string; text: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${baseUrl()}${params.path}#howto`,
    name: params.name,
    description: params.description,
    inLanguage: "en-IN",
    step: params.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
      url: `${baseUrl()}${params.path}`,
    })),
  };
}

export function buildItemListSchema(
  name: string,
  items: Array<{ name: string; path: string }>
) {
  const base = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: `${base}${item.path}`,
    })),
  };
}

export function buildEstimatorSchema() {
  const base = baseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${base}/#estimator`,
    name: "Cement Bag Estimator",
    description:
      "Free indicative estimator for how many 50 kg cement bags a house may need, based on built-up area, floors and type of work. Gives a bag range only, not a rupee cost.",
    url: `${base}/#plan`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    publisher: { "@id": ORG_ID() },
  };
}
