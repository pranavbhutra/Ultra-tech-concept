import type { ReactNode } from "react";
import { Compass } from "lucide-react";

export function KeyTakeaway({
  title = "Engineering Takeaway",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label={title}
      className="my-8 border-l-4 border-brand-yellow bg-brand-concrete-grey/50 px-6 py-5"
    >
      <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-black">
        <Compass className="h-4 w-4 shrink-0 text-brand-black" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="text-base leading-relaxed text-brand-black/90">
        {children}
      </div>
    </aside>
  );
}
