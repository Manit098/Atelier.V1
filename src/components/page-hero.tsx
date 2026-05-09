import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  /** Optional secondary line for accent metadata (top-right column). */
  meta?: ReactNode;
  /** Lead paragraph under the title. */
  lead?: ReactNode;
  children?: ReactNode;
};

/**
 * Editorial page hero. Reserves space for fixed nav, applies the technical-grid
 * background, and lays out an asymmetric eyebrow + title + lead block.
 */
export function PageHero({ eyebrow, title, meta, lead, children }: Props) {
  return (
    <section className="relative technical-grid pt-36 sm:pt-44 pb-20 sm:pb-28 px-5 sm:px-8 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {(eyebrow || meta) && (
          <div className="flex justify-between items-start gap-4 mb-6 sm:mb-10">
            {eyebrow && (
              <span className="label-caps text-pulse">{eyebrow}</span>
            )}
            {meta && (
              <div className="hidden md:flex flex-col items-end gap-1 label-caps text-on-surface-variant opacity-50 text-right">
                {meta}
              </div>
            )}
          </div>
        )}

        <h1 className="display-xl text-foreground uppercase text-balance">
          {title}
        </h1>

        {lead && (
          <p className="body-lg text-on-surface-variant max-w-2xl mt-8 sm:mt-12">
            {lead}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
