/**
 * [VERIFY FORMULA]
 * Indicative cement bag estimator for residential home building.
 * Standard residential thumb-rule: ~0.40 to 0.45 bags (50 kg) per sq ft of built-up area
 * for RCC frame + masonry + plastering, adjusted by floor multiplier and construction scope.
 * Never outputs a rupee cost. Always displays the engineer confirmation disclaimer.
 */

export type FloorOption = "G" | "G+1" | "G+2";
export type ConstructionType = "New Home" | "Extension" | "Renovation";

export interface EstimatorInput {
  areaSqFt: number;
  floors: FloorOption;
  constructionType: ConstructionType;
}

export interface EstimatorResult {
  minBags: number;
  maxBags: number;
  totalAreaSqFt: number;
  disclaimer: string;
}

const FLOOR_MULTIPLIERS: Record<FloorOption, number> = {
  G: 1.0,
  "G+1": 1.95,
  "G+2": 2.9,
};

const TYPE_FACTORS: Record<ConstructionType, { min: number; max: number }> = {
  "New Home": { min: 0.38, max: 0.45 },
  Extension: { min: 0.34, max: 0.42 },
  Renovation: { min: 0.14, max: 0.22 },
};

export function estimateCementBags(input: EstimatorInput): EstimatorResult {
  const safeArea = Math.max(100, Math.min(20000, Math.round(input.areaSqFt)));
  const floorMult = FLOOR_MULTIPLIERS[input.floors];
  const factor = TYPE_FACTORS[input.constructionType];

  const totalAreaSqFt = Math.round(safeArea * floorMult);
  const minBags = Math.round((totalAreaSqFt * factor.min) / 5) * 5;
  const maxBags = Math.round((totalAreaSqFt * factor.max) / 5) * 5;

  return {
    minBags: Math.max(10, minBags),
    maxBags: Math.max(minBags + 10, maxBags),
    totalAreaSqFt,
    disclaimer: "Indicative estimate only. Confirm with your engineer.",
  };
}
