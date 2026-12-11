import { DEFAULT_USD_INR } from "./constants";
import { logServerError } from "./security";

const FX_URL = "https://open.er-api.com/v6/latest/USD";
const FX_TTL_MS = 6 * 60 * 60 * 1000;
const FX_RETRY_MS = 15 * 60 * 1000;
const FETCH_TIMEOUT_MS = 5000;

export interface UsdInrRate {
  rate: number;
  live: boolean;
  updatedAt: string | null;
}

interface ErApiResponse {
  result?: string;
  rates?: Record<string, number>;
  time_last_update_unix?: number;
}

let cached: { value: UsdInrRate; expiresAt: number } | null = null;
let inflight: Promise<UsdInrRate> | null = null;

function fallbackRate(): number {
  const raw = Number(process.env.USD_INR_REFERENCE_RATE);
  return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_USD_INR;
}

async function fetchUsdInr(): Promise<UsdInrRate> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(FX_URL, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`fx HTTP ${res.status}`);
    const data = (await res.json()) as ErApiResponse;
    const rate = data.rates?.INR;
    if (
      data.result !== "success" ||
      typeof rate !== "number" ||
      !Number.isFinite(rate) ||
      rate < 50 ||
      rate > 200
    ) {
      throw new Error("fx returned an invalid INR rate");
    }
    return {
      rate,
      live: true,
      updatedAt: data.time_last_update_unix
        ? new Date(data.time_last_update_unix * 1000).toISOString()
        : new Date().toISOString(),
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function getUsdInrRate(): Promise<UsdInrRate> {
  if (cached && Date.now() < cached.expiresAt) return cached.value;
  if (inflight) return inflight;

  inflight = fetchUsdInr()
    .then((value) => {
      cached = { value, expiresAt: Date.now() + FX_TTL_MS };
      return value;
    })
    .catch((error) => {
      logServerError("getUsdInrRate", error);
      const value: UsdInrRate = cached?.value.live
        ? cached.value
        : { rate: fallbackRate(), live: false, updatedAt: null };
      cached = { value, expiresAt: Date.now() + FX_RETRY_MS };
      return value;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}
