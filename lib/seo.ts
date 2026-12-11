import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./constants";

export const HOME_TITLE =
  "Gold Rate Today in UAE | Dubai 24K, 22K, 21K, 18K & 14K Per Gram";

export const HOME_DESCRIPTION =
  "Live gold rate today in UAE and Dubai. 24K, 22K, 21K, 18K and 14K gold prices per gram in AED, plus 1 tola, gold coin and Indian rupee prices.";

export const HOME_KEYWORDS = [
  "gold rate today in uae",
  "dubai gold rate today",
  "gold jewellery price in dubai",
  "gold rate in uae per gram",
  "24k gold rate today in uae",
  "22k gold rate today in uae",
  "21k gold rate today in uae",
  "18k gold rate today in uae",
  "14k gold rate in dubai",
  "abu dhabi gold rate today",
  "sharjah gold rate today",
  "ajman gold rate today",
  "gold rate in dubai today in indian rupees",
  "1 tola 22k gold price in dubai today",
  "gold coin price in dubai",
  "gold rate dubai last 10 days",
  "buying gold in dubai",
  "gold purity standards uae",
  "invest in gold dubai",
];

export function pageUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = pageUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_AE",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
