import { CANONICAL_URL, SITE_NAME, SITE_URL } from "@/lib/constants";
import type { GoldSnapshot } from "@/lib/types";
import { formatAed } from "@/lib/format";
import { safeJsonLd } from "@/lib/security";

export function JsonLd({ data }: { data: GoldSnapshot }) {
  const priceText =
    data.prices.length > 0
      ? data.prices
          .map((p) => `${p.purity}K ${formatAed(p.perGram)} per gram`)
          .join("; ")
      : "Gold price temporarily unavailable.";

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Gold Rate Today in UAE | Live Dubai 24K, 22K, 21K & 18K",
    url: CANONICAL_URL,
    description:
      "Check today's gold rate in UAE and Dubai. View updated 24K, 22K, 21K and 18K gold prices in AED per gram, tola and ounce.",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: {
      "@type": "Thing",
      name: "UAE gold rate",
      description: priceText,
    },
    dateModified: data.sourceUpdatedAt || data.fetchedAt,
    inLanguage: "en",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(webpage) }}
    />
  );
}
