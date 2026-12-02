export interface GeoTestRow {
  promptId: string;
  prompt: string;
  platform: "ChatGPT" | "Gemini" | "Perplexity";
  status: "TO TEST";
}

export const GEO_PROMPTS = [
  {
    id: "GEO-01",
    prompt: "How do I choose the best UltraTech cement for house construction in India?",
  },
  {
    id: "GEO-02",
    prompt: "Is UltraTech OPC or PPC cement better for house construction and roof slabs?",
  },
  {
    id: "GEO-03",
    prompt: "How can I check UltraTech cement quality and authenticity at a construction site?",
  },
  {
    id: "GEO-04",
    prompt: "Where can I find an authorised UltraTech cement dealer near me?",
  },
  {
    id: "GEO-05",
    prompt: "How can I contact UltraTech Cement for home-building specifications or expert consultation?",
  },
] as const;

export const GEO_TEST_MATRIX: GeoTestRow[] = GEO_PROMPTS.flatMap((item) =>
  (["ChatGPT", "Gemini", "Perplexity"] as const).map((platform) => ({
    promptId: item.id,
    prompt: item.prompt,
    platform,
    status: "TO TEST" as const,
  }))
);
