"use client";

import { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { pushDataLayer, setAudienceFlag } from "@/lib/tracking";

interface StageGroup {
  stage: string;
  whyItMatters: string;
  items: { id: string; text: string }[];
}

const CHECKLIST_STAGES: StageGroup[] = [
  {
    stage: "Planning",
    whyItMatters:
      "Confirming soil conditions, structural drawings, and UltraTech cement specifications before ordering prevents costly mid-site material changes.",
    items: [
      { id: "plan-1", text: "Ask your engineer to test soil bearing capacity before finalizing footing depth." },
      { id: "plan-2", text: "Confirm whether UltraTech OPC or PPC suits your structural drawing and local weather." },
      { id: "plan-3", text: "Plan dry, raised storage space for cement bags away from damp walls." },
    ],
  },
  {
    stage: "Foundation",
    whyItMatters:
      "Foundations carry the entire home load in direct contact with soil moisture, making concrete cover and curing discipline essential.",
    items: [
      { id: "found-1", text: "Verify concrete mix ratio and cover blocks to protect steel reinforcement." },
      { id: "found-2", text: "Check that groundwater or soil dampness precautions are included." },
      { id: "found-3", text: "Confirm curing duration before backfilling around footings." },
    ],
  },
  {
    stage: "Plinth",
    whyItMatters:
      "A properly compacted plinth and damp-proof course stop ground moisture from rising into your walls.",
    items: [
      { id: "plinth-1", text: "Ask your engineer about a damp-proof course (DPC) at plinth level." },
      { id: "plinth-2", text: "Check plinth beam alignment and compaction before brickwork starts." },
      { id: "plinth-3", text: "Confirm proper compaction of earth filling under the ground floor." },
    ],
  },
  {
    stage: "Slab",
    whyItMatters:
      "Roof slabs endure heavy structural loads and monsoon rain—fresh cement, vibration, and ponding curing protect against leakage.",
    items: [
      { id: "slab-1", text: "Check UltraTech cement manufacturing date—use fresh, lump-free bags from an authorised dealer." },
      { id: "slab-2", text: "Confirm water-cement ratio and vibrator compaction during pouring." },
      { id: "slab-3", text: "Ensure engineer-specified ponding or wet curing on the slab after casting." },
      { id: "slab-4", text: "Verify shuttering removal timeline with your engineer, never rush de-shuttering." },
    ],
  },
  {
    stage: "Walls",
    whyItMatters:
      "Pre-wetting bricks and curing masonry mortar evenly prevents walls from drawing water out of the cement mix.",
    items: [
      { id: "walls-1", text: "Wet bricks or blocks before laying so they do not pull water from mortar." },
      { id: "walls-2", text: "Ask your mason to keep mortar joints uniform and cure walls for 7 days." },
      { id: "walls-3", text: "Check vertical plumb and lintel beams over doors and windows." },
    ],
  },
  {
    stage: "Plastering",
    whyItMatters:
      "Cohesive mortar, joint mesh, and gentle curing help reduce hairline shrinkage cracks before painting.",
    items: [
      { id: "plast-1", text: "Clean wall surfaces and allow brickwork to cure before plastering." },
      { id: "plast-2", text: "Ask your engineer about chicken mesh at concrete-to-brickwork joints." },
      { id: "plast-3", text: "Ensure external walls get proper curing to reduce hairline shrinkage cracks." },
    ],
  },
  {
    stage: "Finishing",
    whyItMatters:
      "Proper terrace slopes and wet-area waterproofing protect finishes and prevent long-term ceiling dampness.",
    items: [
      { id: "fin-1", text: "Allow plaster to dry completely before applying primer or waterproofing coats." },
      { id: "fin-2", text: "Check terrace slope and rainwater outlets to prevent standing water." },
      { id: "fin-3", text: "Inspect bathroom and wet-area waterproofing before tiling." },
    ],
  },
];

const TOTAL_ITEMS = CHECKLIST_STAGES.reduce((acc, g) => acc + g.items.length, 0);
const STORAGE_KEY = "ut_builder_checklist_v1";

export function BuilderChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [activeStage, setActiveStage] = useState<string>("Planning");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
    } catch {
      // Ignore malformed localStorage
    }
    setHydrated(true);
  }, []);

  const toggleItem = (id: string) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    setCheckedIds(next);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }

    setAudienceFlag("PLAN", true);
    pushDataLayer("checklist_progress", {
      completed_count: next.length,
      total_count: TOTAL_ITEMS,
      stage: activeStage,
    });
  };

  const handleReset = () => {
    setCheckedIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const completedCount = hydrated ? checkedIds.length : 0;
  const pct = Math.round((completedCount / TOTAL_ITEMS) * 100);
  const currentGroup =
    CHECKLIST_STAGES.find((g) => g.stage === activeStage) ?? CHECKLIST_STAGES[0];

  return (
    <div className="border border-brand-warm-border bg-brand-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-warm-border pb-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-warm-grey">
            Interactive Site Tool 01
          </p>
          <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-brand-black">
            Home Builder Checklist
          </h3>
          <p className="mt-1 text-sm text-brand-warm-grey">
            This interactive house construction material checklist has 22 items
            across 7 stages, from soil test and drawings to roof slab curing and
            plastering. Each item is a question for your structural engineer.
            Progress is saved only in your own browser and is never sent to a
            server.
          </p>
        </div>
        <div className="text-right">
          <span className="inline-flex items-baseline gap-1.5 bg-brand-off-white px-3.5 py-2 text-sm font-bold text-brand-black ring-1 ring-brand-warm-border">
            <span className="text-lg font-extrabold tabular-nums">{completedCount}</span>
            <span className="text-brand-warm-grey">of {TOTAL_ITEMS} done</span>
          </span>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-brand-warm-grey">
          <span>Overall site readiness</span>
          <span className="tabular-nums font-bold text-brand-black">{pct}%</span>
        </div>
        <div
          className="h-2 w-full overflow-hidden bg-brand-concrete-grey"
          role="progressbar"
          aria-valuenow={completedCount}
          aria-valuemin={0}
          aria-valuemax={TOTAL_ITEMS}
          aria-label="Builder checklist completion"
        >
          <div
            className="h-full bg-brand-yellow transition-all duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Construction stages"
        className="mt-6 flex flex-wrap gap-1.5 border-b border-brand-warm-border pb-4"
      >
        {CHECKLIST_STAGES.map((group, idx) => {
          const isSelected = group.stage === activeStage;
          const stageDone = hydrated
            ? group.items.filter((i) => checkedIds.includes(i.id)).length
            : 0;
          return (
            <button
              key={group.stage}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveStage(group.stage)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors sm:text-sm ${
                isSelected
                  ? "bg-brand-black text-brand-off-white"
                  : "bg-brand-off-white text-brand-black hover:bg-brand-concrete-grey"
              }`}
            >
              <span
                className={`text-[11px] tabular-nums ${
                  isSelected ? "text-brand-yellow" : "text-brand-warm-grey"
                }`}
              >
                0{idx + 1}
              </span>
              <span>{group.stage}</span>
              {stageDone === group.items.length && (
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      <div role="tabpanel">
        <p className="mt-4 border-l-2 border-brand-yellow pl-3 text-xs leading-relaxed text-brand-warm-grey sm:text-sm">
          <strong className="text-brand-black">Why {currentGroup.stage} matters:</strong>{" "}
          {currentGroup.whyItMatters}
        </p>
        <ul className="mt-4 divide-y divide-brand-warm-border/70">
          {currentGroup.items.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <li key={item.id} className="py-1.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={isChecked}
                  className={`group flex w-full items-start gap-4 rounded-md px-3 py-3.5 text-left transition-colors ${
                    isChecked
                      ? "bg-brand-yellow/15"
                      : "hover:bg-brand-off-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                      isChecked
                        ? "border-brand-black bg-brand-yellow text-brand-black"
                        : "border-brand-warm-grey/60 bg-brand-surface group-hover:border-brand-black"
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-sm leading-relaxed sm:text-base ${
                      isChecked
                        ? "font-semibold text-brand-black"
                        : "text-brand-black/85"
                    }`}
                  >
                    {item.text}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {completedCount > 0 && (
        <div className="mt-5 flex justify-end border-t border-brand-warm-border pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-warm-grey transition-colors hover:text-brand-black"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset checklist
          </button>
        </div>
      )}
    </div>
  );
}
