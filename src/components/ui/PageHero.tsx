import Image from "next/image";
import type { ReactNode } from "react";
import { ByLine } from "@/components/ui/ByLine";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-black text-brand-off-white">
      {image && (
        <Image
          src={image}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/40"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <span className="pill">{eyebrow}</span>
        <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-off-white sm:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {intro}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
        <ByLine />
      </div>
    </section>
  );
}

/** Sticky chip navigation for long pages (anchor links only, no JS). */
export function StickyChips({
  items,
  label,
}: {
  items: ReadonlyArray<{ href: string; label: string }>;
  label: string;
}) {
  return (
    <nav
      aria-label={label}
      className="sticky top-[66px] z-30 border-b border-brand-warm-border bg-brand-off-white/90 backdrop-blur-md"
    >
      <ul className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
        {items.map((item) => (
          <li key={item.href} className="shrink-0">
            <a
              href={item.href}
              className="inline-flex rounded-full border border-brand-warm-border bg-brand-surface px-4 py-1.5 text-[13px] font-bold text-brand-black transition-colors hover:border-brand-black hover:bg-brand-yellow"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
