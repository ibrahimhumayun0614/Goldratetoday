import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PriceCards } from "@/components/PriceCards";
import { PriceTable } from "@/components/PriceTable";
import { SeoContent } from "@/components/SeoContent";
import { Faq } from "@/components/Faq";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { HistoryChart } from "@/components/HistoryChart";
import { getGoldSnapshot } from "@/lib/gold-api";
import { getUsdInrRate } from "@/lib/fx";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

const PATH = "/";
const TITLE = "Gold Rate Today in UAE | Live Dubai 24K, 22K, 21K & 18K";
const DESCRIPTION =
  "Check today's gold rate in UAE and Dubai. View updated 24K, 22K, 21K and 18K gold prices in AED per gram, tola and ounce.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
});

export default async function HomePage() {
  const [data, usdInr] = await Promise.all([getGoldSnapshot(), getUsdInrRate()]);

  return (
    <PageShell
      data={data}
      path={PATH}
      title={TITLE}
      description={DESCRIPTION}
      heading="Gold Rate Today in UAE"
      intro="Live 24K, 22K, 21K and 18K gold prices in Dubai and across the United Arab Emirates."
    >
      {data ? <PriceCards data={data} /> : <LoadingSkeleton />}
      <PriceTable data={data} />
      <HistoryChart />
      <SeoContent data={data} usdInr={usdInr} />
      <Faq data={data} />
    </PageShell>
  );
}
