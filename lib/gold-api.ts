import { LIVE_THRESHOLD_MINUTES, SITE_NAME } from "./constants";
import {
  buildPurityPrices,
  getUsdAedRate,
  roundMoney,
  usdOunceToAedPerGram24k,
} from "./convert";
import {
  cacheIsFresh,
  getCachedHistory,
  getMemoryCache,
  loadPersistentCache,
  setCachedHistory,
  setFailedSnapshot,
  setSuccessfulSnapshot,
  updateDayBaseline,
} from "./cache";
import {
  clientSafeErrorMessage,
  logServerError,
  sanitizeSourceUrl,
} from "./security";
import type { GoldSnapshot, HistoryPoint, HistoryResponse } from "./types";

const FETCH_TIMEOUT_MS = 8000;

interface GoldApiPriceResponse {
  currency: string;
  name: string;
  price: number;
  symbol: string;
  updatedAt: string;
}

interface NaifRatesResponse {
  items?: Array<{
    code: string;
    buy: number | null;
    sell: number | null;
    updated_at: string | null;
    stale?: boolean;
  }>;
  attribution?: { text: string; url: string };
}

let inflight: Promise<GoldSnapshot> | null = null;
let bootstrapped = false;

function providerName(): string {
  return (process.env.GOLD_API_PROVIDER || "gold-api").toLowerCase();
}

function unavailableSnapshot(message: string): GoldSnapshot {
  return {
    status: "unavailable",
    source: SITE_NAME,
    sourceUrl: "https://gold-api.com",
    provider: providerName(),
    fetchedAt: new Date().toISOString(),
    sourceUpdatedAt: null,
    usdPerOunce: null,
    usdAedRate: getUsdAedRate(),
    indicative: true,
    note: "Gold price temporarily unavailable.",
    prices: [],
    previousDayAvailable: false,
    errorMessage: message,
  };
}

function minutesSince(iso: string | null): number | null {
  if (!iso) return null;
  const ms = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(ms)) return null;
  return ms / 60000;
}

function statusFromUpdatedAt(updatedAt: string | null): "live" | "stale" {
  const age = minutesSince(updatedAt);
  if (age == null || age > LIVE_THRESHOLD_MINUTES) return "stale";
  return "live";
}

async function fetchWithTimeout(url: string, init?: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGoldApiSpot(): Promise<{
  usdPerOunce: number;
  updatedAt: string;
  source: string;
  sourceUrl: string;
}> {
  const res = await fetchWithTimeout("https://api.gold-api.com/price/XAU");
  if (!res.ok) {
    throw new Error(`gold-api HTTP ${res.status}`);
  }
  const data = (await res.json()) as GoldApiPriceResponse;
  if (!data?.price || !Number.isFinite(data.price)) {
    throw new Error("gold-api returned an invalid price");
  }
  return {
    usdPerOunce: data.price,
    updatedAt: data.updatedAt || new Date().toISOString(),
    source: "Gold API",
    sourceUrl: sanitizeSourceUrl("https://gold-api.com", "https://gold-api.com"),
  };
}

async function fetchNaifSpot(): Promise<{
  usdPerOunce: number;
  updatedAt: string;
  source: string;
  sourceUrl: string;
}> {
  const key = process.env.GOLD_API_KEY || process.env.NAIF_KEY;
  if (!key) {
    throw new Error("NAIF / GOLD_API_KEY is required for the naif provider");
  }
  const res = await fetchWithTimeout(
    "https://api.naif.ae/api/v1/rates?symbols=XAUUSD",
    { headers: { Authorization: `Bearer ${key}` } },
  );
  if (!res.ok) {
    throw new Error(`naif HTTP ${res.status}`);
  }
  const data = (await res.json()) as NaifRatesResponse;
  const item = data.items?.[0];
  if (!item) throw new Error("naif returned no XAUUSD item");
  const buy = item.buy;
  const sell = item.sell;
  let mid: number | null = null;
  if (buy != null && sell != null) mid = (buy + sell) / 2;
  else if (sell != null) mid = sell;
  else if (buy != null) mid = buy;
  if (mid == null || !Number.isFinite(mid)) {
    throw new Error("naif returned no usable quote");
  }
  const fallbackUrl = "https://naif.ae";
  const rawSource =
    typeof data.attribution?.text === "string" && data.attribution.text.trim()
      ? data.attribution.text.trim().slice(0, 120)
      : "naif.ae";

  return {
    usdPerOunce: mid,
    updatedAt: item.updated_at || new Date().toISOString(),
    source: rawSource,
    sourceUrl: sanitizeSourceUrl(data.attribution?.url, fallbackUrl),
  };
}

async function fetchSpot() {
  const provider = providerName();
  if (provider === "naif") return fetchNaifSpot();
  return fetchGoldApiSpot();
}

function buildSnapshot(args: {
  usdPerOunce: number;
  updatedAt: string;
  source: string;
  sourceUrl: string;
  previous24k: number | null;
}): GoldSnapshot {
  const usdAedRate = getUsdAedRate();
  const price24k = roundMoney(
    usdOunceToAedPerGram24k(args.usdPerOunce, usdAedRate),
  );
  return {
    status: statusFromUpdatedAt(args.updatedAt),
    source: args.source,
    sourceUrl: args.sourceUrl,
    provider: providerName(),
    fetchedAt: new Date().toISOString(),
    sourceUpdatedAt: args.updatedAt,
    usdPerOunce: roundMoney(args.usdPerOunce),
    usdAedRate,
    indicative: true,
    note: "Indicative international gold rates converted to AED per gram. Not official Dubai jewellery retail prices.",
    prices: buildPurityPrices(price24k, args.previous24k),
    previousDayAvailable: args.previous24k != null,
  };
}

async function refreshGoldSnapshot(): Promise<GoldSnapshot> {
  try {
    const spot = await fetchSpot();
    const price24k = usdOunceToAedPerGram24k(spot.usdPerOunce);
    const previous24k = updateDayBaseline(price24k, spot.updatedAt);
    const snapshot = buildSnapshot({
      ...spot,
      previous24k,
    });
    setSuccessfulSnapshot(snapshot);
    return snapshot;
  } catch (error) {
    logServerError("refreshGoldSnapshot", error);
    const safeMessage = clientSafeErrorMessage();
    const cache = getMemoryCache();
    if (cache.lastSuccessful) {
      const stale: GoldSnapshot = {
        ...cache.lastSuccessful,
        status: "stale",
        fetchedAt: new Date().toISOString(),
        note: "Showing the last successfully retrieved price. Latest refresh failed.",
        errorMessage: safeMessage,
      };
      setFailedSnapshot(stale);
      return stale;
    }
    const unavailable = unavailableSnapshot(safeMessage);
    setFailedSnapshot(unavailable);
    return unavailable;
  }
}

export async function getGoldSnapshot(force = false): Promise<GoldSnapshot> {
  if (!bootstrapped) {
    await loadPersistentCache();
    bootstrapped = true;
  }

  if (!force && cacheIsFresh()) {
    const cached = getMemoryCache().snapshot;
    if (cached) return cached;
  }

  if (inflight) return inflight;

  inflight = refreshGoldSnapshot().finally(() => {
    inflight = null;
  });

  return inflight;
}

export async function getGoldHistory(
  range: "10d" | "30d" | "90d" | "1y",
): Promise<HistoryResponse> {
  const cached = getCachedHistory(range);
  if (cached) return cached;

  const key = process.env.GOLD_API_KEY;
  if (!key || providerName() !== "gold-api") {
    const unavailable: HistoryResponse = {
      available: false,
      range,
      points: [],
      message: "Historical data requires a free GOLD_API_KEY from gold-api.com.",
    };
    setCachedHistory(range, unavailable);
    return unavailable;
  }

  const now = Math.floor(Date.now() / 1000);
  const days =
    range === "10d" ? 10 : range === "30d" ? 30 : range === "90d" ? 90 : 365;
  const start = now - days * 24 * 60 * 60;

  try {
    const url = new URL("https://api.gold-api.com/history");
    url.searchParams.set("symbol", "XAU");
    url.searchParams.set("startTimestamp", String(start));
    url.searchParams.set("endTimestamp", String(now));
    url.searchParams.set("groupBy", "day");
    url.searchParams.set("aggregation", "avg");
    url.searchParams.set("orderBy", "asc");

    const res = await fetchWithTimeout(url.toString(), {
      headers: { "x-api-key": key },
    });
    if (!res.ok) {
      throw new Error(`history HTTP ${res.status}`);
    }

    const rows = (await res.json()) as Array<{
      day?: string;
      avg_price?: number;
      max_price?: number;
      min_price?: number;
    }>;

    if (!Array.isArray(rows) || rows.length > 5000) {
      throw new Error("history returned an invalid payload");
    }

    const usdAed = getUsdAedRate();
    const points: HistoryPoint[] = rows
      .map((row) => {
        const usd = row.avg_price ?? row.max_price ?? row.min_price;
        if (
          typeof row.day !== "string" ||
          !/^\d{4}-\d{2}-\d{2}/.test(row.day) ||
          usd == null ||
          !Number.isFinite(usd)
        ) {
          return null;
        }
        return {
          date: row.day.slice(0, 10),
          pricePerGram24k: roundMoney(usdOunceToAedPerGram24k(usd, usdAed)),
        };
      })
      .filter((p): p is HistoryPoint => p != null);

    if (!points.length) {
      const empty: HistoryResponse = {
        available: false,
        range,
        points: [],
        message: "No historical points returned for this range.",
      };
      setCachedHistory(range, empty);
      return empty;
    }

    const success: HistoryResponse = { available: true, range, points };
    setCachedHistory(range, success);
    return success;
  } catch (error) {
    logServerError("getGoldHistory", error);
    const failed: HistoryResponse = {
      available: false,
      range,
      points: [],
      message: "Unable to load historical gold prices.",
    };
    setCachedHistory(range, failed);
    return failed;
  }
}
