import type { ReactNode } from "react";
import { Compass } from "lucide-react";

export function KeyTakeaway({
  title = "Engineering takeaway",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label={title}
      className="my-6 flex gap-4 rounded-2xl border border-brand-yellow/60 bg-brand-yellow/15 px-5 py-4"
    >
      <Compass
        className="mt-0.5 h-5 w-5 shrink-0 text-brand-black"
        aria-hidden="true"
      />
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-black">
          {title}
        </p>
        <div className="mt-1 text-sm leading-relaxed text-brand-black/90 sm:text-base">
          {children}
        </div>
      </div>
    </aside>
  );
}
