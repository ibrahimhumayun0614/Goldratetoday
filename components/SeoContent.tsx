import type { GoldSnapshot } from "@/lib/types";
import type { UsdInrRate } from "@/lib/fx";
import { aedToInr } from "@/lib/convert";
import { formatAed, formatInr, formatNumber } from "@/lib/format";
import { TOLA_GRAMS } from "@/lib/constants";

export function SeoContent({
  data,
  usdInr,
}: {
  data: GoldSnapshot;
  usdInr: UsdInrRate;
}) {
  const price22 = data.prices.find((p) => p.purity === 22);
  const price24 = data.prices.find((p) => p.purity === 24);
  const price18 = data.prices.find((p) => p.purity === 18);
  const inr22 =
    price22 && data.usdAedRate
      ? aedToInr(price22.perGram, usdInr.rate, data.usdAedRate)
      : null;
  const inrPerAed = usdInr.rate / data.usdAedRate;
  const tola22 =
    price22 != null
      ? Math.round(price22.perGram * TOLA_GRAMS * 100) / 100
      : null;

  return (
    <section className="mt-12" aria-labelledby="guide-heading">
      <div className="rounded-xl border border-line bg-surface-card p-6 shadow-soft sm:p-8">
        <h2
          id="guide-heading"
          className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          Understanding today&apos;s gold rate in UAE
        </h2>

        <div className="mt-5 space-y-4 text-[15px] leading-7 text-ink-muted">
          <p>
            Looking up the <strong className="font-medium text-ink">gold rate today in UAE</strong>{" "}
            usually means checking live indicative prices for 24K, 22K, 21K and
            18K gold in Dubai and across the Emirates. On this page,{" "}
            {SITE_INLINE} publishes a single view-only snapshot of the{" "}
            <strong className="font-medium text-ink">gold price today</strong>{" "}
            converted into AED per gram so you can compare purities quickly.
          </p>

          <h3 className="pt-2 text-base font-semibold text-ink">
            Gold purity: 24K, 22K, 21K and 18K
          </h3>
          <p>
            Pure gold is 24 karats (24K). Jewellery in the UAE is commonly sold
            as 22K, 21K or 18K, where the karat number reflects the gold content
            mixed with other metals for strength and colour. The{" "}
            <strong className="font-medium text-ink">18K gold rate today in UAE</strong>{" "}
            is lower per gram than 22K or 24K because 18K contains 75% gold by
            weight, while 22K contains about 91.7% gold and 24K is effectively
            fine gold. That is why the{" "}
            <strong className="font-medium text-ink">22K gold rate today</strong>{" "}
            and <strong className="font-medium text-ink">24K gold rate today</strong>{" "}
            differ even when the international spot market is unchanged.
          </p>

          <h3 className="pt-2 text-base font-semibold text-ink">
            Gold rate today in Dubai, Abu Dhabi, Sharjah and Ajman
          </h3>
          <p>
            Shoppers often search separately for{" "}
            <strong className="font-medium text-ink">Dubai gold rate today</strong>,{" "}
            <strong className="font-medium text-ink">Abu Dhabi gold rate today</strong>,{" "}
            <strong className="font-medium text-ink">Sharjah gold rate today</strong>{" "}
            and <strong className="font-medium text-ink">Ajman gold rate today</strong>.
            Spot-based indicative rates are typically the same across the UAE
            because they track international gold priced in US dollars. Retail
            tickets in each city can still differ once making charges, design
            premiums, VAT and retailer margins are added.
          </p>

          <h3 className="pt-2 text-base font-semibold text-ink">
            How international gold prices become AED per gram
          </h3>
          <p>
            International quotes are usually published in USD per troy ounce.
            We convert that figure using a USD to AED reference rate of{" "}
            {data.usdAedRate.toFixed(4)}, divide by 31.1034768 grams per troy
            ounce for the 24K AED/gram rate, then scale by karat (22/24, 21/24,
            18/24). The result is an indicative{" "}
            <strong className="font-medium text-ink">gold price per gram UAE</strong>{" "}
            figure — not a jewellery shop invoice.
          </p>

          {price22 && inr22 != null && (
            <>
              <h3 className="pt-2 text-base font-semibold text-ink">
                Gold rate in Dubai today in Indian rupees
              </h3>
              <p>
                For visitors comparing markets, 1 gram of indicative 22K gold in
                Dubai is about {formatAed(price22.perGram)} ({formatInr(inr22)}{" "}
                at {usdInr.live ? "today's" : "a reference"} rate of about ₹
                {formatNumber(inrPerAed)} per AED). India retail prices can
                differ because of import duty, GST, making charges and local
                demand. Treat the rupee figure as an approximate conversion of
                the UAE indicative rate, not a live                 India jewellery quote.
              </p>
            </>
          )}

          {tola22 != null && (
            <>
              <h3 className="pt-2 text-base font-semibold text-ink">
                1 tola 22K gold price in Dubai today
              </h3>
              <p>
                One tola equals 11.6638038 grams. Using today&apos;s indicative
                22K rate, 1 tola is about {formatAed(tola22)}. This helps if you
                are used to tola pricing in South Asian markets while shopping
                for the <strong className="font-medium text-ink">gold price in Dubai</strong>.
              </p>
            </>
          )}

          <h3 className="pt-2 text-base font-semibold text-ink">
            Gold coin price in Dubai and jewellery premiums
          </h3>
          <p>
            A published spot or{" "}
            <strong className="font-medium text-ink">gold rate today Dubai</strong>{" "}
            figure is only the metal baseline. Dubai gold coins and minted bars
            usually carry a premium over spot, and finished jewellery adds
            making charges. UAE VAT rules can also affect the final amount you
            pay at the counter. Always confirm the karat stamp, weight and
            itemised charges with the retailer.
          </p>

          <h3 className="pt-2 text-base font-semibold text-ink">
            Why jewellery shop prices differ
          </h3>
          <p>
            Retailers buy inventory at different times, hedge metal risk and
            price craftsmanship separately from the gold content. That is why
            two shops in Dubai or Abu Dhabi can quote different totals on the
            same karat even when the{" "}
            <strong className="font-medium text-ink">gold rate today</strong>{" "}
            headline looks identical. Use this page to track the metal rate;
            use the shop invoice for the payable price.
          </p>

          <h3 className="pt-2 text-base font-semibold text-ink">
            Factors that move gold prices
          </h3>
          <p>
            Gold responds to the US dollar, interest-rate expectations,
            geopolitical risk, central-bank buying and seasonal jewellery
            demand. Short windows such as the last 10 days can look calm or
            volatile depending on those drivers.{" "}
            {price24 && price18
              ? `For reference, today's indicative 24K rate is ${formatAed(price24.perGram)} per gram and 18K is ${formatAed(price18.perGram)} per gram.`
              : null}{" "}
            Figures here are informational only and are not investment advice
            or a forecast.
          </p>
        </div>
      </div>
    </section>
  );
}

const SITE_INLINE = "Gold Rate Today";
