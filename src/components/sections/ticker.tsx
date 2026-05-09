import { TICKER_PRIMARY, TICKER_SECONDARY, type TickerItem } from "@/data/site";

/**
 * Editorial dual-row ticker. Top row = accolades (slow), bottom row = telemetry
 * (faster, reversed). Pauses on hover/focus. Each item is a label + meta pair
 * separated by typographic dot leaders for a print-feel rhythm.
 */
export function Ticker() {
  return (
    <section
      aria-label="Recognition and presence"
      className="bg-surface-lowest border-y border-white/5 py-10 sm:py-14 overflow-hidden"
    >
      <TickerRow
        items={TICKER_PRIMARY}
        durationMs={48_000}
        accent
      />
      <div className="h-px w-full bg-white/5 my-6 sm:my-8" aria-hidden="true" />
      <TickerRow
        items={TICKER_SECONDARY}
        durationMs={36_000}
        reverse
      />
    </section>
  );
}

type RowProps = {
  items: readonly TickerItem[];
  durationMs: number;
  reverse?: boolean;
  accent?: boolean;
};

function TickerRow({ items, durationMs, reverse, accent }: RowProps) {
  // Duplicate once so the -50% translate keyframe loops seamlessly.
  const sequence = [...items, ...items];

  return (
    <div
      className="ticker group relative"
      style={
        {
          "--ticker-duration": `${durationMs}ms`,
          "--ticker-direction": reverse ? "reverse" : "normal",
        } as React.CSSProperties
      }
    >
      <div
        className="ticker__track flex items-center whitespace-nowrap will-change-transform"
        role="list"
      >
        {sequence.map((item, i) => (
          <TickerCell
            key={`${item.label}-${i}`}
            item={item}
            accent={accent}
            aria-hidden={i >= items.length}
          />
        ))}
      </div>

      {/* Edge fade masks for an editorial bleed */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-surface-lowest to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-surface-lowest to-transparent" />
    </div>
  );
}

function TickerCell({
  item,
  accent,
  ...rest
}: { item: TickerItem; accent?: boolean } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="listitem" className="flex items-baseline shrink-0 px-6 sm:px-10" {...rest}>
      <span
        className={[
          "font-display font-semibold uppercase tracking-tight",
          "text-2xl sm:text-3xl md:text-4xl",
          accent ? "text-foreground" : "text-on-surface-variant",
        ].join(" ")}
      >
        {item.label}
      </span>

      {item.meta && (
        <>
          <span
            aria-hidden="true"
            className="mx-3 sm:mx-4 inline-block w-1.5 h-1.5 rounded-full bg-pulse/80"
          />
          <span className="label-caps text-on-surface-variant opacity-70">
            {item.meta}
          </span>
        </>
      )}

      <span
        aria-hidden="true"
        className="ml-6 sm:ml-10 text-on-surface-variant/30 select-none font-display"
      >
        ✺
      </span>
    </div>
  );
}
