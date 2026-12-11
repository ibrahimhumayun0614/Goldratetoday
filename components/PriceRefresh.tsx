"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, Timer } from "lucide-react";
import type { GoldSnapshot } from "@/lib/types";
import { DEFAULT_REFRESH_MINUTES } from "@/lib/constants";

const REFRESH_MS = DEFAULT_REFRESH_MINUTES * 60 * 1000;

function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function PriceRefresh({ initial }: { initial: GoldSnapshot }) {
  const router = useRouter();
  const [status, setStatus] = useState(initial.status);
  const [remainingMs, setRemainingMs] = useState(REFRESH_MS);
  const [refreshing, setRefreshing] = useState(false);

  const refreshPrices = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/gold/", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as GoldSnapshot;
        setStatus(json.status);
        router.refresh();
      }
    } catch {
      // Keep showing SSR data; stale handling lives on the server.
    } finally {
      setRemainingMs(REFRESH_MS);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    setStatus(initial.status);
  }, [initial.status, initial.fetchedAt]);

  useEffect(() => {
    const tick = window.setInterval(() => {
      setRemainingMs((current) => {
        if (current <= 1000) return 0;
        return current - 1000;
      });
    }, 1000);

    return () => window.clearInterval(tick);
  }, []);

  useEffect(() => {
    if (remainingMs > 0 || refreshing) return;
    void refreshPrices();
  }, [remainingMs, refreshing, refreshPrices]);

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold-soft px-3 py-1.5 text-sm font-medium text-gold"
      title="Prices refresh automatically every 5 minutes"
      aria-live="polite"
    >
      {refreshing ? (
        <>
          <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden />
          Refreshing…
        </>
      ) : (
        <>
          <Timer className="h-3.5 w-3.5" aria-hidden />
          <span>
            Next refresh in{" "}
            <span className="tabular font-semibold text-ink">
              {formatCountdown(remainingMs)}
            </span>
          </span>
        </>
      )}
      <span className="sr-only">Price status: {status}</span>
    </span>
  );
}
