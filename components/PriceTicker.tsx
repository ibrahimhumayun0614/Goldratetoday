import type { GoldSnapshot } from "@/lib/types";
import { formatAed, formatChangeAed } from "@/lib/format";

function TickerItems({ data }: { data: GoldSnapshot }) {
  if (data.status === "unavailable" || data.prices.length === 0) {
    return (
      <span className="inline-flex items-center gap-2 px-6 text-sm text-ink-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-down blink-dot" />
        Gold prices temporarily unavailable
      </span>
    );
  }

  return (
    <>
      {data.prices.map((price) => {
        const up = (price.changeAed ?? 0) > 0;
        const down = (price.changeAed ?? 0) < 0;

        return (
          <span
            key={price.purity}
            className="inline-flex items-center gap-2 whitespace-nowrap px-5 text-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold blink-dot" />
            <span className="font-medium text-ink-muted">{price.purity}K</span>
            <span className="tabular font-semibold text-gold blink-price">
              {formatAed(price.perGram)}
            </span>
            <span className="text-ink-muted">/g</span>
            {price.changeAed != null && price.changeAed !== 0 && (
              <span
                className={`tabular text-xs font-medium ${
                  up ? "text-up" : down ? "text-down" : "text-ink-muted"
                }`}
              >
                {formatChangeAed(price.changeAed)}
              </span>
            )}
            <span className="mx-1 text-line" aria-hidden>
              •
            </span>
          </span>
        );
      })}
      <span className="inline-flex items-center gap-2 whitespace-nowrap px-5 text-sm text-ink-muted">
        UAE · Dubai · AED
        <span className="mx-1 text-line" aria-hidden>
          •
        </span>
      </span>
    </>
  );
}

export function PriceTicker({ data }: { data: GoldSnapshot }) {
  return (
    <div
      className="relative z-50 overflow-hidden border-b border-gold/20 bg-surface-muted"
      role="marquee"
      aria-label="Live gold price ticker"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface-muted to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface-muted to-transparent sm:w-16" />

      <div className="flex h-9 items-center overflow-hidden">
        <div className="ticker-track flex w-max items-center">
          <div className="flex items-center">
            <TickerItems data={data} />
          </div>
          <div className="flex items-center" aria-hidden>
            <TickerItems data={data} />
          </div>
          <div className="flex items-center" aria-hidden>
            <TickerItems data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
