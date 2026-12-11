import { promises as fs } from "fs";
import path from "path";
import { DEFAULT_REFRESH_MINUTES, PURITIES } from "./constants";
import { dubaiCalendarDay } from "./format";
import { sanitizeSourceUrl } from "./security";
import type { GoldSnapshot, HistoryResponse, PurityPrice } from "./types";

interface PersistentCache {
  snapshot: GoldSnapshot | null;
  lastSuccessful: GoldSnapshot | null;
  dayKey: string | null;
  dayOpen24k: number | null;
  previousDay24k: number | null;
  updatedAtMs: number;
}

interface HistoryCacheEntry {
  response: HistoryResponse;
  updatedAtMs: number;
}

const memory: PersistentCache = {
  snapshot: null,
  lastSuccessful: null,
  dayKey: null,
  dayOpen24k: null,
  previousDay24k: null,
  updatedAtMs: 0,
};

const historyMemory = new Map<string, HistoryCacheEntry>();

const CACHE_FILE = path.join(process.cwd(), "data", "gold-cache.json");

let writeQueue: Promise<void> = Promise.resolve();

export function getRefreshMs(): number {
  const minutes = Number(process.env.GOLD_REFRESH_INTERVAL_MINUTES);
  const safe =
    Number.isFinite(minutes) && minutes > 0 ? minutes : DEFAULT_REFRESH_MINUTES;
  return safe * 60 * 1000;
}

export function getMemoryCache(): PersistentCache {
  return memory;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isPurityPrice(value: unknown): value is PurityPrice {
  if (!value || typeof value !== "object") return false;
  const row = value as PurityPrice;
  return (
    (PURITIES as readonly number[]).includes(row.purity) &&
    isFiniteNumber(row.perGram) &&
    row.perGram > 0 &&
    row.perGram < 1_000_000 &&
    (row.changeAed === null || isFiniteNumber(row.changeAed)) &&
    (row.changePercent === null || isFiniteNumber(row.changePercent))
  );
}

function isGoldSnapshot(value: unknown): value is GoldSnapshot {
  if (!value || typeof value !== "object") return false;
  const snap = value as GoldSnapshot;
  const statuses = ["live", "stale", "unavailable"] as const;
  if (!statuses.includes(snap.status as (typeof statuses)[number])) return false;
  if (typeof snap.source !== "string" || snap.source.length > 200) return false;
  if (typeof snap.sourceUrl !== "string" || snap.sourceUrl.length > 500) return false;
  if (typeof snap.provider !== "string") return false;
  if (typeof snap.fetchedAt !== "string") return false;
  if (snap.sourceUpdatedAt !== null && typeof snap.sourceUpdatedAt !== "string") {
    return false;
  }
  if (snap.usdPerOunce !== null && !isFiniteNumber(snap.usdPerOunce)) return false;
  if (!isFiniteNumber(snap.usdAedRate) || snap.usdAedRate <= 0) return false;
  if (typeof snap.indicative !== "boolean") return false;
  if (typeof snap.note !== "string") return false;
  if (!Array.isArray(snap.prices)) return false;
  if (snap.prices.length > 0 && !snap.prices.every(isPurityPrice)) return false;
  if (typeof snap.previousDayAvailable !== "boolean") return false;
  return true;
}

function parsePersistentCache(raw: unknown): PersistentCache | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Partial<PersistentCache>;
  const snapshot =
    data.snapshot && isGoldSnapshot(data.snapshot)
      ? {
          ...data.snapshot,
          sourceUrl: sanitizeSourceUrl(
            data.snapshot.sourceUrl,
            "https://gold-api.com",
          ),
          errorMessage: undefined,
        }
      : null;
  const lastSuccessful =
    data.lastSuccessful && isGoldSnapshot(data.lastSuccessful)
      ? {
          ...data.lastSuccessful,
          sourceUrl: sanitizeSourceUrl(
            data.lastSuccessful.sourceUrl,
            "https://gold-api.com",
          ),
          errorMessage: undefined,
        }
      : null;

  return {
    snapshot,
    lastSuccessful,
    dayKey: typeof data.dayKey === "string" ? data.dayKey : null,
    dayOpen24k: isFiniteNumber(data.dayOpen24k) ? data.dayOpen24k : null,
    previousDay24k: isFiniteNumber(data.previousDay24k)
      ? data.previousDay24k
      : null,
    updatedAtMs: isFiniteNumber(data.updatedAtMs) ? data.updatedAtMs : 0,
  };
}

export async function loadPersistentCache(): Promise<void> {
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf8");
    if (raw.length > 200_000) return;
    const parsed = parsePersistentCache(JSON.parse(raw));
    if (!parsed) return;
    Object.assign(memory, parsed);
  } catch {
    // No cache yet, unreadable, or invalid — start fresh.
  }
}

export function savePersistentCache(): void {
  writeQueue = writeQueue.then(async () => {
    try {
      await fs.mkdir(path.dirname(CACHE_FILE), { recursive: true });
      await fs.writeFile(CACHE_FILE, JSON.stringify(memory, null, 2), "utf8");
    } catch {
      // Ignore disk errors; in-memory cache still works.
    }
  });
}

export function updateDayBaseline(price24k: number, whenIso: string): number | null {
  const day = dubaiCalendarDay(whenIso);
  if (memory.dayKey && memory.dayKey !== day) {
    memory.previousDay24k = memory.lastSuccessful
      ? memory.lastSuccessful.prices.find((p) => p.purity === 24)?.perGram ??
        memory.dayOpen24k
      : memory.dayOpen24k;
    memory.dayKey = day;
    memory.dayOpen24k = price24k;
  } else if (!memory.dayKey) {
    memory.dayKey = day;
    memory.dayOpen24k = price24k;
  }
  return memory.previousDay24k;
}

export function setSuccessfulSnapshot(snapshot: GoldSnapshot): void {
  memory.snapshot = snapshot;
  memory.lastSuccessful = snapshot;
  memory.updatedAtMs = Date.now();
  savePersistentCache();
}

export function setFailedSnapshot(snapshot: GoldSnapshot): void {
  memory.snapshot = snapshot;
  memory.updatedAtMs = Date.now();
  savePersistentCache();
}

export function cacheIsFresh(): boolean {
  if (!memory.snapshot) return false;
  if (memory.snapshot.status === "unavailable") return false;
  return Date.now() - memory.updatedAtMs < getRefreshMs();
}

export function getCachedHistory(range: string): HistoryResponse | null {
  const entry = historyMemory.get(range);
  if (!entry) return null;
  if (Date.now() - entry.updatedAtMs >= getRefreshMs()) return null;
  return entry.response;
}

export function setCachedHistory(range: string, response: HistoryResponse): void {
  historyMemory.set(range, {
    response,
    updatedAtMs: Date.now(),
  });
}
