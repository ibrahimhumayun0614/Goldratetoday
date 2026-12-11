import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PriceTicker } from "@/components/PriceTicker";
import { PriceMeta } from "@/components/PriceMeta";
import { PriceCards } from "@/components/PriceCards";
import { PriceTable } from "@/components/PriceTable";
import { SeoContent } from "@/components/SeoContent";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { HistoryChart } from "@/components/HistoryChart";
import { CANONICAL_URL, SITE_NAME } from "@/lib/constants";
import { getGoldSnapshot } from "@/lib/gold-api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Gold Rate Today in UAE | Live Dubai 24K, 22K, 21K & 18K",
  },
  description:
    "Check today's gold rate in UAE and Dubai. View updated 24K, 22K, 21K and 18K gold prices in AED per gram, tola and ounce.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: "Gold Rate Today in UAE | Live Dubai 24K, 22K, 21K & 18K",
    description:
      "Check today's gold rate in UAE and Dubai. View updated 24K, 22K, 21K and 18K gold prices in AED per gram, tola and ounce.",
    url: CANONICAL_URL,
    siteName: SITE_NAME,
  },
};

export default async function GoldRateTodayPage() {
  const data = await getGoldSnapshot();

  return (
    <>
      <JsonLd data={data} />
      <div className="sticky top-0 z-40">
        <PriceTicker data={data} />
        <Header />
      </div>
      <main id="main" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-gold">{SITE_NAME}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Gold Rate Today in UAE
          </h1>
          <p className="mt-3 text-base leading-7 text-ink-muted sm:text-lg">
            Live 24K, 22K, 21K and 18K gold prices in Dubai and across the
            United Arab Emirates.
          </p>
          <PriceMeta data={data} />
        </header>

        {data ? <PriceCards data={data} /> : <LoadingSkeleton />}
        <PriceTable data={data} />
        <HistoryChart />
        <SeoContent data={data} />
        <Faq data={data} />
      </main>
      <Footer data={data} />
    </>
  );
}
