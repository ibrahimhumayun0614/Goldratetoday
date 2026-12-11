const ALLOWED_SOURCE_HOSTS = new Set([
  "gold-api.com",
  "www.gold-api.com",
  "naif.ae",
  "www.naif.ae",
  "api.naif.ae",
]);

const CLIENT_ERROR = "Unable to refresh gold prices right now.";

/** Safe https URL for attribution links; rejects javascript: and unknown hosts. */
export function sanitizeSourceUrl(
  raw: string | null | undefined,
  fallback: string,
): string {
  if (!raw || typeof raw !== "string") return fallback;
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:") return fallback;
    if (!ALLOWED_SOURCE_HOSTS.has(url.hostname.toLowerCase())) return fallback;
    return url.toString();
  } catch {
    return fallback;
  }
}

export function clientSafeErrorMessage(): string {
  return CLIENT_ERROR;
}

export function logServerError(context: string, error: unknown): void {
  const detail =
    error instanceof Error ? error.message : typeof error === "string" ? error : "unknown";
  console.error(`[gold-rate] ${context}: ${detail}`);
}

/** Escape JSON embedded in <script> to prevent </script> breakout. */
export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
