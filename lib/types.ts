import type { Purity } from "./constants";

export type PriceStatus = "live" | "stale" | "unavailable";

export interface PurityPrice {
  purity: Purity;
  perGram: number;
  changeAed: number | null;
  changePercent: number | null;
}

export interface GoldSnapshot {
  status: PriceStatus;
  source: string;
  sourceUrl: string;
  provider: string;
  fetchedAt: string;
  sourceUpdatedAt: string | null;
  usdPerOunce: number | null;
  usdAedRate: number;
  indicative: boolean;
  note: string;
  prices: PurityPrice[];
  previousDayAvailable: boolean;
  errorMessage?: string;
}

export interface HistoryPoint {
  date: string;
  pricePerGram24k: number;
}

export interface HistoryResponse {
  available: boolean;
  range: string;
  points: HistoryPoint[];
  message?: string;
}
