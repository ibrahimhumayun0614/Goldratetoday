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
import {
  HOME_DESCRIPTION,
  HOME_KEYWORDS,
  HOME_TITLE,
  pageMetadata,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

const PATH = "/";

export const metadata: Metadata = {
  ...pageMetadata({
    path: PATH,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  }),
  keywords: HOME_KEYWORDS,
};

export default async function HomePage() {
  const [data, usdInr] = await Promise.all([getGoldSnapshot(), getUsdInrRate()]);

  return (
    <PageShell
      data={data}
      path={PATH}
      title={HOME_TITLE}
      description={HOME_DESCRIPTION}
      heading="Gold Rate Today in UAE"
      intro="Dubai gold rate today: live 24K, 22K, 21K, 18K and 14K gold prices per gram in AED for Dubai, Abu Dhabi, Sharjah, Ajman and across the United Arab Emirates."
    >
      {data ? <PriceCards data={data} /> : <LoadingSkeleton />}
      <PriceTable data={data} />
      <HistoryChart />
      <SeoContent data={data} usdInr={usdInr} />
      <Faq data={data} />
    </PageShell>
  );
}
