export interface VerifiedStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  sourceName: string;
  sourceUrl: string;
  accessedDate: string;
}

export const OFFICIAL_ULTRATECH_LINKS = {
  home: "https://www.ultratechcement.com/",
  overview: "https://www.ultratechcement.com/about-us/overview",
  storeLocator:
    "https://www.ultratechcement.com/for-homebuilders/homebuilding-explained/home-planning-tools/stores-locator",
  getInTouch: "https://www.ultratechcement.com/contact-us",
} as const;

export const OFFICIAL_ULTRATECH_SOCIALS = [
  {
    platform: "Instagram",
    url: "https://www.instagram.com/ultratech.cement/",
    label: "UltraTech Cement on Instagram (official external profile)",
  },
  {
    platform: "Facebook",
    url: "https://www.facebook.com/UltraTechCementLimited/",
    label: "UltraTech Cement on Facebook (official external profile)",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/company/ultratechcement/",
    label: "UltraTech Cement on LinkedIn (official external profile)",
  },
  {
    platform: "YouTube",
    url: "https://www.youtube.com/user/UltraTech2013",
    label: "UltraTech Cement on YouTube (official external channel)",
  },
  {
    platform: "X",
    url: "https://twitter.com/UltraTechCement",
    label: "UltraTech Cement on X (official external profile)",
  },
] as const;

export const VERIFIED_ULTRATECH_STATS: VerifiedStat[] = [
  {
    id: "grey-cement-capacity",
    value: "210.1 MTPA",
    label: "Consolidated Grey Cement Capacity",
    detail:
      "Million Tonnes Per Annum across India, UAE, Bahrain, and Sri Lanka.",
    sourceName: "UltraTech Cement Official Overview",
    sourceUrl: "https://www.ultratechcement.com/about-us/overview",
    accessedDate: "2 December 2026",
  },
  {
    id: "integrated-units",
    value: "35",
    label: "Integrated Manufacturing Units",
    detail:
      "Supported by 36 grinding units, 1 clinkerisation unit, and 10 bulk packaging terminals.",
    sourceName: "UltraTech Cement Official Overview",
    sourceUrl: "https://www.ultratechcement.com/about-us/overview",
    accessedDate: "2 December 2026",
  },
  {
    id: "rmc-network",
    value: "485",
    label: "Ready Mix Concrete (RMC) Plants",
    detail:
      "Operating across 179 cities, making UltraTech the largest manufacturer of concrete in India.",
    sourceName: "UltraTech Cement Official Overview",
    sourceUrl: "https://www.ultratechcement.com/about-us/overview",
    accessedDate: "2 December 2026",
  },
];
