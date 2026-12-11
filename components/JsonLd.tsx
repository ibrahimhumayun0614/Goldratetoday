import { SITE_NAME, SITE_URL } from "@/lib/constants";
import type { GoldSnapshot } from "@/lib/types";
import { formatAed } from "@/lib/format";
import { safeJsonLd } from "@/lib/security";

export function JsonLd({
  data,
  name,
  url,
  description,
}: {
  data: GoldSnapshot;
  name: string;
  url: string;
  description: string;
}) {
  const priceText =
    data.prices.length > 0
      ? data.prices
          .map((p) => `${p.purity}K ${formatAed(p.perGram)} per gram`)
          .join("; ")
      : "Gold price temporarily unavailable.";

  const webpage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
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
