import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Shared frame for the five guides: number badge, title, one-line intro and an
 * optional image. Keeps every article visually consistent and short.
 */
export function GuideShell({
  id,
  num,
  kicker,
  title,
  intro,
  image,
  imageAlt,
  extraAnchors = [],
  children,
}: {
  id: string;
  num: string;
  kicker: string;
  title: string;
  intro: ReactNode;
  image?: string;
  imageAlt?: string;
  extraAnchors?: string[];
  children: ReactNode;
}) {
  return (
    <article id={id} className="scroll-mt-32 border-b border-brand-warm-border py-12 last:border-b-0">
      {extraAnchors.map((anchor) => (
        <span key={anchor} id={anchor} className="scroll-mt-32" />
      ))}

      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className={image ? "lg:col-span-7" : "lg:col-span-12"}>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-black text-xs font-extrabold text-brand-yellow"
            >
              {num}
            </span>
            <p className="eyebrow">{kicker}</p>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-brand-black sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-warm-grey">
            {intro}
          </p>
        </div>
        {image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-brand-warm-border lg:col-span-5">
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        )}
      </div>

      <div className="mt-8">{children}</div>
    </article>
  );
}
