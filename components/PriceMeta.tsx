import { Activity, Clock3, Database } from "lucide-react";
import type { GoldSnapshot } from "@/lib/types";
import { formatDubaiDate, formatDubaiDateTime } from "@/lib/format";
import { PriceRefresh } from "@/components/PriceRefresh";

export function PriceMeta({ data }: { data: GoldSnapshot }) {
  const statusLabel =
    data.status === "live"
      ? "Live"
      : data.status === "stale"
        ? "Stale data"
        : "Unavailable";

  const statusClass =
    data.status === "live"
      ? "bg-emerald-500/10 text-up border-emerald-500/30"
      : data.status === "stale"
        ? "bg-amber-500/10 text-amber-700 border-amber-500/30"
        : "bg-red-500/10 text-down border-red-500/30";

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-ink-muted sm:gap-3">
      <PriceRefresh initial={data} />

      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-card px-3 py-1.5">
        <Clock3 className="h-3.5 w-3.5 text-gold" aria-hidden />
        {formatDubaiDate(new Date())} · Asia/Dubai
      </span>

      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-card px-3 py-1.5">
        Updated{" "}
        {data.sourceUpdatedAt
          ? formatDubaiDateTime(data.sourceUpdatedAt)
          : data.fetchedAt
            ? formatDubaiDateTime(data.fetchedAt)
            : "—"}
      </span>

      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-card px-3 py-1.5">
        <Database className="h-3.5 w-3.5 text-gold" aria-hidden />
        Source:{" "}
        <a
          href={data.sourceUrl}
          className="font-medium text-ink underline-offset-2 hover:text-gold hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {data.source}
        </a>
      </span>

      {(data.status === "live" || data.status === "stale") && (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-medium ${statusClass}`}
        >
          <Activity className="h-3.5 w-3.5" aria-hidden />
          {statusLabel}
        </span>
      )}
    </div>
  );
}
