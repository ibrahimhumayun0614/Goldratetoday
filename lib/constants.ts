export const TROY_OUNCE_GRAMS = 31.1034768;
export const TOLA_GRAMS = 11.6638038;

export const DEFAULT_USD_AED = 3.6725;
/** Fallback only; the live rate comes from lib/fx.ts. */
export const DEFAULT_USD_INR = 92.2;
export const DEFAULT_REFRESH_MINUTES = 5;

/** Show "Live" when source data is newer than this many minutes. */
export const LIVE_THRESHOLD_MINUTES = 10;

export const PURITIES = [24, 22, 21, 18, 14] as const;
export type Purity = (typeof PURITIES)[number];

export const GRAM_BREAKDOWNS = [1, 5, 8, 10] as const;

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "Gold Rate Today";

const FALLBACK_SITE_URL = "https://goldratetoday.vercel.app";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && !/example\.com/i.test(configured)) {
    try {
      return new URL(configured).origin;
    } catch {
      // Fall through to the deployment URL.
    }
  }
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl}`;
  return FALLBACK_SITE_URL;
}

export const SITE_URL = resolveSiteUrl().replace(/\/$/, "");

export const PAGE_PATH = "/";

export const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;
