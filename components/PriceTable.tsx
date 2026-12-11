import type { GoldSnapshot } from "@/lib/types";
import { GRAM_BREAKDOWNS } from "@/lib/constants";
import {
  gramsPrice,
  ouncePrice,
  tolaPrice,
} from "@/lib/convert";
import { formatAed } from "@/lib/format";

export function PriceTable({
  data,
  heading = "Today's Gold Price in UAE",
  breakdownHeading = "Gold rate in UAE per gram breakdown",
}: {
  data: GoldSnapshot;
  heading?: string;
  breakdownHeading?: string;
}) {
  const rows = data.prices;

  return (
    <section className="mt-12" aria-labelledby="price-table-heading">
      <div className="mb-4">
        <h2
          id="price-table-heading"
          className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          {heading}
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Gold rate in UAE per gram, plus 10 grams, 1 tola and 1 troy ounce —
          all in AED.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface-card shadow-soft">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-surface-muted text-ink-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                  Gold Purity
                </th>
                <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                  1 Gram
                </th>
                <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                  10 Grams
                </th>
                <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                  1 Tola
                </th>
                <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                  1 Troy Ounce
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-ink-muted sm:px-5"
                  >
                    Gold price temporarily unavailable.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr
                    key={row.purity}
                    className="border-t border-line hover:bg-surface-muted/50"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-semibold text-ink sm:px-5"
                    >
                      {row.purity}K
                    </th>
                    <td className="tabular px-4 py-3.5 text-ink sm:px-5">
                      {formatAed(row.perGram)}
                    </td>
                    <td className="tabular px-4 py-3.5 text-ink sm:px-5">
                      {formatAed(gramsPrice(row.perGram, 10))}
                    </td>
                    <td className="tabular px-4 py-3.5 text-ink sm:px-5">
                      {formatAed(tolaPrice(row.perGram))}
                    </td>
                    <td className="tabular px-4 py-3.5 text-ink sm:px-5">
                      {formatAed(ouncePrice(row.perGram))}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {rows.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface-card shadow-soft">
          <div className="border-b border-line bg-surface-muted px-4 py-3 sm:px-5">
            <h3 className="text-sm font-semibold text-ink">
              {breakdownHeading}
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Common jewellery weights: 1g, 5g, 8g and 10g.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-ink-muted">
                  <th className="px-4 py-3 font-medium sm:px-5">Purity</th>
                  {GRAM_BREAKDOWNS.map((g) => (
                    <th key={g} className="px-4 py-3 font-medium sm:px-5">
                      {g}g
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.purity} className="border-t border-line">
                    <th className="px-4 py-3 font-semibold text-ink sm:px-5">
                      {row.purity}K
                    </th>
                    {GRAM_BREAKDOWNS.map((g) => (
                      <td
                        key={g}
                        className="tabular px-4 py-3 text-ink sm:px-5"
                      >
                        {formatAed(gramsPrice(row.perGram, g))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
