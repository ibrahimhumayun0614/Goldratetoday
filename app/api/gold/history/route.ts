import { NextRequest, NextResponse } from "next/server";
import { getGoldHistory } from "@/lib/gold-api";

export const dynamic = "force-dynamic";

const RANGES = new Set(["10d", "30d", "90d", "1y"]);

export async function GET(request: NextRequest) {
  const rangeParam = request.nextUrl.searchParams.get("range") || "30d";
  const range = RANGES.has(rangeParam)
    ? (rangeParam as "10d" | "30d" | "90d" | "1y")
    : "30d";

  const history = await getGoldHistory(range);
  return NextResponse.json(history, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
    },
  });
}
