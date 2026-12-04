"use client";

import { useState, type FormEvent } from "react";
import { Calculator } from "lucide-react";
import {
  estimateCementBags,
  type ConstructionType,
  type EstimatorResult,
  type FloorOption,
} from "@/lib/estimator";
import { estimatorInputSchema } from "@/lib/validation";
import { pushDataLayer, setAudienceFlag } from "@/lib/tracking";
import { buttonClasses } from "@/components/ui/Button";

const AREA_PRESETS = [800, 1000, 1200, 1500, 2000] as const;

export function CementEstimator() {
  const [area, setArea] = useState<string>("1000");
  const [floors, setFloors] = useState<FloorOption>("G+1");
  const [constructionType, setConstructionType] =
    useState<ConstructionType>("New Home");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EstimatorResult>(() =>
    estimateCementBags({
      areaSqFt: 1000,
      floors: "G+1",
      constructionType: "New Home",
    })
  );

  const runCalculation = (
    nextAreaStr: string,
    nextFloors: FloorOption,
    nextType: ConstructionType
  ) => {
    const numericArea = Number(nextAreaStr);
    const parsed = estimatorInputSchema.safeParse({
      areaSqFt: numericArea,
      floors: nextFloors,
      constructionType: nextType,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter valid inputs.");
      return;
    }

    setError(null);
    const nextResult = estimateCementBags(parsed.data);
    setResult(nextResult);

    setAudienceFlag("PLAN", true);
    pushDataLayer("estimator_used", {
      floors: nextFloors,
      construction_type: nextType,
      area_sq_ft: parsed.data.areaSqFt,
    });
  };

  const handleCalculate = (e: FormEvent) => {
    e.preventDefault();
    runCalculation(area, floors, constructionType);
  };

  const numericAreaForSlider = Math.min(
    5000,
    Math.max(300, Number(area) || 1000)
  );

  return (
    <div className="flex h-full flex-col justify-between border border-brand-warm-border bg-brand-surface p-6 sm:p-8">
      <div>
        <div className="border-b border-brand-warm-border pb-5">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-warm-grey">
            <Calculator className="h-3.5 w-3.5 text-brand-black" aria-hidden="true" />
            <span>Interactive Site Tool 02</span>
          </div>
          <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-brand-black">
            Cement Bag Estimator
          </h3>
          <p className="mt-1 text-sm text-brand-warm-grey">
            The Cement Bag Estimator gives an indicative count of 50 kg cement
            bags for a home construction project, based on built-up area, number
            of floors (G, G+1 or G+2) and type of work (new build, extension or
            renovation). It never shows pricing, and results are planning ranges,
            not engineering calculations.
          </p>
        </div>

        <form onSubmit={handleCalculate} className="mt-6 space-y-5" noValidate>
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="est-area"
                className="block text-xs font-bold uppercase tracking-wider text-brand-black"
              >
                Built-up area per floor (sq ft)
              </label>
              <span className="text-xs font-bold tabular-nums text-brand-warm-grey">
                {numericAreaForSlider.toLocaleString("en-IN")} sq ft
              </span>
            </div>
            <input
              id="est-area"
              type="number"
              min={100}
              max={20000}
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="mt-2 block min-h-[48px] w-full rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-base font-semibold tabular-nums text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
            />
            <input
              type="range"
              aria-label="Built-up area slider"
              min={300}
              max={5000}
              step={50}
              value={numericAreaForSlider}
              onChange={(e) => {
                setArea(e.target.value);
                runCalculation(e.target.value, floors, constructionType);
              }}
              className="mt-3 h-2 w-full cursor-pointer accent-brand-black"
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {AREA_PRESETS.map((preset) => {
                const isSelected = Number(area) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      const val = String(preset);
                      setArea(val);
                      runCalculation(val, floors, constructionType);
                    }}
                    className={`cursor-pointer rounded-sm px-2.5 py-1 text-xs font-bold tabular-nums transition-colors ${
                      isSelected
                        ? "bg-brand-black text-brand-yellow"
                        : "bg-brand-off-white text-brand-warm-grey hover:bg-brand-concrete-grey hover:text-brand-black"
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="est-floors"
                className="block text-xs font-bold uppercase tracking-wider text-brand-black"
              >
                Floors
              </label>
              <select
                id="est-floors"
                value={floors}
                onChange={(e) => {
                  const next = e.target.value as FloorOption;
                  setFloors(next);
                  runCalculation(area, next, constructionType);
                }}
                className="mt-2 block min-h-[48px] w-full cursor-pointer rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-sm font-semibold text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
              >
                <option value="G">Ground only (G)</option>
                <option value="G+1">Ground + 1 (G+1)</option>
                <option value="G+2">Ground + 2 (G+2)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="est-type"
                className="block text-xs font-bold uppercase tracking-wider text-brand-black"
              >
                Construction type
              </label>
              <select
                id="est-type"
                value={constructionType}
                onChange={(e) => {
                  const next = e.target.value as ConstructionType;
                  setConstructionType(next);
                  runCalculation(area, floors, next);
                }}
                className="mt-2 block min-h-[48px] w-full cursor-pointer rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-sm font-semibold text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
              >
                <option value="New Home">New Home</option>
                <option value="Extension">Floor Extension</option>
                <option value="Renovation">Renovation / Repair</option>
              </select>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={buttonClasses({ variant: "secondary", className: "w-full cursor-pointer" })}
          >
            Estimate Cement Bags
          </button>
        </form>
      </div>

      <div
        aria-live="polite"
        className="mt-6 bg-brand-black p-5 text-brand-off-white"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
          Indicative Range (50 kg bags)
        </p>
        <p className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums text-brand-off-white sm:text-4xl">
          {result.minBags} – {result.maxBags}{" "}
          <span className="text-base font-semibold text-white/75">bags</span>
        </p>
        <p className="mt-1.5 text-xs text-white/80">
          Approx. {result.totalAreaSqFt.toLocaleString("en-IN")} sq ft total
          built-up area.
        </p>
        <p className="mt-3 border-t border-white/15 pt-3 text-xs font-semibold text-brand-yellow">
          {result.disclaimer}
        </p>
      </div>
    </div>
  );
}
