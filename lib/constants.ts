export const TROY_OUNCE_GRAMS = 31.1034768;
export const TOLA_GRAMS = 11.6638038;

export const DEFAULT_USD_AED = 3.6725;
export const DEFAULT_USD_INR = 83.5;
export const DEFAULT_REFRESH_MINUTES = 5;

/** Show "Live" when source data is newer than this many minutes. */
export const LIVE_THRESHOLD_MINUTES = 10;

export const PURITIES = [24, 22, 21, 18] as const;
export type Purity = (typeof PURITIES)[number];

export const GRAM_BREAKDOWNS = [1, 5, 8, 10] as const;

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Gold Rate Today";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://example.com"
).replace(/\/$/, "");

export const PAGE_PATH = "/gold-rate-today/";

export const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;
