import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { GoldSnapshot } from "@/lib/types";
import {
  formatAed,
  formatChangeAed,
  formatPercent,
} from "@/lib/format";

export function PriceCards({ data }: { data: GoldSnapshot }) {
  if (data.status === "unavailable" || data.prices.length === 0) {
    return (
      <div className="mt-8 rounded-xl border border-line bg-surface-card px-6 py-10 text-center shadow-soft">
        <p className="text-lg font-semibold text-ink">
          Gold price temporarily unavailable.
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          Please check again shortly. We never show fabricated live prices.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Live gold prices by purity" className="mt-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {data.prices.map((price) => {
          const up = (price.changeAed ?? 0) > 0;
          const down = (price.changeAed ?? 0) < 0;
          const flat = price.changeAed == null || price.changeAed === 0;

          return (
            <article
              key={price.purity}
              className="rounded-xl border border-line bg-surface-card p-4 shadow-soft transition hover:border-gold/30 sm:p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    {price.purity}K Gold
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    AED / gram
                  </p>
                </div>
                <span className="rounded-md border border-gold/20 bg-gold-soft px-2 py-1 text-xs font-semibold text-gold">
                  {price.purity}K
                </span>
              </div>

              <p className="mt-4 tabular text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[1.75rem]">
                {formatAed(price.perGram)}
              </p>

              <div className="mt-3 flex min-h-[1.5rem] items-center gap-1.5 text-sm">
                {flat ? (
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Minus className="h-3.5 w-3.5" aria-hidden />
                    {price.changeAed == null
                      ? "Change pending"
                      : "No change"}
                  </span>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      up ? "text-up" : "text-down"
                    }`}
                  >
                    {up ? (
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" aria-hidden />
                    )}
                    <span className="tabular">
                      {formatChangeAed(price.changeAed!)}
                    </span>
                    {price.changePercent != null && (
                      <span className="tabular text-ink-muted">
                        ({formatPercent(price.changePercent)})
                      </span>
                    )}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-ink-muted sm:text-sm">{data.note}</p>
      {data.status === "stale" && (
        <p className="mt-2 text-sm font-medium text-amber-700">
          Stale-data warning: displaying the last successful update.
        </p>
      )}
    </section>
  );
}
