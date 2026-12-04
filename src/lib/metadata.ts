import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { SEO_CONTENT } from "@/content/seo";
import type { PageKey } from "@/content/keywords";

const OG_IMAGE_MAP: Record<
  PageKey,
  { path: string; alt: string }
> = {
  home: {
    path: "/images/hero-architecture.jpg",
    alt: "Modern Indian G+1 concrete home nearing completion at golden hour",
  },
  cementForYourHome: {
    path: "/images/concern-plaster-walls.jpg",
    alt: "Cured residential concrete column and plastered masonry wall in natural light",
  },
  guides: {
    path: "/images/concern-slab-curing.jpg",
    alt: "Residential RCC roof slab undergoing ponding water curing",
  },
  faq: {
    path: "/images/hero-architecture.jpg",
    alt: "Contemporary Indian residential home architecture",
  },
  contact: {
    path: "/images/final-cta-monolith.jpg",
    alt: "Contemporary Indian concrete home illuminated at dusk",
  },
};

export function buildPageMetadata(
  pageKey: PageKey,
  locale: string = "en"
): Metadata {
  const seo = SEO_CONTENT[pageKey];
  const baseUrl = BRAND_CONFIG.siteUrl.replace(/\/$/, "");
  const cleanRoute = seo.route === "/" ? "" : seo.route;
  const canonicalPath =
    locale === "en" ? `${baseUrl}${seo.route}` : `${baseUrl}/${locale}${cleanRoute}`;

  const languages: Record<string, string> = {
    en: `${baseUrl}${seo.route}`,
  };

  if (pageKey === "home" || pageKey === "contact" || pageKey === "faq") {
    languages.hi = `${baseUrl}/hi${cleanRoute}`;
    languages.mr = `${baseUrl}/mr${cleanRoute}`;
  }

  const ogImage = OG_IMAGE_MAP[pageKey];
  const ogImageUrl = `${baseUrl}${ogImage.path}`;

  return {
    title: seo.title,
    description: seo.description,
    other: {
      "article:published_time": BRAND_CONFIG.publishedISO,
      "article:modified_time": BRAND_CONFIG.modifiedISO,
    },
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonicalPath,
      siteName: BRAND_CONFIG.siteName,
      type: "website",
      locale: locale === "hi" ? "hi_IN" : locale === "mr" ? "mr_IN" : "en_IN",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: ogImage.alt,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: ogImageUrl,
          alt: ogImage.alt,
        },
      ],
    },
  };
}
