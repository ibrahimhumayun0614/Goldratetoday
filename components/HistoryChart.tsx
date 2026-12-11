"use client";

import { useEffect, useState, useTransition } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { HistoryResponse } from "@/lib/types";
import { formatAed } from "@/lib/format";

const RANGES = [
  { id: "10d", label: "10 Days" },
  { id: "30d", label: "30 Days" },
  { id: "90d", label: "90 Days" },
  { id: "1y", label: "1 Year" },
] as const;

type RangeId = (typeof RANGES)[number]["id"];

export function HistoryChart() {
  const [mounted, setMounted] = useState(false);
  const [range, setRange] = useState<RangeId>("30d");
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    let cancelled = false;
    startTransition(() => {
      fetch(`/api/gold/history/?range=${range}`)
        .then((res) => res.json())
        .then((json: HistoryResponse) => {
          if (!cancelled) setData(json);
        })
        .catch(() => {
          if (!cancelled) {
            setData({
              available: false,
              range,
              points: [],
              message: "Unable to load historical gold prices.",
            });
          }
        });
    });
    return () => {
      cancelled = true;
    };
  }, [range, mounted]);

  if (!mounted || !data?.available || data.points.length === 0) {
    return null;
  }

  return (
    <section className="mt-12" aria-labelledby="history-heading">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="history-heading"
            className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            Gold Price History in UAE
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Indicative 24K AED per gram. Track the gold rate in Dubai over the
            last 10 days, 30 days, 90 days or a full year.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {RANGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRange(item.id)}
              className={`rounded-md border px-3 py-1.5 text-sm transition ${
                range === item.id
                  ? "border-gold/40 bg-gold-soft font-medium text-gold"
                  : "border-line bg-surface-card text-ink-muted hover:border-gold/40 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface-card p-4 shadow-soft sm:p-5">
        {pending ? (
          <div className="flex h-64 items-center justify-center text-sm text-ink-muted">
            Loading chart…
          </div>
        ) : (
          <div className="h-64 w-full sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data.points}
                margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C5A059" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#C5A059" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#E4E4E7" strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#52525B", fontSize: 12 }}
                  tickMargin={8}
                  minTickGap={28}
                />
                <YAxis
                  tick={{ fill: "#52525B", fontSize: 12 }}
                  width={64}
                  tickFormatter={(v: number) => `${v}`}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    borderColor: "#E4E4E7",
                    background: "#FFFFFF",
                    color: "#18181B",
                    fontSize: 13,
                  }}
                  formatter={(value: number) => [
                    formatAed(value),
                    "24K / gram",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="pricePerGram24k"
                  stroke="#B08A3E"
                  strokeWidth={2}
                  fill="url(#goldFill)"
                  dot={false}
                  activeDot={{ r: 4, fill: "#9A7328" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}
