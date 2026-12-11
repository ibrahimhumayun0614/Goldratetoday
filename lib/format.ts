const dubaiDateFormatter = new Intl.DateTimeFormat("en-AE", {
  timeZone: "Asia/Dubai",
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const dubaiDateTimeFormatter = new Intl.DateTimeFormat("en-AE", {
  timeZone: "Asia/Dubai",
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

export function formatAed(value: number): string {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, digits = 2): string {
  return new Intl.NumberFormat("en-AE", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDubaiDate(iso: string | Date = new Date()): string {
  return dubaiDateFormatter.format(typeof iso === "string" ? new Date(iso) : iso);
}

export function formatDubaiDateTime(iso: string | Date): string {
  return dubaiDateTimeFormatter.format(
    typeof iso === "string" ? new Date(iso) : iso,
  );
}

export function dubaiCalendarDay(iso: string | Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dubai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(typeof iso === "string" ? new Date(iso) : iso);

  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  return `${year}-${month}-${day}`;
}

export function formatSignedAed(value: number): string {
  const abs = formatAed(Math.abs(value));
  if (value > 0) return `+${abs}`;
  if (value < 0) return `-${abs.replace("AED", "AED").trim()}`.replace(
    /-AED/,
    "-AED ",
  );
  return formatAed(0);
}

export function formatChangeAed(value: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}AED ${formatNumber(Math.abs(value))}`;
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${formatNumber(Math.abs(value))}%`;
}
